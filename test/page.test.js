import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');

test('page is Ukrainian and fits a phone screen', () => {
  assert.match(html, /<html lang="uk">/);
  assert.match(html, /name="viewport" content="width=device-width/);
});

test('page loads nothing from other sites', () => {
  assert.doesNotMatch(html, /(?:src|href)="(?:https?:)?\/\//);
});
