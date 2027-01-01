import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('embedding explainer qualifies model-dependent similarity', async () => {
  const source = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.match(source, /Related items may sit close together/);
  assert.match(source, /the model and what it has learned/);
  assert.doesNotMatch(source, /Things that are similar end up close together/);
});
