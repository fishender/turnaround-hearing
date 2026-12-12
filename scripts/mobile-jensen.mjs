import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9349, profile: '/tmp/chrome-mj-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 390, height: 844 });
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true, screenWidth: 390, screenHeight: 844 });
await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await cdp.send('Page.reload'); await sleep(900);
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
await click('#btn-start'); await sleep(200); await click('[data-mode="jensen"]'); await sleep(250); await click('#btn-enter-hearing'); await sleep(800);
for (let i=0;i<20;i++){ await click('#dialogue-next'); await sleep(140); }
await sleep(700);
console.log(await cdp.eval(`(()=>{const n=document.querySelector('#testimony-panel'); const r=n.getBoundingClientRect(); return JSON.stringify({x:r.x,w:r.width, hidden:n.hidden, left:getComputedStyle(n).left, right:getComputedStyle(n).right})})()`));
await cdp.screenshot('/tmp/mob-jensen.png');
cdp.close(); process.exit(0);
