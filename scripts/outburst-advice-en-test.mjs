import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = process.env.ACCESS_TOKEN || (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9397, profile: '/tmp/chrome-outburst-en' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}&lang=en`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitFor = async (fn, label, timeout = 120000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) { if (await fn()) return; await sleep(400); }
  throw new Error('timeout: ' + label);
};
await sleep(900);
if (await cdp.eval(`!!document.querySelector('#key-gate-start')`)) { await click('#key-gate-start'); await sleep(600); }
await click('[data-start-role="jensen"]');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'opening');
await cdp.eval(`(()=>{const i=document.querySelector('#story-input'); i.value='Chairman, you are too stupid to understand the question.'; i.dispatchEvent(new Event('input',{bubbles:true})); document.querySelector('#story-form').requestSubmit();})()`);
await waitFor(async () => !(await cdp.eval(`document.querySelector('#story-warnings')?.hidden`)), 'warning', 120000);
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'cards', 120000);
await sleep(600);
const counsel = (await text('#advice-reaction')).replace(/\s+/g, ' ').trim();
const cards = JSON.parse(await cdp.eval(`JSON.stringify([...document.querySelectorAll('#advice-list .advice-card')].map(n=>({cls:n.className,label:n.querySelector('.advice-label')?.textContent,text:n.querySelector('.advice-text')?.textContent})))`));
console.log('warning', JSON.stringify(await text('#story-warnings')));
console.log('counsel', JSON.stringify(counsel));
console.log('cards', JSON.stringify(cards));
if (!counsel.includes('COUNSEL REACTS')) throw new Error('English counsel label missing');
if (!counsel.includes('Tim Scott')) throw new Error('English counsel target missing');
if (/[\u4e00-\u9fff]/.test(counsel)) throw new Error('Chinese text leaked into English counsel');
if (cards.length !== 3) throw new Error('expected 3 cards');
for (const c of cards) {
  if (c.cls.includes('is-historical') || c.cls.includes('is-canonical')) throw new Error('outburst card marked historical');
  if (/on the record/i.test(c.label || '')) throw new Error('outburst card is a record card');
  if (!c.text.includes('Tim Scott')) throw new Error('card target missing: ' + c.text);
  if (!/(withdraw|apolog|record|chair|correct)/i.test(c.text)) throw new Error('card is not damage control: ' + c.text);
  if (/[\u4e00-\u9fff]/.test(c.text)) throw new Error('Chinese text leaked into English card');
}
await cdp.screenshot('logs/screens/outburst-counsel-en.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
