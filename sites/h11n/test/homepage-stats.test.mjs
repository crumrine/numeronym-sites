import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('homepage does not present unsupported usage statistics', async () => {
  const source = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /hallucinations catalogued|quizzes taken|average human accuracy/i);
  assert.match(source, /The Hall of Fame/);
  assert.match(source, /Real or Hallucinated/);
});

test('explainer describes false content without claiming every error is entirely fabricated', async () => {
  const source = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.match(source, /plausible but is false or made up/);
  assert.doesNotMatch(source, /entirely fabricated/);
});
