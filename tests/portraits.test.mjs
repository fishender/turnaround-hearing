import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHARACTERS } from '../public/js/data.js';
import { JUSTICES } from '../public/js/story-data.js';
import { PORTRAIT_PHOTOS } from '../public/js/portraits-photos.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test('every named character has a local portrait photo and credit', () => {
  const expected = [...Object.keys(CHARACTERS), ...Object.keys(JUSTICES)].sort();
  const mapped = Object.keys(PORTRAIT_PHOTOS).sort();
  assert.deepEqual(mapped, expected);
  for (const [id, photo] of Object.entries(PORTRAIT_PHOTOS)) {
    assert.ok(photo.src.startsWith('assets/portraits/'), `${id} local src`);
    assert.ok(photo.credit && photo.license && photo.source, `${id} credit/license/source`);
    const file = path.join(root, 'public', photo.src);
    assert.ok(fs.existsSync(file), `${id} missing ${file}`);
    assert.ok(fs.statSync(file).size > 1000, `${id} portrait too small`);
  }
  for (const j of Object.values(JUSTICES)) assert.equal(j.noPhoto, false, 'real counsel has a local portrait');
});

test('shocked and angry sketches use distinct per-character reactions', async () => {
  const { renderPortrait } = await import('../public/js/portraits.js');
  const { PANEL_SENATORS } = await import('../public/js/data.js');
  const ids = ['jensen', ...PANEL_SENATORS];
  const reactionOf = (html) => html.match(/data-reaction="([^"]+)"/)?.[1];
  const shock = ids.map((id) => renderPortrait(CHARACTERS[id], { expression: 'shocked' }));
  const angry = ids.map((id) => renderPortrait(CHARACTERS[id], { expression: 'angry' }));
  for (const html of [...shock, ...angry]) assert.match(html, /portrait-sketch/, 'strong emotion must be a court sketch');
  const shockStyles = new Set(shock.map(reactionOf));
  const angryStyles = new Set(angry.map(reactionOf));
  assert.ok(shockStyles.size >= 5, `expected varied shock reactions, got ${[...shockStyles]}`);
  assert.ok(angryStyles.size >= 4, `expected varied angry reactions, got ${[...angryStyles]}`);
  assert.equal(reactionOf(shock[ids.indexOf('scott')]), 'gasp');
  assert.equal(reactionOf(shock[ids.indexOf('warren')]), 'wince');
  assert.equal(reactionOf(shock[ids.indexOf('jensen')]), 'freeze');
  assert.equal(reactionOf(shock[ids.indexOf('banks')]), 'wide');
  assert.match(shock[ids.indexOf('banks')], /Q 237 277/, 'Banks gets the wide jaw-drop');
  assert.match(shock[ids.indexOf('warren')], /#9ed8ff/, 'Warren gets a tear');
});
