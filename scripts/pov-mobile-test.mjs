import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9381, profile: '/tmp/chrome-povm-th' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 390, height: 844 });
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true, screenWidth: 390, screenHeight: 844 });
await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await cdp.send('Page.reload'); await sleep(1000);
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
await sleep(1200); await cdp.screenshot('/tmp/povm-gate.png'); await click('#key-gate-start'); await sleep(600);
await click('[data-start-role="jensen"]');
for (let i=0;i<50;i++){ const n=await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`); if(n>=3) break; await sleep(1000); }
await sleep(500);
console.log('advice', await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`), 'senators', await cdp.eval(`document.querySelectorAll('#senator-row .senator').length`));
console.log('scrollW/clientW', await cdp.eval(`JSON.stringify({row:[document.querySelector('#senator-row').scrollWidth,document.querySelector('#senator-row').clientWidth], adv:[document.querySelector('#advice-list').scrollWidth,document.querySelector('#advice-list').clientWidth]})`));
await cdp.screenshot('/tmp/povm-main.png');
console.log('speech', await cdp.eval(`document.querySelector('#speech-text')?.textContent.slice(0,100)`));
console.log('question style', await cdp.eval(`(()=>{const b=document.querySelector('#speech-bubble').getBoundingClientRect();const s=getComputedStyle(document.querySelector('#speech-text'));return JSON.stringify({font:s.fontSize,w:Math.round(b.width),h:Math.round(b.height),top:Math.round(b.top),bottom:Math.round(b.bottom)});})()`));
await click('#advice-list .advice-card');
for (let i=0;i<50;i++){ const n=await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`); if(n>=3) break; await sleep(1000); }
await sleep(500);
console.log('after turn speech', await cdp.eval(`document.querySelector('#speech-name')?.textContent`), '|', await cdp.eval(`document.querySelector('#speech-text')?.textContent.slice(0,100)`));
await cdp.screenshot('/tmp/povm-turn.png');
cdp.close(); await sleep(300); process.exit(0);
