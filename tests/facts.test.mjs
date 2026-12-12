import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_FACTS, HISTORICAL_TIMELINE, STORY } from '../public/js/story-data.js';
import { CANONICAL_SCENES } from '../public/js/canonical.js';
import { CANONICAL_SCENES_EN } from '../public/js/canonical.en.js';

test('fact sheet uses the verified House-transcript counts, not the old 260 claim', () => {
  assert.match(CASE_FACTS, /138 次/);
  assert.match(CASE_FACTS, /122 次/);
  assert.match(CASE_FACTS, /近 12 小时/);
  assert.doesNotMatch(CASE_FACTS, /260 次|260 times|11 小时/);
  assert.doesNotMatch(CASE_FACTS, /260/);
});

test('device evidence is the Shanghai sleep testimony, not the unverified “sometimes left” claim', () => {
  const text = `${CASE_FACTS}\n${HISTORICAL_TIMELINE}\n${CANONICAL_SCENES[0].question.map((b) => b.text).join('\n')}`;
  assert.match(text, /I do not believe so/);
  assert.match(text, /上海/);
  assert.match(text, /睡着/);
  assert.doesNotMatch(text, /从未在无人监督下接触/);
});

test('the game labels the December 4 continuation as alternate history', () => {
  assert.match(STORY.historicalBase, /架空/);
  assert.match(CASE_FACTS, /没有一场黄仁勋的参议院续会|没有.*续会/);
  assert.match(CANONICAL_SCENES[0].question.map((b) => b.text).join(' '), /12月3日/);
  assert.match(CANONICAL_SCENES_EN[0].question.map((b) => b.text).join(' '), /December 3/);
  assert.match(CANONICAL_SCENES_EN[0].question.map((b) => b.text).join(' '), /138 times/);
});
