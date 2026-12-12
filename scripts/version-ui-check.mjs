import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = process.env.ACCESS_TOKEN || (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const pkg = JSON.parse(await fs.readFile(new URL('../package.json', import.meta.url), 'utf8'));
const expected = `v${pkg.version}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9398, profile: '/tmp/chrome-version-ui' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
await sleep(1400);
const versions = await cdp.eval(`JSON.stringify([...document.querySelectorAll('[data-app-version]')].map(n=>n.textContent))`);
console.log('version labels', versions);
if (await cdp.eval(`!!document.querySelector('#key-gate-start')`)) {
  await cdp.eval(`document.querySelector('#key-gate-start').click()`);
  await sleep(400);
}
await cdp.eval(`document.querySelector('[data-story="settings"]')?.click()`);
await sleep(700);
const settings = await cdp.eval(`document.querySelector('#modal-root')?.innerText || ''`);
const line = settings.split('\n').find((x) => /版本|Version/.test(x)) || '';
console.log('settings version', JSON.stringify(line.trim()));
if (!versions.includes(expected)) throw new Error('title/footer version missing: ' + versions);
if (!line.includes(expected)) throw new Error('settings version missing: ' + line);
cdp.close(); await sleep(300); process.exit(0);
