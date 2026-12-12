import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACTS, CHARACTERS, EVIDENCE, EVIDENCE_BY_ID, FINAL_STRIKE, ENDINGS,
  PLAYABLE_SENATORS, PASSIVES, MODES, DIFFICULTIES
} from '../public/js/data.js';

test('all acts have four statements and a valid canonical contradiction', () => {
  for (const mode of ['senator', 'jensen']) {
    assert.equal(ACTS[mode].length, 3);
    for (const act of ACTS[mode]) {
      assert.equal(act.fallback.statements.length, 4, `${act.id} statements`);
      assert.ok(act.targetIndex >= 0 && act.targetIndex < 4, `${act.id} targetIndex`);
      assert.ok(EVIDENCE_BY_ID[act.breakEvidence], `${act.id} breakEvidence`);
      assert.ok(act.fallback.breakLine.length > 4, `${act.id} breakLine`);
      assert.ok(act.fallback.hint.length > 4, `${act.id} hint`);
      assert.ok(Array.isArray(act.targetKeywords) && act.targetKeywords.length > 0, `${act.id} keywords`);
      for (const s of act.fallback.statements) {
        assert.ok(s.text && s.press && s.response, `${act.id} statement fields`);
      }
      for (const line of [...act.intro, ...(act.outro || []), ...(act.fallback.aftermath || [])]) {
        assert.ok(line.speaker && line.text, `${act.id} dialogue line`);
        if (!['player', 'clerk', 'narrator', 'jensen'].includes(line.speaker)) {
          assert.ok(CHARACTERS[line.speaker], `${act.id} speaker ${line.speaker}`);
        }
      }
    }
  }
});

test('all evidence is unique and has display fields', () => {
  const ids = new Set();
  for (const e of EVIDENCE) {
    assert.ok(!ids.has(e.id), `duplicate evidence ${e.id}`);
    ids.add(e.id);
    assert.ok(e.title && e.summary && e.detail && e.source, `${e.id} fields`);
  }
  assert.ok(EVIDENCE.length >= 20);
});

test('final strike options exist and include the correct exhibit', () => {
  for (const mode of ['senator', 'jensen']) {
    const f = FINAL_STRIKE[mode];
    assert.equal(f.options.length, 3);
    assert.ok(f.options.includes(f.correct));
    for (const id of f.options) assert.ok(EVIDENCE_BY_ID[id], `${mode} option ${id}`);
    assert.ok(f.success.length > 0 && f.failure.length > 0);
  }
});

test('endings and difficulty tables are complete', () => {
  for (const mode of ['senator', 'jensen']) {
    for (const rank of ['S', 'A', 'B', 'C']) {
      assert.ok(ENDINGS[mode][rank].headline, `${mode}/${rank}`);
      assert.ok(ENDINGS[mode][rank].body, `${mode}/${rank}`);
    }
  }
  for (const id of ['rehearsal', 'live', 'historic']) assert.ok(DIFFICULTIES[id]);
  for (const id of ['senator', 'jensen']) assert.ok(MODES[id]);
});

test('playable senators have portraits, prompts and passives', () => {
  assert.equal(PLAYABLE_SENATORS.length, 8);
  for (const id of PLAYABLE_SENATORS) {
    const c = CHARACTERS[id];
    assert.ok(c, id);
    assert.equal(c.playable, true);
    assert.ok(c.persona.length > 200, `${id} persona`);
    assert.ok(c.stance.length > 20, `${id} stance`);
    assert.ok(PASSIVES[id], `${id} passive`);
    assert.ok(c.portrait, `${id} portrait`);
  }
});

test('all named characters have complete dossiers', () => {
  for (const [id, c] of Object.entries(CHARACTERS)) {
    assert.ok(c.name && c.en && c.role, id);
    assert.ok(c.analysis.length > 40, `${id} analysis`);
    assert.ok(c.stance.length > 10, `${id} stance`);
    assert.ok(c.quote, `${id} quote`);
    assert.ok(c.portrait, `${id} portrait`);
  }
});
