'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { reorderAccountPageRows } = require('../page-order');

function row(env, account, page, enabled = true) {
  return { env, account, page, enabled };
}

test('reorders only the selected account pages', () => {
  const rows = [
    row('测试环境', '账号 A', '移动端'),
    row('测试环境', '账号 A', '后台'),
    row('测试环境', '账号 A', 'jenkins'),
    row('测试环境', '账号 B', '移动端'),
    row('测试环境', '账号 B', '后台')
  ];

  const result = reorderAccountPageRows(rows, '测试环境', '账号 A', ['jenkins', '移动端', '后台']);

  assert.deepEqual(result.map((item) => `${item.account}/${item.page}`), [
    '账号 A/jenkins',
    '账号 A/移动端',
    '账号 A/后台',
    '账号 B/移动端',
    '账号 B/后台'
  ]);
});

test('keeps omitted and disabled pages after the explicitly ordered pages', () => {
  const rows = [
    row('测试环境', '默认账号', '移动端'),
    row('测试环境', '默认账号', '隐藏窗口', false),
    row('测试环境', '默认账号', '后台')
  ];

  const result = reorderAccountPageRows(rows, '测试环境', '默认账号', ['后台', '移动端']);
  assert.deepEqual(result.map((item) => item.page), ['后台', '移动端', '隐藏窗口']);
});
