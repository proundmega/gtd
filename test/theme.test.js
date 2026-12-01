import test from 'node:test';
import assert from 'node:assert/strict';
import { getTheme, normalizeTheme, resolveTheme } from '../src/theme.js';

test('normalizeTheme accepts the built-in themes', () => {
  assert.equal(normalizeTheme('system'), 'system');
  assert.equal(normalizeTheme('light'), 'light');
  assert.equal(normalizeTheme('dark'), 'dark');
});

test('normalizeTheme rejects invalid values', () => {
  assert.equal(normalizeTheme('sepia'), null);
  assert.equal(normalizeTheme(''), null);
  assert.equal(normalizeTheme(null), null);
  assert.equal(normalizeTheme(undefined), null);
});

test('resolveTheme resolves system using the dark preference', () => {
  assert.equal(resolveTheme('system', true), 'dark');
  assert.equal(resolveTheme('system', false), 'light');
});

test('getTheme reads the theme from a store-like object', () => {
  const store = { getState: () => ({ settings: { theme: 'dark' } }) };
  assert.equal(getTheme(store), 'dark');

  const fallback = { getState: () => ({ settings: {} }) };
  assert.equal(getTheme(fallback), 'system');
});
