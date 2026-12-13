import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getHearing } from '../public/js/hearings.js';
import { lawyerOptions, innerOptions, makeLawyerBranch, makeInnerBranch } from '../public/js/demo-branches.js';
import { RECORDS, SCENE_RECORDS, recordsFor } from '../public/js/record-ledger.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test('static demo is the full layout with a visible no-key / full-version affordance', async () => {
  const redirect = await readFile(path.join(root, 'public/demo.html'), 'utf8');
  const page = await readFile(path.join(root, 'public/index.html'), 'utf8');
  const story = await readFile(path.join(root, 'public/js/story.js'), 'utf8');
  const branches = await readFile(path.join(root, 'public/js/demo-branches.js'), 'utf8');
  assert.match(redirect, /index\.html\?demo=1/);
  assert.match(page, /id="demo-banner"/);
  assert.match(page, /id="demo-key-open"/);
  assert.match(story, /startDemoHearing/);
  assert.match(story, /data-demo-choice/);
  assert.match(story, /demoInputPlaceholder/);
  assert.match(story, /renderDemoAdvice/);
  assert.match(branches, /export function innerOptions/);
  assert.match(branches, /makeInnerBranch/);
  await access(path.join(root, 'public/js/demo-branches.js'));
});

test('GitHub Pages root and Jekyll opt-out point at the full demo layout', async () => {
  const index = await readFile(path.join(root, 'index.html'), 'utf8');
  assert.match(index, /public\/index\.html\?demo=1/);
  await access(path.join(root, '.nojekyll'));
});

test('every demo scene has three lawyer and three inner-voice choices in both languages', () => {
  for (const hearingId of ['1204', '1210']) {
    const seenClosedLawyers = new Set();
    for (const lang of ['zh', 'en']) {
      const hearing = getHearing(hearingId, lang);
      assert.equal(hearing.scenes.length, 12, `${hearingId}/${lang} scene count`);
      hearing.scenes.forEach((scene, i) => {
        const lawyers = lawyerOptions(scene, lang);
        const inner = innerOptions(scene, hearingId, i, lang);
        assert.equal(lawyers.length, 3, `${hearingId}/${lang} scene ${i} lawyer choices`);
        assert.equal(inner.length, 3, `${hearingId}/${lang} scene ${i} inner choices`);
        assert.equal(new Set(lawyers.map((x) => x.text)).size, 3, `${hearingId}/${lang} scene ${i} duplicate lawyer line`);
        assert.equal(new Set(inner.map((x) => x.text)).size, 3, `${hearingId}/${lang} scene ${i} duplicate inner line`);
        assert.deepEqual(inner.map((x) => x.kind), ['insult', 'joke', 'contempt']);
        assert.equal(lawyers[0].canonical, true, `${hearingId}/${lang} scene ${i} default card`);
        assert.equal(lawyers[0].text, scene.defaultAnswer, `${hearingId}/${lang} scene ${i} default text`);
        if (hearingId === '1210') {
          for (const choice of lawyers.slice(1)) {
            assert.ok(!seenClosedLawyers.has(choice.text), `1210/${lang} scene ${i} reuses a generic option`);
            seenClosedLawyers.add(choice.text);
          }
        }
        lawyers.forEach((choice) => assert.ok(makeLawyerBranch(choice, scene, lang, hearingId).blocks.length >= 2));
        const made = makeInnerBranch(inner[1], scene, lang, hearingId, 0);
        assert.equal(made.warnings, 0, 'joke must not add a warning');
        assert.ok(made.branch.blocks.length >= 2);
      });
    }
  }
});

test('12/10 includes the sourced opening-statement quote about critical infrastructure', () => {
  const zh = getHearing('1210', 'zh');
  assert.match(zh.meta.quote.text, /关键基础设施/);
  assert.match(zh.meta.quote.text, /国家安全的支柱/);
  assert.match(zh.meta.quote.source, /2026-12-10/);
  assert.match(zh.meta.quote.note, /没有公开 transcript/);
  assert.ok(zh.scenes[0].question.some((b) => b.text.includes('关键基础设施')), 'H01 narration carries the quote');
  const en = getHearing('1210', 'en');
  assert.match(en.meta.quote.text, /critical infrastructure/i);
  assert.match(en.meta.quote.text, /pillar of U\.S\. national security/i);
  assert.ok(en.scenes[0].question.some((b) => /critical infrastructure/i.test(b.text)), 'H01 English narration carries the quote');
});

test('every scene has public-record anchors and every anchor is traceable', () => {
  const allScenes = [];
  for (const hearingId of ['1204', '1210']) {
    for (const lang of ['zh', 'en']) {
      for (const scene of getHearing(hearingId, lang).scenes) allScenes.push([hearingId, scene.id]);
    }
  }
  for (const [hearingId, sceneId] of allScenes) {
    assert.ok(recordsFor(hearingId, sceneId).length > 0, `${hearingId}/${sceneId} has no record anchors`);
  }
  for (const record of RECORDS) {
    assert.match(record.date, /^\d{4}-\d{2}-\d{2}$/, `${record.id} date`);
    assert.match(record.url, /^https:\/\//, `${record.id} source URL`);
    assert.ok(record.source, `${record.id} source label`);
    assert.ok(record.zh && record.en, `${record.id} bilingual text`);
    assert.ok(record.noteZh && record.noteEn, `${record.id} bilingual note`);
    if (record.kind === 'quote') assert.match(record.zh + record.en, /[“”"]/, `${record.id} has no quotation marks`);
  }
  assert.ok(recordsFor('1210', 'H01').some((r) => r.id === 'R-1210-INFRA'));
  assert.equal(Object.keys(SCENE_RECORDS).length, 24);
});

test('public-record ledger is documented and the ending uses a sourced post-hearing quote', async () => {
  const doc = await readFile(path.join(root, 'docs/PUBLIC-RECORD.md'), 'utf8');
  for (const record of RECORDS) assert.ok(doc.includes(record.id), `ledger doc missing ${record.id}`);
  for (const scene of Object.keys(SCENE_RECORDS)) assert.ok(doc.includes(scene), `ledger doc missing ${scene}`);
  const zh = getHearing('1210', 'zh');
  assert.match(zh.ending.ending.quote.text, /反情报灾难/);
  const en = getHearing('1210', 'en');
  assert.match(en.ending.ending.quote.text, /counterintelligence catastrophe/i);
});
