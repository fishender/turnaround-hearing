/**
 * Pure command parser for the danmaku-driven demo.
 * Kept browser-safe so live.html and story.js can share it.
 *
 * Accepted forms (case-insensitive, whitespace tolerant):
 *   1 / 2 / 3          counsel card 1–3
 *   律师1 / 律师2 / 律师3
 *   4 / 5 / 6          inner voice 1–3 (insult / joke / contempt)
 *   心里话1 / 心里话2 / 心里话3
 *   发言 / 默认 / 0      default "on the record" counsel card
 *   N / 下一幕 / 下      next scene (only after a branch)
 *   ? / 帮助 / help      show command help
 */
export const LIVE_HELP = [
  { keys: '1 / 2 / 3', zh: '律师建议 1–3', en: 'Counsel card 1–3' },
  { keys: '4 / 5 / 6', zh: '心里话 1–3', en: 'Inner voice 1–3' },
  { keys: '发言 / 0', zh: '按公开记录回答', en: 'Default record answer' },
  { keys: 'N / 下一幕', zh: '下一幕', en: 'Next scene' },
  { keys: '? / 帮助', zh: '查看指令', en: 'Show commands' },
  { keys: 'R / 重开', zh: '重开本场听证', en: 'Restart this hearing' }
];

export function parseLiveCommand(text) {
  let s = String(text || '').normalize('NFKC').trim();
  s = s.replace(/^[@＠]/, '').replace(/[!！。,.，、~～]+$/u, '').trim().toLowerCase();
  const compact = s.replace(/\s+/g, '');
  if (!compact) return null;
  if (/^(帮助|help|\?|？|菜单|指令)$/.test(compact)) return { type: 'help' };
  if (/^(n|next|下|下一幕|下一|继续|skip)$/.test(compact)) return { type: 'next' };
  if (/^(r|restart|重开|再来|重新开始|重来)$/.test(compact)) return { type: 'restart' };
  if (/^(发言|默认|默认回答|按记录|按公开记录|0|s|send)$/.test(compact)) return { type: 'default' };
  let m = compact.match(/^(?:律师|律师建议|lawyer|l)([1-3])$/);
  if (m) return { type: 'lawyer', index: Number(m[1]) - 1 };
  m = compact.match(/^([1-3])$/);
  if (m) return { type: 'lawyer', index: Number(m[1]) - 1 };
  m = compact.match(/^(?:心里话|内心|inner|i)([1-3])$/);
  if (m) return { type: 'inner', index: Number(m[1]) - 1 };
  m = compact.match(/^([4-6])$/);
  if (m) return { type: 'inner', index: Number(m[1]) - 4 };
  return null;
}

export function liveCommandLabel(cmd, lang = 'zh') {
  if (!cmd) return '';
  const en = lang === 'en';
  if (cmd.type === 'lawyer') return en ? `Counsel ${cmd.index + 1}` : `律师建议 ${cmd.index + 1}`;
  if (cmd.type === 'inner') return en ? `Inner voice ${cmd.index + 1}` : `心里话 ${cmd.index + 1}`;
  if (cmd.type === 'default') return en ? 'Default record answer' : '按记录回答';
  if (cmd.type === 'next') return en ? 'Next scene' : '下一幕';
  if (cmd.type === 'help') return en ? 'Show commands' : '查看指令';
  if (cmd.type === 'restart') return en ? 'Restart hearing' : '重开本场听证';
  return cmd.type;
}
