import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9342, profile: '/tmp/chrome-go-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 1440, height: 900 });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const advance = async (n=14) => { for (let i=0;i<n;i++){ await click('#dialogue-next'); await sleep(150); } };
await click('#btn-start'); await sleep(200); await click('[data-mode="senator"]'); await sleep(200); await click('#btn-start-senator'); await sleep(300); await click('#btn-enter-hearing'); await sleep(900);
await advance(18); await sleep(700);
for (let k=0;k<7;k++) {
  const shown = await cdp.eval(`document.querySelector('#testimony-panel').hidden`);
  console.log('round',k,'panel hidden',shown,'hp',await text('#hud-player-val'));
  if (shown) break;
  await click('#btn-present'); await sleep(200);
  await click('[data-evidence="SEC_FORM"]'); await sleep(120);
  await click('#btn-present-now'); await sleep(500);
  await advance(12); await sleep(700);
}
console.log('modal', await cdp.eval(`document.querySelector('#modal-root').textContent.slice(0,200)`));
await cdp.screenshot('/tmp/gameover.png');
await click('#go-retry'); await sleep(900);
console.log('after retry hp', await text('#hud-player-val'), 'panel hidden', await cdp.eval(`document.querySelector('#testimony-panel').hidden`));
cdp.close(); process.exit(0);
