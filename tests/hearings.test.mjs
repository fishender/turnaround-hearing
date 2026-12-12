import test from 'node:test';
import assert from 'node:assert/strict';
import { HEARINGS, DEFAULT_HEARING, getHearing } from '../public/js/hearings.js';
import { STORY_FILES } from '../public/js/story-data.js';

test('both hearings have 12 scenes and 6 beats', () => {
  for (const id of ['1204', '1210']) {
    const h = getHearing(id, 'zh');
    assert.equal(h.scenes.length, 12, `${id} zh scenes`);
    assert.equal(h.beats.length, 6, `${id} beats`);
    assert.equal(getHearing(id, 'en').scenes.length, 12, `${id} en scenes`);
  }
  assert.equal(DEFAULT_HEARING, '1204');
  assert.equal(HEARINGS['1204'].locked, false);
  assert.equal(HEARINGS['1210'].locked, true);
  assert.equal(HEARINGS['1210'].free, false);
});

test('12/10 closed hearing is a locked, public-record reconstruction with one card per scene', () => {
  const h = getHearing('1210', 'zh');
  assert.equal(h.locked, true);
  assert.equal(h.free, false);
  assert.equal(h.scenes.length, 12);
  for (const s of h.scenes) {
    assert.ok(s.defaultJustice, s.id);
    assert.ok(s.defaultLabel && s.defaultAnswer, s.id);
    assert.deepEqual(s.alternatives, [], `${s.id} must not offer free alternatives`);
    for (const file of s.files) assert.ok(STORY_FILES[file], `${s.id} file ${file}`);
  }
  const en = getHearing('1210', 'en');
  for (const s of en.scenes) {
    assert.doesNotMatch(JSON.stringify(s), /[\u4e00-\u9fff]/, `${s.id} English leakage`);
  }
  assert.ok(en.ending.ending.body.includes('counterintelligence catastrophe'));
  assert.match(h.ending.ending.headline, /没有公开 transcript/);
});

test('unknown hearing ids fall back to 12/04 instead of crashing', () => {
  const h = getHearing('does-not-exist', 'zh');
  assert.equal(h.id, '1204');
  assert.equal(h.scenes.length, 12);
});
