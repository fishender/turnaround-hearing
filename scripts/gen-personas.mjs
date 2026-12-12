import fs from 'node:fs';
import { CHARACTERS, PASSIVES, SOURCES } from '../public/js/data.js';
import { JUSTICES, STORY } from '../public/js/story-data.js';

const order = Object.values(CHARACTERS).sort((a, b) => a.order - b.order);
const partyName = { R: '共和党', D: '民主党', W: '证人', H: '众议院', X: '行政' };
let out = `# 人物档案 / CAST DOSSIER\n\n`;
out += `> 16 位听证人物（1 位证人 + 15 位美国参议员）+ 5 位大法官顾问（游戏化虚构顾问身份）。以下“人物分析”“公开立场”“人格提示词”均用于游戏中的角色扮演与 AI 生成，不是对本人真实立场的完整陈述。\n>\n> 本作是政治讽刺同人游戏。姓名、党派、州、委员会角色与听证会公开事实为真；台词与夸张桥段为虚构演绎。\n\n`;
out += `## 目录\n\n`;
for (const c of order) out += `- [${c.name}（${c.en}）](#${c.id})\n`;
for (const j of Object.values(JUSTICES)) out += `- [${j.name}（${j.cn}）](#${j.id})\n`;
out += `\n---\n\n`;

for (const c of order) {
  out += `<a id="${c.id}"></a>\n## ${c.name} / ${c.en}\n\n`;
  out += `**身份**：${c.role}  \n`;
  out += `**党派 / 州**：${partyName[c.party] || c.party} · ${c.state}  \n`;
  out += `**委员会角色**：${c.committeeRole}  \n`;
  out += `**关键词**：${c.tags.join(' · ')}  \n`;
  if (PASSIVES[c.id]) out += `**玩家被动**：${PASSIVES[c.id].name} — ${PASSIVES[c.id].desc}  \n`;
  out += `\n> ${c.quote}\n\n`;
  out += `### 人物分析\n\n${c.analysis}\n\n`;
  out += `### 公开立场（立场提示词）\n\n${c.stance}\n\n`;
  out += `### 完整人格提示词\n\n${c.persona}\n\n`;
  out += `---\n\n`;
}

out += `## 大法官顾问席 / ADVISORY BENCH（游戏化）\n\n`;
out += `> ${STORY.benchDisclaimer}\n\n`;
for (const j of Object.values(JUSTICES)) {
  out += `<a id="${j.id}"></a>\n### ${j.name} / ${j.cn}\n\n`;
  out += `**身份**：${j.role}  \n`;
  out += `**司法标签**：${j.short}  \n`;
  out += `> ${j.quote}\n\n`;
  out += `**人格提示词**\n\n${j.persona}\n\n`;
  out += `**建议偏好 / 立场提示词**\n\n${j.stance}\n\n`;
  out += `---\n\n`;
}

out += `## 为什么是这些人？\n\n`;
out += `2026 年 12 月 3 日的参议院银行委员会听证会，实际出现的议员包括主席 Tim Scott、首席民主党成员 Elizabeth Warren，以及 Mike Rounds、John Kennedy、Katie Britt、Pete Ricketts、Jim Banks、Kevin Cramer、Catherine Cortez Masto、Chris Van Hollen、Jack Reed、Ruben Gallego、Lisa Blunt Rochester、Raphael Warnock 等。游戏从中选取了 8 位可玩质询者，覆盖了委员会里的主要质询风格：\n\n`;
out += `- **Warren**：检察官式、文件驱动、反腐叙事。\n`;
out += `- **Kennedy**：乡村律师式设套、幽默、可信度攻击。\n`;
out += `- **Banks**：对华鹰派、军人口吻、国家安全道德判断。\n`;
out += `- **Ricketts**：商人/董事会治理视角、尽调式提问。\n`;
out += `- **Cortez Masto**：前州检察长、确认式提问、安全许可。\n`;
out += `- **Gallego**：老兵直球、yes/no、去修辞化。\n`;
out += `- **Britt**：特朗普盟友、家庭叙事、领导力审判。\n`;
out += `- **Rounds**：前州长、时间线、技术/网络安全。\n\n`;
out += `其余议员（Scott、Warnock、Van Hollen、Reed、Blunt Rochester、Alsobrooks、Cramer）作为 AI 列席角色出现，各有独立的性格、立场与质询风格。\n\n`;
out += `## 日期与叙事框架\n\n`;
out += `真实的公开听证会发生在 2026 年 12 月 3 日；近 12 小时闭门记录于 12 月 4 日公布。本作把 12 月 4 日作为“第二日 / 记录之日”的叙事起点，默认按公开记录推进；玩家偏离时，AI 按人物设定继续推演。\n\n`;
out += `## 资料来源\n\n`;
for (const s of SOURCES) out += `- [${s.label}](${s.url}) — ${s.note}\n`;
out += `\n> 人物分析基于公开形象、委员会角色、2026 年 12 月 3 日听证会报道及美国参议院银行委员会公开信息。若用于公开发布，请保留免责声明，并自行复核事实。\n`;
fs.writeFileSync('PERSONAS.md', out);
console.log('written PERSONAS.md', out.length);
