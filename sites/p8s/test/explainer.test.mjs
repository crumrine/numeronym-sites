import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('parameter explainer does not promise accuracy', async () => {
  const source = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.match(source, /none guarantees an accurate answer/);
  assert.doesNotMatch(source, /the difference\s+between AI that helps and AI that hallucinates/);
});
