const form = document.querySelector('.page-search');
const input = document.querySelector('#searchInput');
const count = document.querySelector('#searchCount');
const previous = document.querySelector('#previousMatch');
const close = document.querySelector('#closeSearch');

function focusInput() {
  input.focus();
  input.select();
}

function updateCount(activeMatchOrdinal, matches) {
  count.textContent = `${Number(activeMatchOrdinal) || 0}/${Number(matches) || 0}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  window.pageSearchOverlay.navigate(true);
});

input.addEventListener('input', () => window.pageSearchOverlay.query(input.value));
previous.addEventListener('click', () => window.pageSearchOverlay.navigate(false));
close.addEventListener('click', () => window.pageSearchOverlay.close());

window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  window.pageSearchOverlay.close();
});

window.pageSearchOverlay.onFocus(focusInput);
window.pageSearchOverlay.onReset(() => {
  input.value = '';
  updateCount(0, 0);
});
window.pageSearchOverlay.onResult((result) => updateCount(result.activeMatchOrdinal, result.matches));
