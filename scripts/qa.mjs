import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9347, profile: '/tmp/chrome-qa-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push('EXC ' + (p.exceptionDetails?.exception?.description || p.exceptionDetails?.text)));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push('LOG ' + p.entry.text); });
cdp.on('Network.loadingFailed', (p) => {
  if (!/favicon/.test(p.url || '')) errors.push('NET ' + p.errorText + ' ' + p.url);
});
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const advance = async (n=24) => { for (let i=0;i<n;i++){ await click('#dialogue-next'); await sleep(130); } };
const present = async (id) => { await click('#btn-present'); await sleep(220); await click(`[data-evidence="${id}"]`); await sleep(120); await click('#btn-present-now'); await sleep(500); };
await click('#btn-start'); await sleep(200); await click('[data-mode="senator"]'); await sleep(200); await click('#btn-start-senator'); await sleep(300); await click('#btn-enter-hearing'); await sleep(800);
await advance(18); await sleep(600);
// press, hint, record
await click('#btn-hint'); await sleep(300); await click('.modal-close'); await sleep(200);
await click('.statement[data-index="1"]'); await click('#btn-press'); await sleep(400); await advance(6); await sleep(500);
await click('#btn-record'); await sleep(300); await click('.drawer-close'); await sleep(200);
await present('SEC_FORM'); await advance(10); await sleep(500);
await present('DEVICES'); await sleep(700);
await advance(30); await sleep(900);
await present('SINGAPORE_REVENUE'); await advance(30); await sleep(900);
await present('BOARD_REVERSAL'); await advance(30); await sleep(900);
await click('[data-final="GENERAL_COUNSEL"]'); await sleep(500); await advance(16); await sleep(1500);
await cdp.screenshot('/tmp/qa-verdict.png');
// chat
await click('[data-open="chat"]'); await sleep(500);
await cdp.eval(`document.querySelector('#chat-input').value='你后悔吗？'; document.querySelector('#chat-form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));`);
await sleep(1400);
await click('[data-back="title"]'); await sleep(500);
console.log('errors', JSON.stringify(errors));
console.log('title active', await cdp.eval(`document.querySelector('#screen-title').classList.contains('is-active')`));
cdp.close(); process.exit(0);
