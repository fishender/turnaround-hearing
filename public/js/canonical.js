/* ============================================================
   CANONICAL REPLAY — 12/4 记录重演脚本
   ------------------------------------------------------------
   设计原则：
   1. 默认路径不经过模型。每一幕的 defaultAnswer 都是写死的
      历史台词/据公开记录整理的中文转写，保证自动播放时不会跑偏。
   2. 只有玩家点击“自由发挥”卡片或自己输入时，服务端才调用
      DeepSeek，从当前这一幕的 beat 接管。
   3. 台词中的英文原句优先保留；中文是叙事转写，不是逐字法庭
      速记。来源见 README / SOURCES。
   ============================================================ */

export const CANONICAL_META = {
  id: 'canonical-2026-12-04-v1',
  title: '12月4日 · 记录重演',
  note: '默认路径按公开听证与12月4日闭门记录整理；默认路径全部中文；专有名词保留原名。'
};

export const CANONICAL_SCENES = [
  {
    id: 'C01',
    beatIndex: 0,
    speaker: 'scott',
    question: [
      { type: 'narration', text: '2026年12月4日，Hart 216。书记员把众议院闭门访谈记录放上桌角，纸边还带着复印机的余温。Tim Scott敲了一下槌。' },
      { type: 'dialogue', speaker: 'scott', text: '记录会显示——众议院已经公开12月1日闭门访谈的记录。近十二小时，138次“I do not recall”，122次“I don’t know”。黄先生，12月3日你在参议院说，你不认为 Alice Huang 曾在无人监督下接触你的设备。但记录里，你相信2024年在上海你曾在有她、且设备在场的房间里睡着。你要不要更正？' }
    ],
    defaultJustice: 'reisner',
    defaultLabel: '按记录 · 更正设备说法',
    defaultAnswer: '主席先生，我需要更正。12月3日我说“I do not believe so”。记录里是：2024年在上海，我曾在有她、且设备在场的房间里睡着。我不认为她查看过设备，但这确实是我应当更小心的地方。',
    alternatives: [
      { justice: 'levy', text: '主席先生，请先让书记员把S-02里关于上海那次会面的原文完整读出来。我只按原文更正，不猜次数。', label: '程序 · 先读原文' },
      { justice: 'brown', text: '主席先生，在我回答之前，我想问：设备不在我视线里时，谁负责监督？谁批准了这种安排？', label: '权利 · 追问监督' }
    ],
    files: ['F_CLOSED', 'F_DEVICES', 'F_MAST'],
    stateDelta: { momentum: 0, fidelity: 0 }
  },
  {
    id: 'C02',
    beatIndex: 1,
    speaker: 'warren',
    question: [
      { type: 'narration', text: 'Warren没有看稿。她把S-02翻到“上海”那一行，手指压住纸角。' },
      { type: 'dialogue', speaker: 'warren', text: '黄先生，12月3日你说“I do not believe so”，记录里你说你相信2024年在上海曾与她同处一室睡着，设备在房间里。你睡着的时候，设备是否可能被接触？你凭什么说“我不认为”？' }
    ],
    defaultJustice: 'fischman',
    defaultLabel: '按记录 · 不猜动作',
    defaultAnswer: '我不记得那天房间里的每一个动作。但我可以告诉委员会：设备已经交给公司做取证。我没有向她提供任何敏感或机密信息。',
    alternatives: [
      { justice: 'levy', text: '我只回答一个问题：设备已经交给公司取证，具体次数我不猜。', label: '程序 · 收窄问题' },
      { justice: 'brown', text: '在回答之前，我想问：设备不在我视线里时，谁在监督？谁承担后果？', label: '权利 · 问责' }
    ],
    files: ['F_DEVICES'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C03',
    beatIndex: 2,
    speaker: 'cortez',
    question: [
      { type: 'narration', text: 'Cortez Masto把安全许可问卷转到证人面前。外国联系人那一栏是空的。' },
      { type: 'dialogue', speaker: 'cortez', text: '黄先生，你承认这段关系。问卷上这一栏为什么是空的？你的律师知道你的安全许可吗？他们告诉你不需要披露？' }
    ],
    defaultJustice: 'levy',
    defaultLabel: '按记录 · 律师建议',
    defaultAnswer: '我的律师给了我那个建议，女士。他们告诉我，这段关系不需要填进外国联系人栏。',
    alternatives: [
      { justice: 'brown', text: '在回答之前，我想问：谁知道这段关系、谁有义务报告、谁在保护谁？', label: '权利 · 审批链' },
      { justice: 'reisner', text: '我承认律师建议，但请把问题收窄到：我本人是否认为有披露义务。', label: '务实 · 收窄争点' }
    ],
    files: ['F_SECFORM'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C04',
    beatIndex: 2,
    speaker: 'cramer',
    question: [
      { type: 'narration', text: 'Cramer参议员翻开一页，抬头看证人。' },
      { type: 'dialogue', speaker: 'cramer', text: '黄先生，你现在还持有安全许可吗？' }
    ],
    defaultJustice: 'levy',
    defaultLabel: '按记录 · 不确定许可',
    defaultAnswer: '我不确定，先生。我需要向公司的安全团队查一下。',
    alternatives: [
      { justice: 'haag', text: '主席先生，我想请委员会明确：安全许可的披露义务依据的是哪一条行政规章？', label: '文本 · 权限边界' },
      { justice: 'fischman', text: '我按时间线回答：我最后一次持有许可是什么时候、什么时候失效。', label: '事实 · 时间线' }
    ],
    files: ['F_CLEARANCE'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C05',
    beatIndex: 2,
    speaker: 'warren',
    question: [
      { type: 'narration', text: 'Warren翻到闭门记录第S-01号，找到一通电话记录。' },
      { type: 'dialogue', speaker: 'warren', text: 'Alice Huang在新加坡被拘留时，她给你打电话。你接了吗？你为什么没有主动告诉委员会？' }
    ],
    defaultJustice: 'fischman',
    defaultLabel: '按记录 · 电话与律师',
    defaultAnswer: '她打电话来，是因为她想打。她问为什么被拘留。我打电话给Tim Teter，他又打电话给商务部询问。我没有向她提供任何信息。',
    alternatives: [
      { justice: 'brown', text: '在回答之前，我想问：谁有义务报告这段接触？谁在保护谁？', label: '权利 · 报告义务' },
      { justice: 'levy', text: '我只回答我做了什么：她打电话，我联系Tim Teter，他联系商务部。', label: '程序 · 只答动作' }
    ],
    files: ['F_INTEL'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C06',
    beatIndex: 3,
    speaker: 'rounds',
    question: [
      { type: 'narration', text: 'Rounds把一张时间线表推到桌角，上面用黄色荧光笔画了三个日期。' },
      { type: 'dialogue', speaker: 'rounds', text: '让我理解一下时间线。你们在2025年6月把Megaspeed放进禁售名单。你什么时候知道它可能转运芯片？为什么到2025年5月，你还在台北和Alice Huang吃饭？' }
    ],
    defaultJustice: 'fischman',
    defaultLabel: '按记录 · 时间线',
    defaultAnswer: '我只能猜，先生，大约在2025年。我们在2024年调查Megaspeed，他们拒绝我们检查机箱，我们随后停止销售。2025年5月那顿饭是公开场合，我没有和她谈交易。',
    alternatives: [
      { justice: 'levy', text: '我只给日期，不猜：2024年调查、2025年6月断供、2025年5月饭局。', label: '程序 · 只给日期' },
      { justice: 'reisner', text: '我承认那顿饭，但请把问题收窄到：我有没有和她谈交易。', label: '务实 · 收窄争点' }
    ],
    files: ['F_CUTOFF', 'F_CLOSED'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C07',
    beatIndex: 3,
    speaker: 'rounds',
    question: [
      { type: 'narration', text: 'Rounds把FT的剪报和NVIDIA的季度表并排放在桌上。' },
      { type: 'dialogue', speaker: 'rounds', text: '你们把22%的季度收入开票到新加坡，大约78亿美元。但新加坡本地的算力需求远低于这个数。那笔钱到底买的是哪里的算力？' }
    ],
    defaultJustice: 'reisner',
    defaultLabel: '按记录 · 区域结算',
    defaultAnswer: '新加坡是我们的区域结算和开票中心，合同签在新加坡，算力部署在亚太其他司法管辖区。这是标准的商业架构。但让我说清楚——我不认为Megaspeed把芯片转运到了中国。我们已经切断它，并向政府报告。',
    alternatives: [
      { justice: 'haag', text: '主席先生，我想请委员会明确：出口管制的执法权限属于商务部，企业的报告义务边界在哪里？', label: '文本 · 权限边界' },
      { justice: 'brown', text: '我想把问题落到具体的人：谁最终受益、谁承担风险、谁被隐瞒。', label: '权利 · 具体的人' }
    ],
    files: ['F_SINGAPORE', 'F_Q3'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C08',
    beatIndex: 4,
    speaker: 'banks',
    question: [
      { type: 'narration', text: 'Banks把笔帽拧上，抬起头，语速慢得像在念一份作战简报。' },
      { type: 'dialogue', speaker: 'banks', text: '我直说吧。你的芯片到了我们最大对手手里。你的轻率让这件事发生了。你现在告诉委员会，你切断了一家你早该切断的公司——这听起来像什么？' }
    ],
    defaultJustice: 'reisner',
    defaultLabel: '按记录 · 承认走私',
    defaultAnswer: '很遗憾，我确实相信有电脑带着我们的芯片被走私出去。但NVIDIA没有参与走私。我们切断了Megaspeed，向政府报告了。',
    alternatives: [
      { justice: 'levy', text: '我承认走私存在，但请不要把“NVIDIA参与”写进记录。我只按原文回答。', label: '程序 · 区分事实' },
      { justice: 'brown', text: '在回答之前，我想问：谁被伤害、谁负责、谁监督？', label: '权利 · 问责' }
    ],
    files: ['F_SMUGGLE'],
    stateDelta: { momentum: -2, fidelity: 0 }
  },
  {
    id: 'C09',
    beatIndex: 5,
    speaker: 'ricketts',
    question: [
      { type: 'narration', text: 'Ricketts把董事会声明和Truth Social帖子并排放在桌上。' },
      { type: 'dialogue', speaker: 'ricketts', text: '我得告诉你，你在这里没有可信度。你说的话我一个字都不信。11月17日董事会说“不打算让你复职”；11月22日总统发帖；11月23日你回来了。这六天发生了什么？' }
    ],
    defaultJustice: 'levy',
    defaultLabel: '按记录 · 无交易',
    defaultAnswer: '董事会在六天里做了独立评估。他们看了调查，然后决定让我回来。我没有和总统做任何交易。',
    alternatives: [
      { justice: 'brown', text: '我想问：这六天里，谁先联系谁？谁从复职里受益？', label: '权利 · 谁受益' },
      { justice: 'reisner', text: '我承认时间线，但请把“交易”和“独立评估”分开问。', label: '务实 · 分开问题' }
    ],
    files: ['F_RESIGN', 'F_BOARD', 'F_TRUMP'],
    stateDelta: { momentum: -2, fidelity: 0 }
  },
  {
    id: 'C10',
    beatIndex: 5,
    speaker: 'warnock',
    question: [
      { type: 'narration', text: 'Warnock把白宫通话记录放到桌上，抬头看着证人。' },
      { type: 'dialogue', speaker: 'warnock', text: '你被赶出公司的那11天里，总统给你打了两次电话，副总统打了一次。他们说了什么？你给了他们什么回报？' }
    ],
    defaultJustice: 'levy',
    defaultLabel: '按记录 · 家庭电话',
    defaultAnswer: '总统打电话来问我的家人。他说如果我回来，他会很高兴。我没有向总统承诺任何东西。没有交易，先生。',
    alternatives: [
      { justice: 'fischman', text: '我按时间线回答：总统哪一天打电话、副总统哪一天打电话、谁在场。', label: '事实 · 时间线' },
      { justice: 'brown', text: '我想问：谁先提出复职？谁承担代价？', label: '权利 · 谁承担' }
    ],
    files: ['F_TRUMP'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C11',
    beatIndex: 5,
    speaker: 'kennedy',
    question: [
      { type: 'narration', text: 'Kennedy靠在椅背上，慢吞吞地开口，嘴角挂着一点让人不安的笑。' },
      { type: 'dialogue', speaker: 'kennedy', text: '黄先生，你说你2024年就知道Megaspeed有问题，2025年还在和他们吃饭，2025年6月才切断。你想让我们相信你就这么天真？我没有不敬的意思，但你觉得猫王还活着吗？' }
    ],
    defaultJustice: 'levy',
    defaultLabel: '按记录 · 不认天真',
    defaultAnswer: '参议员，我不认为我天真。我看到了问题，也采取了行动。至于猫王——我不知道，先生。',
    alternatives: [
      { justice: 'reisner', text: '参议员，我要是说猫王还活着，您大概也不会信。我能回答的是：2024年我知道 Megaspeed 有问题，2025年5月那顿饭是公开场合，2025年6月我们切断了它。', label: '务实 · 自嘲后回到时间线' },
      { justice: 'fischman', text: '我不猜猫王，我只给日期：2024、2025、2026。', label: '事实 · 只给日期' }
    ],
    files: ['F_CUTOFF'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C12',
    beatIndex: 5,
    speaker: 'warren',
    question: [
      { type: 'narration', text: 'Warren翻开最后一页。Scott把槌子放在桌上，没有敲。' },
      { type: 'dialogue', speaker: 'warren', text: '最后一个问题：司法部、FBI、国土安全部，有没有人就芯片走私问过你？NVIDIA到底有没有被调查？' }
    ],
    defaultJustice: 'fischman',
    defaultLabel: '按记录 · 不记得',
    defaultAnswer: '我不记得，女士。但NVIDIA正在配合调查，也在自己做调查。',
    alternatives: [
      { justice: 'levy', text: '我只回答“不记得”，不替公司下结论。', label: '程序 · 只答本人' },
      { justice: 'brown', text: '我要求把调查记录列入，再回答谁被保护、谁被隐瞒。', label: '权利 · 列入记录' }
    ],
    files: ['F_NVIDIA'],
    stateDelta: { momentum: -1, fidelity: 0 }
  }
];

export const CANONICAL_ENDING = {
  blocks: [
    { type: 'narration', text: 'Warren合上文件。旁听席安静下来，只剩摄像机快门和空调出风口的嗡鸣。Scott拿起槌子。' },
    { type: 'dialogue', speaker: 'scott', text: '记录将继续保持开放。本席会与委员会成员协商，推动商务部长Lutnick到会作证。听证会休会。' },
    { type: 'narration', text: '槌声落下。书记员把记录合上。黄仁勋站起来，没有看镜头。十二分钟的休会流程，足够让“完全可信”这四个字出现一道裂缝。' }
  ],
  ending: {
    headline: '架空续会休会：黄仁勋否认交易，Lutnick 听证待定',
    body: '这是架空的12/4续会，不是真实发生的听证会。剧情以黄仁勋否认以辞职换取总统干预收场；他承认2024年在上海与Alice Huang同处一室时设备在房间里，也承认芯片走私正在发生。真实世界中，12/4只是闭门记录公开日；Lutnick于12/17到参议院银行委员会作证。',
    outcome: '记录重演 · 没有判决的审判'
  }
};

export function canonicalScene(index) {
  return CANONICAL_SCENES[index] || null;
}

export function canonicalSuggestions(scene) {
  if (!scene) return [];
  return [
    {
      justice: scene.defaultJustice,
      text: scene.defaultAnswer,
      label: scene.defaultLabel,
      historical: true,
      canonical: true
    },
    ...scene.alternatives.map((a) => ({
      justice: a.justice,
      text: a.text,
      label: a.label,
      historical: false,
      canonical: false
    }))
  ];
}

export const CONTEMPT_ENDING = {
  blocks: [
    { type: 'narration', text: 'Scott 把槌子举起来，停了半秒，才落下。这一次他没有看证人，而是看向门口。两名 参议院警卫官 从侧门走进来，脚步很轻，地毯上几乎没有声音。' },
    { type: 'dialogue', speaker: 'scott', text: '证人已被警告五次。记录在案。参议院警卫官，请把证人带离会场。委员会将就藐视国会程序进行表决。听证会暂停。' },
    { type: 'narration', text: '旁听席没有人说话。摄影记者放下相机，看着黄仁勋站起来。书记员在记录本上写下最后一行：五次警告，一次驱逐。听证会没有判决，但这一次，记录本身变成了判决。' }
  ],
  ending: {
    headline: '证人被带离听证会：委员会启动藐视程序',
    body: '黄仁勋在连续五次出格后，被 参议院警卫官 带离 Hart 216。委员会主席 Scott 当庭宣布记录在案，并启动藐视国会程序。NVIDIA 董事会召开紧急会议；这一次，问题不再是他是否说了真话，而是他还能不能回到那张证人席。',
    outcome: '自由推演 · 藐视国会'
  }
};
