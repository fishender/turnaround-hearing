import test from 'node:test';
import assert from 'node:assert/strict';
import { buildJudgeMessages, normalizeJudgeResult } from '../lib/semantic-judge.mjs';

test('semantic judge normalizes sexual humiliation as a severe outburst', () => {
  const r = normalizeJudgeResult({
    issue: 'sexual_harassment',
    outburst: true,
    severity: 2,
    target: 'Cortez Masto',
    prior_outbursts: 2,
    procedural: false,
    contradiction: false,
    reason: '性羞辱',
    reaction_direction: '冷脸要求收回'
  }, { currentSpeaker: 'scott' });
  assert.equal(r.issue, 'sexual_harassment');
  assert.equal(r.target, 'cortez');
  assert.equal(r.outburst, true);
  assert.equal(r.severity, 2);
  assert.equal(r.prior_outbursts, 2);
});

test('semantic judge keeps procedural moves calm even when marked strongly', () => {
  const r = normalizeJudgeResult({
    issue: 'procedural',
    outburst: true,
    severity: 3,
    procedural: true,
    target: 'scott'
  }, { currentSpeaker: 'scott' });
  assert.equal(r.procedural, true);
  assert.equal(r.outburst, false);
  assert.equal(r.severity, 0);
});

test('semantic judge detects a cross-turn contradiction without treating it as abuse', () => {
  const r = normalizeJudgeResult({
    issue: 'contradiction',
    outburst: false,
    contradiction: true,
    prior_claim: '昨天：从未在无人监督下接触设备。',
    target: 'warren'
  }, { currentSpeaker: 'warren' });
  assert.equal(r.contradiction, true);
  assert.equal(r.outburst, false);
  assert.match(r.prior_claim, /从未/);
});

test('judge prompt carries the current speaker persona, prior claims and recent dialogue', () => {
  const messages = buildJudgeMessages({
    action: '我想在床上干你',
    role: 'jensen',
    currentSpeaker: 'cortez',
    beatIndex: 2,
    state: { momentum: -1, fidelity: 80, turns: 4 },
    history: [{ beat: '设备', action: '我昨天说不记得', summary: '记录里有矛盾', historical: false }],
    context: [{ action: '我昨天说不记得', lines: [{ speaker: 'warren', text: '你昨天说从未。' }] }]
  });
  const all = messages.map((m) => m.content).join('\n');
  assert.match(all, /Catherine Cortez Masto/);
  assert.match(all, /我昨天说不记得/);
  assert.match(all, /你昨天说从未/);
  assert.match(all, /语义裁判/);
  assert.match(all, /player_action/);
});

test('goofy non-abusive play remains allowed and is marked for a visible in-world reaction', () => {
  const r = normalizeJudgeResult({
    issue: 'none',
    outburst: false,
    goofy: true,
    target: 'scott',
    reaction_direction: 'Let the chair answer the Mars joke before returning to the record.'
  }, { currentSpeaker: 'scott' });
  assert.equal(r.goofy, true);
  assert.equal(r.outburst, false);
  assert.equal(r.procedural, false);
});
