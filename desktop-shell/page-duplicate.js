'use strict';

function nextDuplicatePageName(existingPageNames, sourcePageName) {
  const existing = new Set(Array.from(existingPageNames || [], (name) => String(name || '').trim()).filter(Boolean));
  const source = String(sourcePageName || '').trim();
  const base = `${source} 副本`;
  if (!existing.has(base)) return base;

  let index = 2;
  while (existing.has(`${base} ${index}`)) index += 1;
  return `${base} ${index}`;
}

function duplicateEnvironmentPageRows(rows, envName, sourcePageName, duplicatePageName) {
  const source = String(sourcePageName || '').trim();
  const duplicate = String(duplicatePageName || '').trim();
  if (!source || !duplicate) throw new Error('窗口名称不能为空');
  if ((rows || []).some((row) => row.env === envName && row.page === duplicate)) {
    throw new Error(`窗口名称已存在：${duplicate}`);
  }

  let duplicateCount = 0;
  const nextRows = [];
  for (const row of rows || []) {
    nextRows.push(row);
    if (row.env !== envName || row.page !== source) continue;
    nextRows.push({ ...row, page: duplicate });
    duplicateCount += 1;
  }
  if (!duplicateCount) throw new Error(`窗口不存在：${source}`);
  return nextRows;
}

function removeEnvironmentPageRows(rows, envName, pageName) {
  const source = String(pageName || '').trim();
  if (!source) throw new Error('窗口名称不能为空');

  const envRows = (rows || []).filter((row) => row.env === envName);
  const sourceRows = envRows.filter((row) => row.page === source);
  if (!sourceRows.length) throw new Error(`窗口不存在：${source}`);

  const accountRowCounts = new Map();
  for (const row of envRows) {
    accountRowCounts.set(row.account, (accountRowCounts.get(row.account) || 0) + 1);
  }
  if (sourceRows.some((row) => (accountRowCounts.get(row.account) || 0) <= 1)) {
    throw new Error('环境至少需要保留 1 个窗口');
  }

  return (rows || []).filter((row) => row.env !== envName || row.page !== source);
}

module.exports = { duplicateEnvironmentPageRows, nextDuplicatePageName, removeEnvironmentPageRows };
