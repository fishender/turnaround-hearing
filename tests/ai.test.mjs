import test from 'node:test';
import assert from 'node:assert/strict';
import { parseJSONLoose, normalizeTestimony, buildTestimonyMessages, buildChatMessages, normalizeVerdict } from '../public/js/ai.js';
import { ACTS, ENDINGS } from '../public/js/data.js';

test('parseJSONLoose handles fences and trailing commas', () => {
  assert.deepEqual(parseJSONLoose('```json\n{"a":1,}\n```'), { a: 1 });
  assert.deepEqual(parseJSONLoose('prefix {"a":[1,2,],} suffix'), { a: [1, 2] });
  assert.throws(() => parseJSONLoose('no json here'));
});

test('normalizeTestimony forces four statements and the canonical target evidence', () => {
  const act = ACTS.senator[0];
  const raw = act.fallback;
  const t = normalizeTestimony(raw, act, 'test');
  assert.equal(t.statements.length, 4);
  assert.equal(t.source, 'test');
  assert.equal(t.statements[act.targetIndex].text, raw.statements[act.targetIndex].text);
});

test('target keyword guard falls back to the canonical target line if AI drifts', () => {
  const act = ACTS.senator[0];
  const raw = JSON.parse(JSON.stringify(act.fallback));
  raw.statements[act.targetIndex].text = '我今天心情很好，天气也不错，谢谢大家。';
  const t = normalizeTestimony(raw, act, 'test');
  assert.equal(t.statements[act.targetIndex].text, act.fallback.statements[act.targetIndex].text);
});

test('testimony prompt includes the act, evidence and JSON contract', () => {
  const messages = buildTestimonyMessages({ mode: 'senator', actIndex: 0, playerId: 'warren' });
  const all = messages.map((m) => m.content).join('\n');
  assert.ok(all.includes('[TASK:testimony]'));
  assert.ok(all.includes('[ACT:s1]'));
  assert.ok(all.includes('DEVICES'));
  assert.ok(all.includes('"breakLine"'));
  assert.ok(all.includes('Elizabeth Warren'));
});

test('chat prompt keeps the character system prompt and history', () => {
  const messages = buildChatMessages('kennedy', [
    { role: 'user', content: '你觉得他在撒谎吗？' },
    { role: 'assistant', content: 'Well...' }
  ], '你今晚睡得着吗？');
  assert.equal(messages[0].role, 'system');
  assert.ok(messages[0].content.includes('John Kennedy'));
  assert.ok(messages.some((m) => m.content === '你今晚睡得着吗？'));
  assert.ok(messages.some((m) => m.content === 'Well...'));
});

test('normalizeVerdict never returns empty required fields', () => {
  const out = normalizeVerdict({ headline: 'AI 头条' }, ENDINGS.senator.A);
  assert.equal(out.headline, 'AI 头条');
  assert.ok(out.body.length > 10);
  assert.ok(out.ai_line.length >= 0);
});
