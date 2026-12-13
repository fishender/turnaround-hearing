/**
 * Hearing registry.
 *
 * 1204 is the public Senate continuation: canonical replay plus a free DeepSeek
 * branch. 1210 is the HPSCI closed-door session: a fixed, public-record
 * reconstruction, because there is no public transcript of the classified
 * hearing. Keeping the closed episode fixed is deliberate: the game must not
 * pretend to know what was said inside the SCIF.
 */
import { BEATS } from './story-data.js';
import {
  CANONICAL_META, CANONICAL_SCENES, CANONICAL_ENDING, CONTEMPT_ENDING
} from './canonical.js';
import {
  CANONICAL_META_EN, CANONICAL_SCENES_EN, CANONICAL_ENDING_EN, CONTEMPT_ENDING_EN
} from './canonical.en.js';
import {
  META_1210, BEATS_1210, SCENES_1210, ENDING_1210
} from './hearing-1210.js';

export const DEFAULT_HEARING = '1204';

const SENATOR_ROW_1204 = ['scott', 'warren', 'kennedy', 'banks', 'cortez', 'rounds', 'ricketts', 'britt'];

function meta1210(lang) {
  const en = lang === 'en';
  return {
    ...META_1210,
    title: en ? META_1210.titleEn : META_1210.title,
    subtitle: en ? META_1210.subtitleEn : META_1210.subtitle,
    note: en ? META_1210.noteEn : META_1210.note,
    sceneLabel: en ? META_1210.sceneLabelEn : META_1210.sceneLabel,
    modeLabel: en ? META_1210.modeLabelEn : META_1210.modeLabel,
    sourceNote: en ? META_1210.sourceNoteEn : META_1210.sourceNote,
    quote: en ? META_1210.quoteEn : META_1210.quoteZh,
    dateLabel: en ? META_1210.dateLabelEn : META_1210.dateLabel
  };
}

function scenes1210(lang) {
  return SCENES_1210.map((s) => ({
    id: s.id,
    beatIndex: s.beatIndex,
    speaker: s.speaker,
    question: s.question[lang] || s.question.zh,
    defaultJustice: s.default.justice,
    defaultLabel: lang === 'en' ? s.default.labelEn : s.default.labelZh,
    defaultAnswer: lang === 'en' ? s.default.answerEn : s.default.answerZh,
    alternatives: [],
    files: s.files,
    stateDelta: s.stateDelta
  }));
}

export const HEARINGS = {
  '1204': {
    id: '1204',
    titleZh: '12月4日 · 公开续会',
    titleEn: 'December 4 · Public Continuation',
    tagZh: '公开 · 记录重演 + 自由发挥',
    tagEn: 'PUBLIC · REPLAY + FREE PLAY',
    descZh: '参议院银行委员会。12 幕固定记录 + DeepSeek 自由分支。',
    descEn: 'Senate Banking Committee. 12-scene replay plus a free DeepSeek branch.',
    locked: false,
    free: true,
    dateLabel: '2026.12.04 / DAY TWO',
    liveLabel: 'LIVE',
    senatorRow: SENATOR_ROW_1204,
    beats: BEATS,
    metaZh: CANONICAL_META,
    metaEn: CANONICAL_META_EN,
    scenesZh: CANONICAL_SCENES,
    scenesEn: CANONICAL_SCENES_EN,
    endingZh: CANONICAL_ENDING,
    endingEn: CANONICAL_ENDING_EN,
    contemptZh: CONTEMPT_ENDING,
    contemptEn: CONTEMPT_ENDING_EN,
    clock: null
  },
  '1210': {
    id: '1210',
    titleZh: '12月10日 · 闭门听证',
    titleEn: 'December 10 · The Closed Door',
    tagZh: '闭门 · 固定公开记录重构',
    tagEn: 'CLOSED · FIXED PUBLIC-RECORD RECONSTRUCTION',
    descZh: '众议院情报委员会 SCIF。无公开 transcript；12 幕按公开声明与会后发言重构，不开放即兴。',
    descEn: 'House Intelligence Committee, SCIF. No public transcript; 12 scenes reconstructed from public statements. No free play.',
    locked: true,
    free: false,
    dateLabel: '2026.12.10 / CLOSED',
    liveLabel: 'SCIF',
    senatorRow: META_1210.senatorRow,
    beats: BEATS_1210,
    metaZh: meta1210('zh'),
    metaEn: meta1210('en'),
    scenesZh: scenes1210('zh'),
    scenesEn: scenes1210('en'),
    endingZh: ENDING_1210.zh,
    endingEn: ENDING_1210.en,
    contemptZh: ENDING_1210.zh,
    contemptEn: ENDING_1210.en,
    clock: META_1210.clock
  }
};

export function getHearing(id = DEFAULT_HEARING, lang = 'zh') {
  const key = HEARINGS[id] ? id : DEFAULT_HEARING;
  const h = HEARINGS[key];
  const en = lang === 'en';
  return {
    ...h,
    meta: en ? h.metaEn : h.metaZh,
    scenes: en ? h.scenesEn : h.scenesZh,
    ending: en ? h.endingEn : h.endingZh,
    contempt: en ? h.contemptEn : h.contemptZh
  };
}
