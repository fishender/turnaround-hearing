import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test('static demo is present and has a visible no-key / full-version affordance', async () => {
  const html = await readFile(path.join(root, 'public/demo.html'), 'utf8');
  const js = await readFile(path.join(root, 'public/js/demo.js'), 'utf8');
  const css = await readFile(path.join(root, 'public/css/demo.css'), 'utf8');
  assert.match(html, /js\/demo\.js/);
  assert.match(js, /带 Key 的完整版/);
  assert.match(js, /data-key/);
  assert.match(js, /locked-input/);
  assert.match(js, /12\/10 即使有 Key 也保持固定重构/);
  assert.match(js, /innerOptions/);
  assert.match(js, /choice-card inner/);
  assert.match(js, /预写分支/);
  assert.match(css, /key-banner/);
  assert.match(css, /locked-input/);
});

test('GitHub Pages root and Jekyll opt-out exist', async () => {
  const index = await readFile(path.join(root, 'index.html'), 'utf8');
  assert.match(index, /public\/demo\.html/);
  await access(path.join(root, '.nojekyll'));
});
