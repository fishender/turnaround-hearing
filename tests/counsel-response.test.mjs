import test from 'node:test';
import assert from 'node:assert/strict';
import { buildOutburstCounsel } from '../lib/counsel-response.mjs';
import { JUSTICES } from '../public/js/story-data.js';

const base = {
  advisors: ['levy', 'brown', 'reisner'],
  justices: JUSTICES,
  targetName: 'Tim Scott',
  topic: '记录之日',
  type: 'insult',
  count: 1,
  lang: 'zh'
};

test('outburst counsel always returns three damage-control lines, never next-issue cards', () => {
  const out = buildOutburstCounsel(base);
  assert.equal(out.suggestions.length, 3);
  assert.deepEqual(out.suggestions.map((s) => s.justice), ['levy', 'brown', 'reisner']);
  for (const s of out.suggestions) {
    assert.equal(s.historical, false);
    assert.equal(s.canonical, false);
    assert.match(s.text, /收回|道歉|记录|主席|更正/);
    assert.ok(s.text.includes('Tim Scott'));
    assert.doesNotMatch(s.text, /按记录|下一议题/);
  }
  assert.equal(out.reaction.justice, 'brown');
  assert.match(out.reaction.text, /Tim Scott/);
  assert.match(out.reaction.text, /道歉|记录/);
});

test('outburst counsel escalates the warning language at four and above', () => {
  const out = buildOutburstCounsel({ ...base, count: 4 });
  assert.match(out.reaction.text, /第 4 次/);
  assert.match(out.reaction.text, /藐视/);
});

test('sexual humiliation and contempt pick the crisis/procedure lawyer', () => {
  const sexual = buildOutburstCounsel({ ...base, type: 'sexual_harassment', count: 1 });
  assert.equal(sexual.reaction.justice, 'brown');
  assert.match(sexual.reaction.text, /止血/);

  const contempt = buildOutburstCounsel({ ...base, advisors: ['levy', 'haag', 'fischman'], type: 'contempt', count: 3 });
  assert.equal(contempt.reaction.justice, 'haag');
  assert.match(contempt.reaction.text, /程序裁定|清场/);
});

test('English outburst counsel is fully English and still names the target', () => {
  const out = buildOutburstCounsel({ ...base, lang: 'en', topic: 'THE RECORD' });
  assert.equal(out.suggestions.length, 3);
  for (const s of out.suggestions) {
    assert.doesNotMatch(s.text, /[\u4e00-\u9fff]/);
    assert.match(s.text, /withdraw|apolog|record|chair|correct/i);
    assert.ok(s.text.includes('Tim Scott'));
    assert.equal(s.historical, false);
  }
  assert.doesNotMatch(out.reaction.text, /[\u4e00-\u9fff]/);
  assert.match(out.reaction.text, /Tim Scott/);
});
