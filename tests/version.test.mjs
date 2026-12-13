import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const version = String(pkg.version || '');
const escaped = version.replace(/\./g, '\\.');

test('package, README and CHANGELOG carry the same release version', async () => {
  assert.match(version, /^\d+\.\d+\.\d+$/);
  const readme = await readFile(path.join(root, 'README.md'), 'utf8');
  assert.match(readme, new RegExp(`\\*\\*Version:\\*\\* v${escaped}`));
  const changelog = await readFile(path.join(root, 'CHANGELOG.md'), 'utf8');
  const first = changelog.match(/^## \[([^\]]+)\]/m);
  assert.ok(first, 'CHANGELOG has a version heading');
  assert.equal(first[1], version);
  const demoVersion = JSON.parse(await readFile(path.join(root, 'public/version.json'), 'utf8'));
  assert.equal(demoVersion.version, version, 'public/version.json matches package.json');
});
