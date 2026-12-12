import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PORT = 4181;
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));

function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }
async function waitHealth() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/api/health`);
      if (r.ok) return r;
    } catch {}
    await wait(100);
  }
  throw new Error('server did not start');
}

test('server serves static files, health and refuses LLM without a key', async () => {
  const child = spawn(process.execPath, ['server.mjs'], {
    cwd: root,
    env: { ...process.env, PORT: String(PORT), DEEPSEEK_API_KEY: '', DISABLE_DSH_CREDENTIALS: '1', DEEPSEEK_BASE_URL: 'http://127.0.0.1:9' },
    stdio: ['ignore', 'ignore', 'ignore']
  });
  try {
    const health = await waitHealth();
    const h = await health.json();
    assert.equal(h.ok, true);
    assert.equal(h.server_key, false);
    assert.equal(h.version, pkg.version);
    const index = await fetch(`http://127.0.0.1:${PORT}/`);
    assert.equal(index.status, 200);
    assert.match(index.headers.get('content-type'), /text\/html/);
    const js = await fetch(`http://127.0.0.1:${PORT}/js/data.js`);
    assert.equal(js.status, 200);
    const noKey = await fetch(`http://127.0.0.1:${PORT}/api/llm`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ messages: [{ role: 'user', content: 'hello' }] })
    });
    assert.equal(noKey.status, 401);
    const body = await noKey.json();
    assert.equal(body.code, 'NO_KEY');
    const noStory = await fetch(`http://127.0.0.1:${PORT}/api/story/turn`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ role: 'jensen', beatIndex: 0, action: '开庭' })
    });
    assert.equal(noStory.status, 401);
    assert.equal((await noStory.json()).code, 'NO_KEY');
  } finally {
    child.kill('SIGTERM');
    await wait(250);
  }
});

test('server rejects path traversal', async () => {
  const child = spawn(process.execPath, ['server.mjs'], {
    cwd: root,
    env: { ...process.env, PORT: String(PORT + 1), DEEPSEEK_API_KEY: '', DISABLE_DSH_CREDENTIALS: '1' },
    stdio: ['ignore', 'ignore', 'ignore']
  });
  try {
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${PORT + 1}/api/health`);
        if (r.ok) break;
      } catch {}
      await wait(100);
    }
    const r = await fetch(`http://127.0.0.1:${PORT + 1}/..%2fserver.mjs`);
    assert.ok([403, 404].includes(r.status));
  } finally {
    child.kill('SIGTERM');
    await wait(250);
  }
});
