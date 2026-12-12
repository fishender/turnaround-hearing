import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9334, profile: '/tmp/chrome-flow-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 1440, height: 900 });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const shot = async (name) => { await sleep(500); await cdp.screenshot(`/tmp/${name}.png`); console.log('shot', name); };
await sleep(500);
await click('#btn-start'); await sleep(700); await shot('mode');
await click('[data-mode="senator"]'); await sleep(700); await shot('select');
await click('#btn-start-senator'); await sleep(800); await shot('brief');
await click('#btn-enter-hearing'); await sleep(1000);
// advance intro
for (let i=0;i<16;i++) { await click('#dialogue-next'); await sleep(180); }
await sleep(800); await shot('game-cross');
console.log('phase', await cdp.eval(`document.querySelector('#testimony-panel').hidden ? 'hidden' : 'shown'`));
// select statement 2 and press
await click('.statement[data-index="1"]'); await sleep(300);
await click('#btn-press'); await sleep(900); await shot('press');
for (let i=0;i<8;i++) { await click('#dialogue-next'); await sleep(180); }
await sleep(700); await shot('after-press');
// open record
await click('#act-present'); await sleep(700); await shot('record');
await click('[data-evidence="SINGAPORE_REVENUE"]'); await sleep(400); await shot('record-detail');
await click('#evidence-drawer .drawer-close'); await sleep(400);
// wrong evidence
await click('#act-present'); await sleep(500);
await click('[data-evidence="SEC_FORM"]'); await sleep(400);
await click('#btn-present-now'); await sleep(900); await shot('wrong');
for (let i=0;i<8;i++) { await click('#dialogue-next'); await sleep(160); }
await sleep(600); await shot('after-wrong');
console.log('hud', await cdp.eval(`document.querySelector('#hud-player-val').textContent`));
cdp.close(); process.exit(0);
