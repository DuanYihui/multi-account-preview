'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { canonicalPageOrigin, sameSessionScope, sessionScopeKey } = require('../session-scope');

test('keeps pages on the same account and origin in one session scope', () => {
  assert.equal(
    sessionScopeKey('测试环境:默认账号', 'http://pfzone.senguo.me:3009/easy'),
    sessionScopeKey('测试环境:默认账号', 'http://pfzone.senguo.me:3009/manage')
  );
});

test('isolates different ports', () => {
  assert.notEqual(
    sessionScopeKey('测试环境:默认账号', 'http://pfzone.senguo.me:3009'),
    sessionScopeKey('测试环境:默认账号', 'http://pfzone.senguo.me:3010')
  );
  assert.equal(
    sameSessionScope('http://pfzone.senguo.me:3009', 'http://pfzone.senguo.me:3010'),
    false
  );
});

test('isolates different protocols, hosts, and accounts', () => {
  assert.equal(sameSessionScope('http://pfzone.senguo.me:3009', 'https://pfzone.senguo.me:3009'), false);
  assert.equal(sameSessionScope('http://pfzone.senguo.me:3009', 'http://other.senguo.me:3009'), false);
  assert.notEqual(
    sessionScopeKey('账号 A', 'http://pfzone.senguo.me:3009'),
    sessionScopeKey('账号 B', 'http://pfzone.senguo.me:3009')
  );
});

test('normalizes default ports as the same origin', () => {
  assert.equal(canonicalPageOrigin('http://pfzone.senguo.me:80/path'), 'http://pfzone.senguo.me');
  assert.equal(canonicalPageOrigin('https://pfzone.senguo.me:443/path'), 'https://pfzone.senguo.me');
  assert.equal(sameSessionScope('http://pfzone.senguo.me', 'http://pfzone.senguo.me:80/path'), true);
});
