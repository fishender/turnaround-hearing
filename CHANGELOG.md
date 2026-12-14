# Changelog

All notable changes to Turnaround Hearing are recorded here.

The project follows [Semantic Versioning](https://semver.org/):
`MAJOR.MINOR.PATCH`.

- **MAJOR** — incompatible gameplay/API or a full rewrite.
- **MINOR** — new gameplay, UI, narrative or bilingual features.
- **PATCH** — bug fixes, copy fixes, documentation and build changes.

Every push to `main` must bump the version and add an entry below. See
[`docs/RELEASING.md`](docs/RELEASING.md) for the exact release checklist.

## [2.6.0] - 2026-12-14

### Added

- Bilibili live danmaku mode: `lib/bili-danmaku.mjs` reads public room
  danmaku over the WebSocket protocol with WBI signing and reconnect;
  `server.mjs` exposes SSE plus start/stop/status/simulate endpoints.
- `live.html` OBS layout (game iframe + command sidebar + ticker) and
  `live-commands.js` strict command parser: `1–3` counsel, `4–6` inner voices,
  `发言/0` default record, `N` next scene, `R` restart, `?` help.
- Live mode applies demo branches only, with 800ms global and 2.5s per-viewer
  throttles, ignores non-command chat, auto-restarts after the ending, and
  supports `loop=0`.
- `docs/LIVE.md` with Bilibili account/real-name requirements, OBS setup,
  command table, moderation notes and local simulation instructions.
- Live tests cover command parsing, WBI signing and packet parsing.

### Changed

- Node engine requirement is now **>=22** (the live bridge uses the global
  WebSocket and modern fetch).
- Test count is 52.

## [2.5.0] - 2026-12-13

### Added

- A public-record ledger (`public/js/record-ledger.js`) with 29 sourced
  anchors across the 12/1 transcript, the 12/3 Senate hearing, the 12/10
  written statement and post-hearing remarks.
- Every one of the 24 scenes is mapped to its anchors. A “公开记录 / Public
  record” button opens the current scene’s direct quotes, public facts,
  post-hearing statements, dates and source links, and states what remains
  dramatization.
- `docs/PUBLIC-RECORD.md` records the full coverage matrix, source rules and
  what is deliberately not included.
- The 12/10 ending now uses Himes’s sourced “counterintelligence catastrophe”
  quote, and the ending body names the public Crawford/Fallon/Himes remarks.
- Test count is 50; the ledger is covered scene-by-scene and every anchor is
  checked for a date, source URL, bilingual text and note.

## [2.4.1] - 2026-12-12

### Added

- The 12/10 chapter now includes Huang’s verified written opening-statement
  line: “NVIDIA is no longer merely a successful American tech company; it has
  become critical infrastructure for the entire world and a pillar of U.S.
  national security.”
- A “书面声明 / Written statement” button opens a full quote card with the
  source line, and the same excerpt appears in the H01 scene narration.
- The quote is documented in `FACT_AUDIT.md` and `docs/HEARINGS.md`, citing
  Rep. French Hill’s December 12 release and SBS News’ December 11 report.
- Test count is 48.

## [2.4.0] - 2026-12-12

### Changed

- The demo’s bottom “发言” button is now active. It uses the first
  “默认 · 按记录 / 默认 · 按公开记录” lawyer card, so a player can advance
  without clicking the left panel; once a branch is shown, the same button
  becomes “下一幕”.
- The default card is visually labelled as the record/public-record line, and
  12/10’s default is explicitly “按公开记录” — the closed session still has no
  public transcript.
- Added scene-specific lawyer alternatives for all 12 scenes of the closed
  12/10 reconstruction, replacing the repeated generic procedural lines.
- Replaced one meta 12/4 lawyer line (“I will answer with self-deprecation”)
  with an actual spoken answer, and normalized doubled spaces after full stops.
- Reworked the 12/10 inner-voice pool around the SCIF setting rather than
  reusing GPU-market jokes.
- Demo tests now drive the send button through both the default answer and
  the next-scene state.

## [2.3.2] - 2026-12-12

### Fixed

- Corrected the live Pages smoke test: the demo title has one portrait
  (`jensen.jpg`), not two, so the check now waits for one fully decoded photo
  and then takes the screenshot. This was a test assumption, not a page bug.

## [2.3.1] - 2026-12-12

### Fixed

- The no-key title screen now carries a visible “带 Key 更好玩：自己写，AI 回你”
  button, so the key upsell appears before the first hearing scene and the
  live Pages smoke test can see it.
- The demo title button opens the same “what a key unlocks” modal as the
  in-hearing banner.

## [2.3.0] - 2026-12-12

### Changed

- The no-key demo no longer uses a separate layout. It runs the **same full
  game shell** (`index.html?demo=1`) with the same stage, senator row, file
  shelf, history rail and bottom form; only the input is grey and disabled.
- Lawyer advice and pre-written inner-voice branches now render in the normal
  left advice panel, with 3 lawyer cards and 3 inner-voice cards per scene.
- Added a persistent red “带 Key 更好玩” banner, a full-layout demo ending CTA,
  and a “what a key unlocks” modal.
- Added `public/version.json` so the static demo shows the release version
  locally and on GitHub Pages, and the “classic testimony” link cannot escape
  into a key-gated screen from demo mode.

### Removed

- The old standalone demo page layout and its duplicated `public/js/demo.js`
  / `public/css/demo.css`.

### Tests

- 47 Node tests, including every demo scene offering three lawyer and three
  inner-voice choices in both languages, and a version-consistency check for
  `public/version.json`.

## [2.2.0] - 2026-12-12

### Added

- Static demo branches: every scene now offers **3 lawyer suggestions and 3
  pre-written inner-voice lines** (profanity / mockery / contempt).
- Inner-voice choices trigger senator reactions, accumulate demo warnings, and
  show a “with a key you could write the next line yourself” teaser.
- The demo input is a grey, disabled box; the top banner explicitly says
  “带 Key 更好玩” and explains the free-input / AI / 24-round difference.
- Regression coverage for the six-choice layout and the inner-voice branch.

### Changed

- The static demo now fits both lawyer and inner-voice rows in the first
  viewport; the branch view is compact enough to keep the key teaser visible.
- Test count remains 46.

## [2.1.3] - 2026-12-12

### Changed

- Right-side dialogue history is now wider (252px) with a 12.5px body,
  8.5px speaker names, four-line messages and a 9px “full record” link.
- Press-camera graphics moved below the portrait row and lowered behind the
  history, speech bubble, advice panel and file shelf. They no longer cover
  the transcript.

### Tests

- Browser check asserts the history body is at least 12px and the press-camera
  z-index is below the history z-index.

## [2.1.2] - 2026-12-12

### Fixed

- The README’s static-demo screenshot now comes from the live GitHub Pages
  build, including the real portraits and v2.1.x version label.
- The live Pages regression also verifies that the portraits actually load.

## [2.1.1] - 2026-12-12

### Fixed

- Static demo portraits now load eagerly instead of starting as SVG
  placeholders on slower GitHub Pages connections.

### Changed

- The persistent demo banner now says “带 Key 更好玩” explicitly, with the
  free-input, insult, warning and 24-round benefits next to it.

## [2.1.0] - 2026-12-12

### Added

- **No-key static demo** at `public/demo.html`, deployable to GitHub Pages:
  two hearing choices, 12 scenes each, bilingual, no model calls.
- A persistent **no-key / full-version banner**, a disabled demo input, a
  comparison table and a “what a key unlocks” modal visible throughout play.
- GitHub Pages root index redirect and `.nojekyll`.
- Static demo regression checks for both hearing choices and the key CTA.

### Changed

- The demo explicitly keeps 12/10 fixed even in the full version, because the
  real closed session has no public transcript.
- Test count: 46.

## [2.0.0] - 2026-12-12

### Added

- **Two selectable hearings** on the title screen: the December 4 public
  continuation (replay + free DeepSeek branch) and the December 10 HPSCI
  closed-door session.
- **December 10 episode**: 12 bilingual scenes, fixed public-record
  reconstruction, SCIF styling, closed-session clock, one public-record card
  per scene, and a dedicated ending.
- House Intelligence profiles for **Rick Crawford** and **Jim Himes**, with
  public-domain portraits and credits.
- `docs/HEARINGS.md` with the hearing timeline, the closed-session caveat and
  the pending December 17 Lutnick session.
- Hearing registry (`public/js/hearings.js`) and hearing-aware server
  canonical replay. Unknown IDs fall back to 12/04.
- Chinese and English browser checks for the hearing selector and the closed
  episode.

### Changed

- The title screen now presents **two hearing cards** instead of a single role
  launcher.
- The 12/10 episode deliberately disables free input: classified hearing has
  no public transcript, so the game does not pretend to know the secret
  exchanges.
- The 12/10 ending uses the HPSCI date and case label instead of the Senate
  Banking header.
- Test count: 44.

## [1.1.0] - 2026-12-12

### Added

- Unified application version metadata. `package.json` is the source of truth;
  `/api/health`, the story API metadata, the title footer and Settings now show
  the same version.
- `CHANGELOG.md` and `docs/RELEASING.md`, with a release checklist and SemVer
  policy.
- Deterministic counsel damage-control after an outburst: a visible
  “顾问席反应 / COUNSEL REACTS” strip, plus three mandatory withdrawal,
  apology, record or chair-ruling cards.
- Browser regressions for Chinese and English outburst counsel.

### Fixed

- Counsel suggestions no longer jump back to the next substantive question
  after the player insults or threatens a senator. The server now overrides
  model suggestions with damage-control cards and never marks them as
  historical or “on the record”.
- The counsel panel now explains that the player must deal with the outburst
  first before answering again.

### Changed

- Public repository licensing is split: MIT for code, CC BY-NC-SA 4.0 for
  original narrative/prompts/docs, third-party photos and quotes excluded.
- Screenshots used by the README moved into `docs/screens/`.

## [1.0.0] - 2026-12-11

### Added

- Initial public release: 12-scene record replay, free narrative branch,
  five-warning escalation, 24-round extended hearing, bilingual Chinese/English
  UI, DeepSeek semantic judge, counsel bench, file props, audit logs, portrait
  credits and 36 node:test checks.
