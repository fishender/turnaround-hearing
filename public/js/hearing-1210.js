/* ============================================================
   12/10 CLOSED-DOOR HEARING — public-record reconstruction
   ------------------------------------------------------------
   The House Permanent Select Committee on Intelligence met in a
   classified setting on December 10, 2026. There is no public
   transcript of the closed session. This episode is a dramatic
   reconstruction built only from the public opening statement,
   members' statements after the hearing, and published reporting.
   It does not claim to reproduce classified exchanges.
   ============================================================ */

export const META_1210 = {
  id: 'canonical-2026-12-10-v1',
  title: '12月10日 · 闭门听证',
  titleEn: 'December 10 · The Closed Door',
  subtitle: '众议院情报委员会 · SCIF',
  subtitleEn: 'House Permanent Select Committee on Intelligence · SCIF',
  dateLabel: '2026.12.10 / CLOSED',
  dateLabelEn: '2026.12.10 / CLOSED',
  liveLabel: 'SCIF',
  modeLabel: '闭门重构',
  modeLabelEn: 'Closed reconstruction',
  sceneLabel: '闭门记录 · 公开重构',
  sceneLabelEn: 'CLOSED RECORD · PUBLIC RECONSTRUCTION',
  note: '闭门会没有公开逐字记录。以下为根据黄仁勋公开开场陈述、议员会后公开发言和公开报道的戏剧化重构；不声称还原密室内的真实问答。',
  noteEn: 'There is no public transcript of the closed session. This is a dramatic reconstruction based on Huang’s public opening statement, members’ public remarks after the hearing, and published reporting. It does not claim to reproduce the classified exchanges.',
  sourceNote: '公开来源：House Permanent Select Committee on Intelligence 12/10 通知；AP/ABC 12/10 报道；CBS News 12/10 报道；French Hill 12/12 新闻稿引述开场陈述；SBS News 12/11 报道。闭门会本身不公开，具体问答为虚构重构。',
  sourceNoteEn: 'Public sources: HPSCI notice for 12/10; AP/ABC reporting on 12/10; CBS News on 12/10; Rep. French Hill’s December 12 release quoting the opening statement; SBS News on December 11. The closed session itself is not public; the specific exchanges are a fictional reconstruction.',
  quoteZh: {
    text: '英伟达已经不只是一家成功的美国科技公司，它成了全世界的关键基础设施，也是美国国家安全的支柱。',
    source: '黄仁勋 · 致众议院情报委员会的书面声明 · 2026-12-10',
    note: '公开书面开场陈述节选。闭门问答没有公开 transcript，本作不声称还原 SCIF 内的真实问答。'
  },
  quoteEn: {
    text: 'NVIDIA is no longer merely a successful American tech company; it has become critical infrastructure for the entire world and a pillar of U.S. national security.',
    source: 'Jensen Huang · written opening statement to HPSCI · December 10, 2026',
    note: 'Excerpt from the public written opening statement. The closed Q&A has no public transcript; this game does not claim to reproduce the exchanges inside the SCIF.'
  },
  locked: true,
  free: false,
  senatorRow: ['crawford', 'himes'],
  clock: [
    '10:00 AM', '10:15 AM', '10:30 AM', '10:45 AM',
    '11:00 AM', '11:15 AM', '11:30 AM', '11:45 AM',
    '12:00 PM', '12:15 PM', '12:30 PM', '12:45 PM', '1:00 PM'
  ]
};

export const BEATS_1210 = [
  { id: 'oath', n: 1, title: '宣誓', en: 'THE OATH', dateLabel: '12月10日 · 上午', dateEn: 'December 10 · Morning', leadSenator: 'crawford' },
  { id: 'apology', n: 2, title: '道歉', en: 'THE APOLOGY', dateLabel: '12月10日 · 上午', dateEn: 'December 10 · Morning', leadSenator: 'crawford' },
  { id: 'briefing', n: 3, title: '通报与设备', en: 'BRIEFINGS & DEVICES', dateLabel: '12月10日 · 上午', dateEn: 'December 10 · Morning', leadSenator: 'himes' },
  { id: 'rubin', n: 4, title: 'Vera Rubin', en: 'THE RENTAL MODEL', dateLabel: '12月10日 · 中午', dateEn: 'December 10 · Midday', leadSenator: 'crawford' },
  { id: 'anger', n: 5, title: '两党怒火', en: 'BIPARTISAN ANGER', dateLabel: '12月10日 · 下午', dateEn: 'December 10 · Afternoon', leadSenator: 'himes' },
  { id: 'door', n: 6, title: '门后', en: 'AFTER THE DOOR', dateLabel: '12月10日 · 下午', dateEn: 'December 10 · Afternoon', leadSenator: 'crawford' }
];

export const SCENES_1210 = [
  {
    id: 'H01', beatIndex: 0, speaker: 'crawford',
    question: {
      zh: [
        { type: 'narration', text: '书面开场陈述（节选）：“英伟达已经不只是一家成功的美国科技公司，它成了全世界的关键基础设施，也是美国国家安全的支柱。”——黄仁勋，致众议院情报委员会的书面声明，2026年12月10日。' },
        { type: 'narration', text: '2026年12月10日，国会山。SCIF 的门在身后合上，手机被留在门外。没有摄像机，没有旁听席，只有一张长桌和两排文件。' },
        { type: 'dialogue', speaker: 'crawford', text: '这是一次闭门会。没有 transcript 会离开这个房间。黄先生，你已经在参议院作证、在众议院闭门访谈，这是第三次。今天，这个委员会为什么要相信你？' }
      ],
      en: [
        { type: 'narration', text: 'From the written opening statement: “NVIDIA is no longer merely a successful American tech company; it has become critical infrastructure for the entire world and a pillar of U.S. national security.” — Jensen Huang, written statement to HPSCI, December 10, 2026.' },
        { type: 'narration', text: 'December 10, 2026. Capitol Hill. The SCIF door closes behind him. Phones stay outside. No cameras, no gallery — only a long table and two stacks of files.' },
        { type: 'dialogue', speaker: 'crawford', text: 'This is a closed session. No transcript leaves this room. Mr. Huang, you have testified before the Senate, sat for a House interview, and now you are here for a third appearance. Why should this committee believe you today?' }
      ]
    },
    default: {
      justice: 'levy',
      labelZh: '按公开记录 · 道歉',
      labelEn: 'On the public record · Apologize',
      answerZh: '主席先生，我应该更小心。我很抱歉。我今天在这里，是为了回答我能回答的问题。',
      answerEn: 'Mr. Chairman, I should have been more careful. I am sorry. I am here to answer what I can.'
    },
    files: ['F_CLOSED', 'F_DEVICES'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H02', beatIndex: 1, speaker: 'crawford',
    question: {
      zh: [
        { type: 'narration', text: 'Crawford 把黄仁勋的书面开场陈述推到桌子中央。纸上有一句被荧光笔划出的“poor judgment about security”。' },
        { type: 'dialogue', speaker: 'crawford', text: '你的书面陈述说，你在安全问题上“判断力很差”。这句话在实践里是什么意思？' }
      ],
      en: [
        { type: 'narration', text: 'Crawford slides Huang’s written opening statement across the table. One line is highlighted: “poor judgment about security.”' },
        { type: 'dialogue', speaker: 'crawford', text: 'Your written statement says you exercised “poor judgment about security.” What does that mean in practice?' }
      ]
    },
    default: {
      justice: 'fischman',
      labelZh: '按公开记录 · 承认判断失误',
      labelEn: 'On the public record · Own the judgment',
      answerZh: '我把一段私人关系当成了私事，低估了它可能带来的安全风险。这是我的判断失误，不是别人的。',
      answerEn: 'I treated a personal relationship as private and underestimated the security risk it created. That was my judgment call, and my mistake.'
    },
    files: ['F_SECFORM', 'F_INTEL'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H03', beatIndex: 2, speaker: 'himes',
    question: {
      zh: [
        { type: 'narration', text: 'Himes 没有看稿。他把一张政府通报流程图反扣在桌上。' },
        { type: 'dialogue', speaker: 'himes', text: '你持有安全许可。你有没有收到过政府的 defensive briefing——提醒你可能被外国情报机构盯上的那种通报？' }
      ],
      en: [
        { type: 'narration', text: 'Himes does not look at his notes. He places a government briefing chart face down on the table.' },
        { type: 'dialogue', speaker: 'himes', text: 'You held a security clearance. Did you ever receive a defensive briefing — the kind that warns you that a foreign intelligence service may be targeting you?' }
      ]
    },
    default: {
      justice: 'haag',
      labelZh: '按公开记录 · 没有通报',
      labelEn: 'On the public record · No briefing',
      answerZh: '没有。我没有收到过 defensive briefing。我知道这听起来很难接受，但这是事实。',
      answerEn: 'No. I never received a defensive briefing. I understand how that sounds, but that is the fact.'
    },
    files: ['F_CLEARANCE', 'F_INTEL'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H04', beatIndex: 2, speaker: 'himes',
    question: {
      zh: [
        { type: 'narration', text: 'Himes 把设备清单翻到最后一页。那里有一栏空着：政府检查。' },
        { type: 'dialogue', speaker: 'himes', text: '你的手机和笔记本电脑，政府检查过吗？还是只交给了公司？' }
      ],
      en: [
        { type: 'narration', text: 'Himes turns to the last page of the device inventory. One box is empty: government examination.' },
        { type: 'dialogue', speaker: 'himes', text: 'Your phone and laptop — did the government examine them, or did you only hand them to the company?' }
      ]
    },
    default: {
      justice: 'brown',
      labelZh: '按公开记录 · 交给公司',
      labelEn: 'On the public record · Company custody',
      answerZh: '我把设备交给了公司做取证。我不知道政府有没有检查过它们；我没有收到过政府检查完成的通报。',
      answerEn: 'I handed the devices to the company for forensic review. I do not know whether the government examined them. I was not told that a government examination was completed.'
    },
    files: ['F_DEVICES', 'F_NVIDIA'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H05', beatIndex: 2, speaker: 'himes',
    question: {
      zh: [
        { type: 'narration', text: 'Himes 把安全许可问卷和情报时间线并排放在桌上。' },
        { type: 'dialogue', speaker: 'himes', text: '你有安全许可，又和一名被怀疑是外国情报资产的人保持关系。为什么没有披露？你当时到底知不知道风险？' }
      ],
      en: [
        { type: 'narration', text: 'Himes lays the clearance form beside the intelligence timeline.' },
        { type: 'dialogue', speaker: 'himes', text: 'You held a clearance and carried on a relationship with a woman U.S. officials suspected was a foreign intelligence asset. Why was it not disclosed? What did you know about the risk?' }
      ]
    },
    default: {
      justice: 'levy',
      labelZh: '按公开记录 · 律师建议',
      labelEn: 'On the public record · Advice of counsel',
      answerZh: '我的律师告诉我，这段关系不需要填进外国联系人栏。我接受了那个建议，没有继续追问。这是我应该更小心的地方。',
      answerEn: 'My lawyers told me the relationship did not need to go into the foreign-contacts section. I accepted that advice without asking more questions. That is where I should have been more careful.'
    },
    files: ['F_SECFORM', 'F_CLEARANCE'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H06', beatIndex: 3, speaker: 'crawford',
    question: {
      zh: [
        { type: 'narration', text: 'Crawford 把 Megaspeed 的断供时间表和 NVIDIA 的内部调查摘要放在一起。' },
        { type: 'dialogue', speaker: 'crawford', text: '有些议员说，这家公司的程序要么形同虚设，要么根本不存在。你凭什么让委员会相信，NVIDIA 的内部调查不是公关？' }
      ],
      en: [
        { type: 'narration', text: 'Crawford sets the Megaspeed cutoff timeline beside a summary of NVIDIA’s internal investigation.' },
        { type: 'dialogue', speaker: 'crawford', text: 'Some members say this company had lax procedures — or no procedures at all. Why should the committee believe NVIDIA’s internal investigation is anything more than public relations?' }
      ]
    },
    default: {
      justice: 'reisner',
      labelZh: '按公开记录 · 断供与报告',
      labelEn: 'On the public record · Cutoff and report',
      answerZh: '我们在2024年调查 Megaspeed，在对方拒绝检查机箱后停止销售，并向政府报告。2025年6月，Megaspeed 被列入禁售名单。这些是行动，不是公关。',
      answerEn: 'We investigated Megaspeed in 2024, stopped selling after it refused to let us inspect the boxes, and reported to the government. In June 2025 Megaspeed was placed on the no-sell list. Those are actions, not public relations.'
    },
    files: ['F_CUTOFF', 'F_SMUGGLE'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H07', beatIndex: 3, speaker: 'crawford',
    question: {
      zh: [
        { type: 'narration', text: '黄仁勋把一张 Vera Rubin 的系统架构图推到桌子中央。图上标着“ownership retained”。' },
        { type: 'dialogue', speaker: 'crawford', text: '你提出“只租不卖”的新模式。这是安全措施，还是为了保住中国市场的商业安排？' }
      ],
      en: [
        { type: 'narration', text: 'Huang slides a Vera Rubin system diagram across the table. One label reads: “ownership retained.”' },
        { type: 'dialogue', speaker: 'crawford', text: 'You are proposing a “rent, don’t sell” model. Is that a security measure, or a commercial arrangement to keep the China market?' }
      ]
    },
    default: {
      justice: 'reisner',
      labelZh: '按公开记录 · 端到端模式',
      labelEn: 'On the public record · End-to-end model',
      answerZh: '对部分客户，我们会提供完整的集成系统，并在整个使用寿命内保留所有权。这样我们知道每一套系统在哪里、谁在使用。这是为了可见性，不是为了绕过管制。',
      answerEn: 'For some customers, we will supply complete integrated systems and retain ownership for their entire useful life. That gives us visibility into where every system is and who is using it. It is about visibility, not avoiding controls.'
    },
    files: ['F_NVIDIA', 'F_Q3'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H08', beatIndex: 4, speaker: 'himes',
    question: {
      zh: [
        { type: 'narration', text: 'Himes 把一叠会后声明放在桌上。最上面一页是 Crenshaw 的“naivete”。' },
        { type: 'dialogue', speaker: 'himes', text: '有共和党议员说，你对国家安全风险的“天真”让很多人吃惊。你觉得自己天真吗？' }
      ],
      en: [
        { type: 'narration', text: 'Himes sets down a stack of post-hearing statements. On top is Crenshaw’s word: “naivete.”' },
        { type: 'dialogue', speaker: 'himes', text: 'A Republican member said your “naivete” about the national-security risk surprised a lot of people. Do you consider yourself naive?' }
      ]
    },
    default: {
      justice: 'brown',
      labelZh: '按公开记录 · 不推给天真',
      labelEn: 'On the public record · Not just naive',
      answerZh: '我在识人上犯了错，但在出口管制上我并不天真。我知道芯片会被转运，也知道我们必须切断不合规的客户。',
      answerEn: 'I made a mistake about a person. I was not naive about export controls. I knew chips could be diverted, and I knew we had to cut off customers who were not compliant.'
    },
    files: ['F_SMUGGLE', 'F_INTEL'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H09', beatIndex: 4, speaker: 'himes',
    question: {
      zh: [
        { type: 'narration', text: 'Himes 把司法部对 Sam Shao 的起诉书摘要放在桌上。文件没有提到 Alice Huang。' },
        { type: 'dialogue', speaker: 'himes', text: '司法部起诉了一名与 Megaspeed 有关的中国高管。FBI、CIA、DOJ 有没有就这件事正式问过你？' }
      ],
      en: [
        { type: 'narration', text: 'Himes sets down a summary of the Justice Department indictment of Sam Shao. The document does not mention Alice Huang.' },
        { type: 'dialogue', speaker: 'himes', text: 'The Justice Department has charged a Chinese executive connected to Megaspeed. Have the FBI, CIA, or DOJ formally interviewed you about this?' }
      ]
    },
    default: {
      justice: 'fischman',
      labelZh: '按公开记录 · 不替政府回答',
      labelEn: 'On the public record · Don’t speak for government',
      answerZh: '我不能替政府回答。我向政府请求过 briefing，也配合了公司的调查。我没有被告知自己是调查目标。',
      answerEn: 'I cannot speak for the government. I asked for briefings and cooperated with the company’s investigation. I have not been told that I am a target.'
    },
    files: ['F_INTEL', 'F_NVIDIA'],
    stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'H10', beatIndex: 4, speaker: 'crawford',
    question: {
      zh: [
        { type: 'narration', text: 'Crawford 把 Quigley 的会后发言放在桌上：“useful idiot or a witting part of the problem”。' },
        { type: 'dialogue', speaker: 'crawford', text: '有议员问，你是“有用的傻瓜”，还是“知情的一部分”。你自己怎么回答？' }
      ],
      en: [
        { type: 'narration', text: 'Crawford reads Quigley’s post-hearing line: “a useful idiot or a witting part of the problem.”' },
        { type: 'dialogue', speaker: 'crawford', text: 'A member asks whether you were a useful idiot or a witting part of the problem. How do you answer that?' }
      ]
    },
    default: {
      justice: 'haag',
      labelZh: '按公开记录 · 两者都不是',
      labelEn: 'On the public record · Neither',
      answerZh: '两者都不是。我犯了个人判断错误，但我没有向任何人提供敏感或机密信息，也没有参与走私。',
      answerEn: 'Neither. I made a personal error in judgment, but I did not provide sensitive or classified information to anyone, and I did not participate in smuggling.'
    },
    files: ['F_OPENING', 'F_NVIDIA'],
    stateDelta: { momentum: -2, fidelity: 0 }
  },
  {
    id: 'H11', beatIndex: 5, speaker: 'himes',
    question: {
      zh: [
        { type: 'narration', text: 'Himes 合上文件夹，第一次直接看向黄仁勋。' },
        { type: 'dialogue', speaker: 'himes', text: '这不是一次普通的公司合规听证。我所看到的是美国政府与 NVIDIA 在反情报上的系统性失败。你同意吗？' }
      ],
      en: [
        { type: 'narration', text: 'Himes closes his folder and looks directly at Huang for the first time.' },
        { type: 'dialogue', speaker: 'himes', text: 'This is not an ordinary corporate-compliance hearing. What I have seen is a systemic counterintelligence failure by both the U.S. government and NVIDIA. Do you agree?' }
      ]
    },
    default: {
      justice: 'levy',
      labelZh: '按公开记录 · 接受部分责任',
      labelEn: 'On the public record · Accept part of it',
      answerZh: '我接受我在个人判断上的责任。至于政府部门的反情报工作，我没有足够信息评价；但我不会把责任推给政府。',
      answerEn: 'I accept my share of responsibility for the personal judgment. I do not have enough information to judge the government’s counterintelligence work, and I will not blame the government for my mistake.'
    },
    files: ['F_CLOSED', 'F_INTEL'],
    stateDelta: { momentum: -2, fidelity: 0 }
  },
  {
    id: 'H12', beatIndex: 5, speaker: 'crawford',
    question: {
      zh: [
        { type: 'narration', text: 'Crawford 把槌子放在桌上，没有敲。门外的走廊里，记者已经架好摄像机。' },
        { type: 'dialogue', speaker: 'crawford', text: '今天的记录不会公开。但委员会会继续。黄先生，你可以走了。' },
        { type: 'narration', text: '门打开。Fallon 对记者说他“physically ill”；Bera 问“should we trust them?”；Crenshaw 说“naivete surprised a lot of members”；Crow 说政府“FBI、CIA、DOJ”层级都没有回应。黄仁勋没有回答记者，直接上车。' }
      ],
      en: [
        { type: 'narration', text: 'Crawford sets the gavel down without striking it. Outside the corridor, cameras are already set up.' },
        { type: 'dialogue', speaker: 'crawford', text: 'Today’s record will not be made public. But the committee will continue. Mr. Huang, you may go.' },
        { type: 'narration', text: 'The door opens. Fallon tells reporters he feels “physically ill.” Bera asks, “Should we trust them?” Crenshaw says the “naivete surprised a lot of members.” Crow says the administration gave no response at the FBI, CIA, or DOJ level. Huang does not answer reporters and gets into his car.' }
      ]
    },
    default: {
      justice: 'brown',
      labelZh: '按公开记录 · 离开',
      labelEn: 'On the public record · Leave',
      answerZh: '主席先生，我尊重委员会的程序。我会继续配合。',
      answerEn: 'Mr. Chairman, I respect the committee’s process. I will continue to cooperate.'
    },
    files: ['F_NVIDIA'],
    stateDelta: { momentum: -2, fidelity: 0 }
  }
];

export const ENDING_1210 = {
  zh: {
    blocks: [
      { type: 'narration', text: '车门关上。SCIF 的走廊重新安静下来。没有 transcript，没有直播，只有议员们走出门后对记者说的那些话。' },
      { type: 'narration', text: '12月17日，商务部长 Lutnick 将在参议院银行委员会接受问询；是否公开、是否宣誓，仍待确认。下一场记录，还在门后。' }
    ],
    ending: {
      headline: '闭门会结束：两党称“反间谍灾难”，没有公开 transcript',
      body: '12月10日，众议院情报委员会与黄仁勋进行了近三小时闭门会。黄仁勋公开道歉，并提出 Vera Rubin 的“端到端”销售模式。会后，Crawford 表示对黄无法回答所有问题感到失望，并称委员会已把对 NVIDIA 的期待说得“abundantly clear”；Himes 称这是“从开始到结束的反情报灾难”；Fallon 称黄仁勋的“天真令人震惊”。闭门会没有公开逐字记录，本段为公开记录重构。Lutnick 12月17日参议院银行委员会问询待定。',
      outcome: '闭门重构 · 没有 transcript 的听证',
      quote: {
        speaker: 'himes',
        text: '“从开始到结束，这是一场反情报灾难。这是政府在保护我们最敏感资产方面的重大失败。”'
      }
    }
  },
  en: {
    blocks: [
      { type: 'narration', text: 'The car door closes. The SCIF corridor goes quiet again. No transcript, no livestream — only what members said to reporters after they walked out.' },
      { type: 'narration', text: 'On December 17, Commerce Secretary Lutnick is scheduled to face the Senate Banking Committee. Whether that session is public or sworn is still unresolved. The next record is still behind the door.' }
    ],
    ending: {
      headline: 'Closed hearing ends: both parties call it a “counterintelligence catastrophe”',
      body: 'On December 10, the House Intelligence Committee questioned Jensen Huang for nearly three hours behind closed doors. Huang publicly apologized and presented an “end-to-end” sales model for Vera Rubin. Afterward, Crawford said he was disappointed Huang could not answer every question and that the committee had made its expectations of Nvidia “abundantly clear”; Himes called it a “counterintelligence catastrophe”; Fallon called Huang’s naivete “remarkable and stunning.” There is no public transcript. This episode is a public-record reconstruction. Lutnick’s December 17 Senate Banking session remains pending.',
      outcome: 'Closed reconstruction · A hearing without a transcript',
      quote: {
        speaker: 'himes',
        text: '“From start to finish, this is a counterintelligence catastrophe. This is a massive failure on the part of the government to protect one of our most sensitive equities.”'
      }
    }
  }
};
