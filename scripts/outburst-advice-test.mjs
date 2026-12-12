import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = process.env.ACCESS_TOKEN || (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9396, profile: '/tmp/chrome-outburst-advice' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitFor = async (fn, label, timeout = 90000) => {
  const started = Date.now();
  while (Date.now() - started < timeout) { if (await fn()) return; await sleep(400); }
  throw new Error('timeout: ' + label);
};
await sleep(900);
if (await cdp.eval(`!!document.querySelector('#key-gate-start')`)) { await click('#key-gate-start'); await sleep(600); }
await click('[data-start-role="jensen"]');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'opening');
console.log('opening hint', JSON.stringify(await text('#advice-hint')));
await cdp.eval(`(()=>{const i=document.querySelector('#story-input'); i.value='主席，你连这个问题都问不明白，你真是个蠢货。'; i.dispatchEvent(new Event('input',{bubbles:true})); document.querySelector('#story-form').requestSubmit();})()`);
await waitFor(async () => !(await cdp.eval(`document.querySelector('#story-warnings')?.hidden`)), 'warning badge', 120000);
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'free cards', 120000);
await sleep(700);
console.log('mode', JSON.stringify(await text('#story-mode-label')));
console.log('warning', JSON.stringify(await text('#story-warnings')));
console.log('hint', JSON.stringify(await text('#advice-hint')));
console.log('reaction', JSON.stringify((await text('#speech-reaction')).slice(0, 300)));
console.log('speaker', JSON.stringify(await text('#speech-name')));
console.log('speech', JSON.stringify((await text('#speech-text')).slice(0, 260)));
const hint = await text('#advice-hint');
if (!hint.includes('先处理')) throw new Error('damage-control hint missing: ' + hint);
const cards = JSON.parse(await cdp.eval(`JSON.stringify([...document.querySelectorAll('#advice-list .advice-card')].map(n=>({cls:n.className,label:n.querySelector('.advice-label')?.textContent,text:n.querySelector('.advice-text')?.textContent})))`));
const counsel = (await text('#advice-reaction')).replace(/\s+/g, ' ').trim();
if (!counsel) throw new Error('counsel reaction strip is missing');
if (!counsel.includes('Tim Scott')) throw new Error('counsel reaction does not name the target: ' + counsel);
if (!/(道歉|收回|记录|主席)/.test(counsel)) throw new Error('counsel reaction is not damage control: ' + counsel);
if (cards.length !== 3) throw new Error('expected 3 damage-control cards, got ' + cards.length);
if (cards.some((c) => /is-historical|is-canonical/.test(c.cls))) throw new Error('outburst cards must not be marked historical/canonical');
if (cards.some((c) => /按记录/.test(c.label || ''))) throw new Error('outburst card must not be a record card');
for (const c of cards) {
  if (!c.text.includes('Tim Scott')) throw new Error('card does not name target: ' + c.text);
  if (!/(收回|道歉|记录|主席|更正)/.test(c.text)) throw new Error('card is not damage control: ' + c.text);
}
console.log('counsel', JSON.stringify(counsel));
console.log('cards', JSON.stringify(cards));
await cdp.screenshot('logs/screens/outburst-counsel-fixed.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
