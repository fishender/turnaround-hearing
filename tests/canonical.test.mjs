import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CANONICAL_SCENES, CANONICAL_ENDING,
  canonicalSuggestions
} from '../public/js/canonical.js';
import {
  CANONICAL_SCENES_EN, CANONICAL_ENDING_EN
} from '../public/js/canonical.en.js';
import { BEATS, STORY_FILES, JUSTICES, applyStoryState } from '../public/js/story-data.js';
import { CHARACTERS } from '../public/js/data.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PORT = 4182;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('canonical script covers every beat with a deterministic opening and ending', () => {
  assert.equal(CANONICAL_SCENES.length, 12);
  let lastBeat = -1;
  for (const scene of CANONICAL_SCENES) {
    assert.match(scene.id, /^C\d{2}$/);
    assert.ok(scene.beatIndex >= lastBeat, `${scene.id} must not move backwards`);
    lastBeat = scene.beatIndex;
    assert.ok(BEATS[scene.beatIndex], `${scene.id} beat`);
    assert.ok(scene.question.length >= 2, `${scene.id} question blocks`);
    assert.equal(scene.question.at(-1).type, 'dialogue', `${scene.id} ends on a question`);
    assert.ok(CHARACTERS[scene.question.at(-1).speaker], `${scene.id} speaker`);
    assert.ok(scene.defaultAnswer.length > 20, `${scene.id} default answer`);
    const suggestions = canonicalSuggestions(scene);
    assert.equal(suggestions.length, 3, `${scene.id} three cards`);
    assert.equal(suggestions.filter((s) => s.canonical).length, 1, `${scene.id} one canonical card`);
    assert.equal(suggestions.filter((s) => s.historical).length, 1, `${scene.id} one historical card`);
    for (const s of suggestions) assert.ok(JUSTICES[s.justice], `${scene.id} justice ${s.justice}`);
    for (const id of scene.files) assert.ok(STORY_FILES[id], `${scene.id} file ${id}`);
  }
  assert.ok(CANONICAL_ENDING.blocks.length >= 2);
  assert.ok(CANONICAL_ENDING.ending.headline.length > 5);
});

test('English canonical mirrors the Chinese structure', () => {
  assert.equal(CANONICAL_SCENES_EN.length, CANONICAL_SCENES.length);
  for (let i = 0; i < CANONICAL_SCENES_EN.length; i++) {
    const en = CANONICAL_SCENES_EN[i];
    const zh = CANONICAL_SCENES[i];
    assert.equal(en.id, zh.id);
    assert.equal(en.beatIndex, zh.beatIndex);
    assert.equal(en.speaker, zh.speaker);
    assert.ok(/[A-Za-z]{4,}/.test(en.question.at(-1).text), `${en.id} English question`);
    assert.ok(en.defaultAnswer.length > 30, `${en.id} English answer`);
    assert.equal(canonicalSuggestions(en).length, 3);
  }
  assert.ok(CANONICAL_ENDING_EN.ending.headline.length > 10);
});

test('canonical state progresses without losing fidelity', () => {
  let state = { momentum: 0, fidelity: 100, turns: 0, flags: [], lastHistorical: false };
  state = applyStoryState(state, { state_delta: { momentum: 0, fidelity: 0 } }, { historical: true, isOpening: true });
  for (const scene of CANONICAL_SCENES) {
    state = applyStoryState(state, { state_delta: scene.stateDelta }, { historical: true, isOpening: false });
  }
  assert.equal(state.fidelity, 100);
  assert.equal(state.turns, CANONICAL_SCENES.length);
  assert.equal(state.lastHistorical, true);
});

test('server replays the 12-scene canonical path without calling the model', async () => {
  const sessionId = `canonical-test-${Date.now().toString(36)}`;
  const child = spawn(process.execPath, ['server.mjs'], {
    cwd: root,
    env: {
      ...process.env,
      PORT: String(PORT),
      DEEPSEEK_API_KEY: 'test-key',
      DISABLE_DSH_CREDENTIALS: '1',
      DEEPSEEK_BASE_URL: 'http://127.0.0.1:9',
      ACCESS_TOKEN: ''
    },
    stdio: ['ignore', 'ignore', 'ignore']
  });
  const post = async (body) => {
    const res = await fetch(`http://127.0.0.1:${PORT}/api/story/turn`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    assert.equal(res.status, 200, JSON.stringify(data));
    assert.equal(data.ok, true);
    assert.equal(data.canonical, true);
    assert.equal(data.meta.model, 'canonical-script');
    assert.equal(data.meta.latency_ms, 0);
    return data;
  };
  try {
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${PORT}/api/health`);
        if (r.ok) break;
      } catch {}
      await sleep(100);
    }
    let state = { momentum: 0, fidelity: 100, turns: 0, flags: [], lastHistorical: false };
    const opening = await post({
      canonical: true, sceneIndex: 0, opening: true, role: 'jensen',
      playerId: 'jensen', sessionId, action: '开庭', state, history: []
    });
    assert.deepEqual(opening.result.blocks, CANONICAL_SCENES[0].question);
    assert.equal(opening.result.suggestions.filter((s) => s.canonical).length, 1);
    assert.equal(opening.sceneIndex, 0);
    state = opening.state;

    const english = await post({
      canonical: true, sceneIndex: 0, opening: true, lang: 'en', role: 'jensen',
      playerId: 'jensen', sessionId: `${sessionId}-en`, action: 'open', state
    });
    assert.equal(english.lang, 'en');
    assert.deepEqual(english.result.blocks, CANONICAL_SCENES_EN[0].question);
    assert.match(english.result.blocks.at(-1).text, /The record will show/);

    for (let i = 0; i < CANONICAL_SCENES.length; i++) {
      const scene = CANONICAL_SCENES[i];
      const data = await post({
        canonical: true, sceneIndex: i, choice: 'default', role: 'jensen',
        playerId: 'jensen', sessionId, action: scene.defaultAnswer, state, history: []
      });
      const next = CANONICAL_SCENES[i + 1];
      if (next) {
        assert.deepEqual(data.result.blocks, next.question, `${scene.id} -> ${next.id}`);
        assert.equal(data.sceneIndex, i + 1);
        assert.equal(data.result.ending, null);
      } else {
        assert.deepEqual(data.result.blocks, CANONICAL_ENDING.blocks);
        assert.equal(data.result.ending.headline, CANONICAL_ENDING.ending.headline);
        assert.equal(data.sceneIndex, CANONICAL_SCENES.length);
      }
      state = data.state;
    }
    assert.equal(state.turns, CANONICAL_SCENES.length);
    assert.equal(state.fidelity, 100);
    assert.equal(state.lastHistorical, true);

    const rejoin = await post({
      canonical: true, rejoin: true, sceneIndex: 5, role: 'jensen',
      playerId: 'jensen', sessionId, state: {
        momentum: -2, fidelity: 78, turns: 3, flags: ['deviated_history'], lastHistorical: false
      }, history: []
    });
    assert.equal(rejoin.rejoined, true);
    assert.deepEqual(rejoin.result.blocks, CANONICAL_SCENES[5].question);
    assert.equal(rejoin.result.suggestions.filter((s) => s.canonical).length, 1);
    assert.ok(rejoin.state.flags.includes('rejoined_record'));
    assert.ok(rejoin.state.fidelity > 78);
  } finally {
    child.kill('SIGTERM');
    await sleep(250);
    for (const ext of ['.jsonl', '.md']) {
      await fs.rm(path.join(root, 'logs', 'sessions', `${sessionId}${ext}`), { force: true });
      await fs.rm(path.join(root, 'logs', 'sessions', `${sessionId}-en${ext}`), { force: true });
    }
  }
});
