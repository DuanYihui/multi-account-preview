'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const {
  duplicateEnvironmentPageRows,
  nextDuplicatePageName,
  removeEnvironmentPageRows
} = require('../page-duplicate');

function row(env, account, page, extra = {}) {
  return { env, account, page, ...extra };
}

test('creates an incrementing duplicate page name', () => {
  assert.equal(nextDuplicatePageName(['移动端'], '移动端'), '移动端 副本');
  assert.equal(nextDuplicatePageName(['移动端', '移动端 副本'], '移动端'), '移动端 副本 2');
  assert.equal(nextDuplicatePageName(['移动端 副本', '移动端 副本 2'], '移动端'), '移动端 副本 3');
});

test('duplicates the page for every account in the environment and preserves settings', () => {
  const rows = [
    row('测试环境', '账号 A', '移动端', { url: 'http://example.test:3009', width: 375, height: 812, mobileEmulation: true }),
    row('测试环境', '账号 A', '后台', { url: 'https://admin.example.test' }),
    row('测试环境', '账号 B', '移动端', { url: 'http://example.test:3009/account-b', width: 390, height: 844, mobileEmulation: true }),
    row('生产环境', '账号 A', '移动端', { url: 'https://m.example.com' })
  ];

  const result = duplicateEnvironmentPageRows(rows, '测试环境', '移动端', '移动端 副本');

  assert.deepEqual(result.map((item) => `${item.env}/${item.account}/${item.page}`), [
    '测试环境/账号 A/移动端',
    '测试环境/账号 A/移动端 副本',
    '测试环境/账号 A/后台',
    '测试环境/账号 B/移动端',
    '测试环境/账号 B/移动端 副本',
    '生产环境/账号 A/移动端'
  ]);
  assert.deepEqual(result[1], { ...rows[0], page: '移动端 副本' });
  assert.deepEqual(result[4], { ...rows[2], page: '移动端 副本' });
});

test('removes the page from every account in the environment', () => {
  const rows = [
    row('测试环境', '账号 A', '移动端'),
    row('测试环境', '账号 A', '后台'),
    row('测试环境', '账号 B', '移动端'),
    row('测试环境', '账号 B', '后台'),
    row('生产环境', '账号 A', '移动端')
  ];

  const result = removeEnvironmentPageRows(rows, '测试环境', '移动端');

  assert.deepEqual(result.map((item) => `${item.env}/${item.account}/${item.page}`), [
    '测试环境/账号 A/后台',
    '测试环境/账号 B/后台',
    '生产环境/账号 A/移动端'
  ]);
});

test('does not remove the last page from an account', () => {
  const rows = [
    row('测试环境', '账号 A', '移动端'),
    row('测试环境', '账号 B', '移动端'),
    row('生产环境', '账号 A', '后台')
  ];

  assert.throws(
    () => removeEnvironmentPageRows(rows, '测试环境', '移动端'),
    /至少需要保留 1 个窗口/
  );
});
