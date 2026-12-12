import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9378, profile: '/tmp/chrome-access-th' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
await sleep(800);
console.log('url after token capture:', await cdp.eval('location.href'));
console.log('badge:', await text('#ai-badge'));
await click('[data-start-role="jensen"]');
for (let i = 0; i < 50; i++) {
  const n = await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`);
  if (n >= 3) break;
  await sleep(1000);
}
await sleep(400);
console.log('suggestions:', await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`));
console.log('beat:', await text('#story-beat-title'), 'files:', await text('#story-file-count'));
console.log('errors:', JSON.stringify(errors));
await cdp.screenshot('/tmp/game-live.png');
cdp.close();
await sleep(500);
process.exit(0);
