import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORY, BEATS, JUSTICES, STORY_FILES,
  buildStoryMessages, normalizeStoryResult, fallbackStoryResult, applyStoryState
} from '../public/js/story-data.js';
import { EVIDENCE_BY_ID } from '../public/js/data.js';
import { EVIDENCE_DETAIL_EN, EVIDENCE_SUMMARY_EN } from '../public/js/evidence-en.js';
import { CHARACTER_ANALYSIS_EN } from '../public/js/cast-en.js';

test('story has six beats with valid advisors, files and fallbacks', () => {
  assert.equal(BEATS.length, 6);
  for (const b of BEATS) {
    assert.ok(b.id && b.title && b.historical?.jensen && b.historical?.senator, b.id);
    for (const id of b.files) assert.ok(STORY_FILES[id], `${b.id} file ${id}`);
    for (const id of b.advisors) assert.ok(JUSTICES[id], `${b.id} advisor ${id}`);
    if (b.n > 1) {
      assert.equal(b.fallbackSuggestions.length, 3, `${b.id} suggestions`);
      assert.equal(b.fallbackSuggestions.filter((s) => s.historical).length, 1, `${b.id} one historical`);
    }
  }
});

test('opening unlock points at the device files, not later clearance files', () => {
  assert.deepEqual(BEATS[0].files, []);
  assert.deepEqual(BEATS[1].files.sort(), ['F_CLOSED', 'F_DEVICES', 'F_MAST'].sort());
  assert.ok(BEATS[1].files.includes('F_DEVICES'));
  assert.equal(BEATS[2].files.includes('F_SECFORM'), true);
});

test('counsel bench has five real defense lawyers with photo-ready profiles', () => {
  assert.equal(Object.keys(JUSTICES).length, 5);
  for (const j of Object.values(JUSTICES)) {
    assert.equal(j.party, 'J');
    assert.ok(j.persona.length > 120);
    assert.ok(j.stance.length > 20);
    assert.equal(j.portrait?.judicial, false);
    assert.equal(j.noPhoto, false);
    assert.match(j.role, /辩护律师/);
    assert.ok(['Joshua A. Levy', 'Walter Brown', 'Harris Fischman', 'Lorin L. Reisner', 'Melinda Haag'].includes(j.name));
  }
});

test('story prompt contains facts, role, advisors and JSON contract', () => {
  const messages = buildStoryMessages({
    role: 'senator', playerId: 'warren', beatIndex: 1,
    state: { momentum: 0, fidelity: 100, turns: 0 },
    action: '要求书记员宣读 S-02。',
    justice: 'levy', prop: 'F_CLOSED', history: []
  });
  const system = messages[0].content;
  const user = messages[1].content;
  assert.ok(system.includes('叙事导演'));
  assert.ok(system.includes('不要替玩家做决定') || system.includes('玩家的行动'));
  assert.ok(user.includes('[BEAT:devices]'));
  assert.ok(user.includes('Elizabeth Warren'));
  assert.ok(user.includes('Joshua A. Levy'));
  assert.ok(user.includes('F_CLOSED') || user.includes('S-01'));
  assert.ok(system.includes('"blocks"'));
  assert.ok(system.includes('开场特别规则'));
});

test('normalize fills missing suggestions from fallback and keeps one historical', () => {
  const nextBeat = BEATS[2];
  const raw = {
    blocks: [{ type: 'narration', text: '书记员把文件放下。' }],
    state_delta: { momentum: 1, fidelity: 2 },
    historical: true,
    suggestions: [
      { justice: 'brown', text: '追问监督链。', label: '权利', historical: false },
      { justice: 'fischman', text: '锁定日期。', label: '记录', historical: true }
    ],
    ending: null,
    audit_note: 'test'
  };
  const out = normalizeStoryResult(raw, { beatIndex: 1, nextBeat, role: 'jensen', requestedHistorical: false, state: {} });
  assert.equal(out.suggestions.length, 3);
  assert.equal(out.suggestions.filter((s) => s.historical).length, 1);
  assert.deepEqual(out.unlocked_files, nextBeat.files);
  assert.equal(out.source, 'ai');
});

test('normalize final ending and fallback', () => {
  const raw = {
    blocks: [{ type: 'narration', text: '听证会休会。' }],
    state_delta: { momentum: -1, fidelity: -2 },
    historical: false,
    suggestions: [],
    ending: { headline: '测试头条', body: '测试正文', outcome: '测试结局' },
    audit_note: 'final'
  };
  const out = normalizeStoryResult(raw, { beatIndex: 5, nextBeat: null, role: 'jensen', requestedHistorical: false, state: {} });
  assert.equal(out.ending.headline, '测试头条');
  assert.equal(out.suggestions.length, 0);
  const fb = fallbackStoryResult({ beatIndex: 5, nextBeat: null, state: { fidelity: 100, momentum: 0 }, role: 'jensen' });
  assert.ok(fb.ending.headline.length > 4);
});

test('deviation always lowers fidelity, opening stays neutral', () => {
  const before = { momentum: 0, fidelity: 100, turns: 0, flags: [], lastHistorical: false };
  const opening = applyStoryState(before, { state_delta: { momentum: 2, fidelity: 8 }, historical: true }, { historical: true, isOpening: true });
  assert.equal(opening.fidelity, 100);
  assert.equal(opening.momentum, 0);
  const deviation = applyStoryState(before, { state_delta: { momentum: 1, fidelity: 8 }, historical: false }, { historical: false, isOpening: false });
  assert.ok(deviation.fidelity < 100);
  const history = applyStoryState(before, { state_delta: { momentum: 1, fidelity: 0 }, historical: true }, { historical: true, isOpening: false });
  assert.equal(history.fidelity, 100);
  const rejoined = applyStoryState(
    { momentum: -1, fidelity: 100, turns: 4, flags: ['rejoined_record'], lastHistorical: true },
    { state_delta: { momentum: 0, fidelity: 0 } },
    { historical: true, isOpening: false }
  );
  assert.equal(rejoined.fidelity, 95);
  const warned = applyStoryState(
    { momentum: -3, fidelity: 91, turns: 8, outbursts: 2, flags: ['outburst'], lastHistorical: false },
    { state_delta: { fidelity: -4 } },
    { historical: false, isOpening: false }
  );
  assert.equal(warned.outbursts, 2);
  assert.ok(warned.fidelity < 91);
});


test('every file and cast card has an English body, not a Chinese fallback', () => {
  for (const f of Object.values(STORY_FILES)) {
    const evidence = EVIDENCE_BY_ID[f.evidenceId];
    assert.ok(evidence, `${f.id} evidence`);
    const body = EVIDENCE_DETAIL_EN[evidence.id];
    assert.ok(body && body.length > 180, `${evidence.id} English body`);
    assert.doesNotMatch(body, /[\u4e00-\u9fff]/, `${evidence.id} contains Chinese text`);
    const summary = EVIDENCE_SUMMARY_EN[evidence.id];
    assert.ok(summary && summary.length > 60, `${evidence.id} English summary`);
    assert.doesNotMatch(summary, /[\u4e00-\u9fff]/, `${evidence.id} summary contains Chinese text`);
  }
  assert.equal(Object.keys(CHARACTER_ANALYSIS_EN).length, 18);
  for (const text of Object.values(CHARACTER_ANALYSIS_EN)) {
    assert.ok(text.length > 80);
    assert.doesNotMatch(text, /[\u4e00-\u9fff]/);
  }
});
