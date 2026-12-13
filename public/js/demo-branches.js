/**
 * Pre-written branches for the no-key demo. Pure data + helpers; no DOM,
 * no model, no network. Shared by the full-game demo mode.
 */

const INNER = {
  zh: {
    '1204': {
      insult: [
        '主席，你连这个问题都问不明白，你他妈在浪费所有人的时间。',
        '你这条领带比你本人更懂半导体。',
        '我见过更聪明的停车场保安。',
        '你们问来问去，不就是想让我替你们的失败背锅吗？',
        '你刚才那句话，连我公司的法务实习生都说不出口。',
        '你是在质询，还是在给自己剪竞选广告？'
      ],
      joke: [
        '主席，你的发型比这份记录更需要一个独立调查。',
        '这问题问得，像是你们第一次见到 GPU。',
        '我可以回答，但你们得先承认自己没读过那份记录。',
        '你们要是把查我的时间拿去查预算，政府可能已经开门了。',
        '我建议委员会先休会，去问问 Siri 什么叫 GPU。',
        '这屋里的空调比这个问题更有信息量。'
      ],
      contempt: [
        '你们不是要真相，你们只是要一段能上电视的片段。',
        '这屋子里最不专业的人，正在问我专不专业。',
        '你们已经决定我有罪了，何必还装程序？',
        '这不是听证会，这是一场提前写好结论的表演。',
        '你们连 transcript 都没读完，就来问我记不记得。'
      ]
    },
    '1210': {
      insult: [
        '主席，你连这个问题都问不明白，你他妈在浪费所有人的时间。',
        '你们把三个小时浪费在这间屋子里，就为了问我记不记得？',
        '你们问来问去，不就是想让我替你们的失败背锅吗？',
        '你刚才那句话，连我公司的法务实习生都说不出口。',
        '我见过更清楚自己在问什么的人。',
        '你们要是真关心安全，就不会等到今天才把我叫进来。'
      ],
      joke: [
        '这间屋子没有摄像机，你们还是想演给谁看？',
        '既然没有 transcript，我是不是可以随便说？',
        '你们把我叫进 SCIF，就是为了问我记不记得？',
        '下次闭门会能不能至少准备一份能读的记录？',
        '这屋子里的保密协议比问题还多。',
        '我建议委员会先休会，去问 Siri 什么叫“反情报”。'
      ],
      contempt: [
        '你们不是要真相，你们只是要一份能写进竞选广告的 record。',
        '这屋子里最不专业的人，正在问我专不专业。',
        '你们已经决定我有罪了，何必还装程序？',
        '没有 transcript，你们想怎么写就怎么写，对吗？',
        '这不是反情报审查，这是一场找不到证人的审判。',
        '你们连问题都不记录，还谈什么监督？'
      ]
    }
  },
  en: {
    '1204': {
      insult: [
        'Mr. Chairman, you cannot even frame the question. You are wasting everyone’s fucking time.',
        'Your tie understands semiconductors better than you do.',
        'I have met sharper parking attendants.',
        'You are not looking for answers. You are looking for someone to blame.',
        'That question could not get past my company’s legal intern.',
        'Is this oversight, or a campaign ad with a gavel?'
      ],
      joke: [
        'Mr. Chairman, your haircut needs an independent investigation more than this record does.',
        'That question sounds like the first time you have seen a GPU.',
        'I can answer, but first admit you did not read the transcript.',
        'If you spent this much time on the budget, the government might be open.',
        'Let us recess and ask Siri what a GPU is.',
        'The air conditioning has more information than that question.'
      ],
      contempt: [
        'You do not want the truth. You want a clip for the evening news.',
        'The least qualified person in this room is asking me about competence.',
        'You have already decided I am guilty. Why pretend this is procedure?',
        'This is not a hearing. It is a performance with a pre-written conclusion.',
        'You have not finished the transcript, and you are asking me what I remember.'
      ]
    },
    '1210': {
      insult: [
        'Mr. Chairman, you cannot even frame the question. You are wasting everyone’s fucking time.',
        'You spent three hours in this room just to ask whether I remember?',
        'You are not looking for answers. You are looking for someone to blame.',
        'That question could not get past my company’s legal intern.',
        'I have met people who knew what they were asking.',
        'If you cared about security, you would not have waited until today to call me in.'
      ],
      joke: [
        'There are no cameras in this room. Who exactly are you performing for?',
        'There is no transcript. Does that mean I can say anything?',
        'You brought me into the SCIF to ask whether I remember?',
        'Next time, could the closed session at least have a readable record?',
        'This room has more nondisclosure forms than questions.',
        'Let us recess and ask Siri what “counterintelligence” means.'
      ],
      contempt: [
        'You do not want the truth. You want a record for a campaign ad.',
        'The least qualified person in this room is asking me about competence.',
        'You have already decided I am guilty. Why pretend this is procedure?',
        'No transcript, so you can write whatever you want. Is that it?',
        'This is not a counterintelligence review. It is a trial with no witnesses.',
        'You are not even recording the questions. What oversight is this?'
      ]
    }
  }
};

const CLOSED_LAWYER = {
  zh: [
    { justice: 'levy', label: '程序 · 请主席明确依据', text: '主席先生，请先明确这一问题的程序依据；我只回答记录里有的内容。' },
    { justice: 'brown', label: '事实 · 只回答一个事实', text: '我只回答一个事实：我是否向任何人提供了敏感信息。' },
    { justice: 'fischman', label: '记录 · 只给时间线', text: '我按时间线回答：我什么时候知道、什么时候交出设备、什么时候向政府报告。' }
  ],
  en: [
    { justice: 'levy', label: 'Procedure · Ask for the authority', text: 'Mr. Chairman, first identify the procedural basis for that question. I will answer only what is in the record.' },
    { justice: 'brown', label: 'Facts · One fact only', text: 'I will answer one fact: whether I provided sensitive information to anyone.' },
    { justice: 'fischman', label: 'Record · Timeline only', text: 'I will answer on a timeline: when I knew, when I handed over the devices, and when I reported to the government.' }
  ]
};

// Scene-specific alternatives for the closed 12/10 reconstruction. The real
// HPSCI session has no public transcript, so these are explicitly alternate
// counsel moves inside the public-record reconstruction, not leaked dialogue.
const SCENE_LAWYER = {
  zh: {
    H01: [
      { justice: 'brown', label: '权利 · 同一套标准', text: "主席先生，我不要求委员会先相信我。我只请求按同一套标准审查：我提供了设备、接受了访谈，也没有援引第五修正案。" },
      { justice: 'fischman', label: '记录 · 三次到场', text: "主席先生，我只列事实：参议院公开作证、众议院闭门访谈、今天这次闭门会。三次我都到场，没有拒绝回答。" }
    ],
    H02: [
      { justice: 'levy', label: '程序 · 不接法律结论', text: "主席先生，如果委员会要我把“判断力很差”定义成一个法律结论，我不能接受。我只能描述我做过的事：没有披露那段关系，也没有把设备直接交给政府。" },
      { justice: 'brown', label: '责任 · 不推给别人', text: "主席先生，“判断力差”是我的责任，不是律师的，也不是公司的。我没有披露，是因为我错误地把这段关系当成了私事。" }
    ],
    H03: [
      { justice: 'levy', label: '程序 · 只确认本人', text: "主席先生，我只能确认我本人没有收到 defensive briefing。公司是否收到、政府是否尝试联系，我不替他们回答。" },
      { justice: 'brown', label: '事实 · 写进陈述', text: "没有。我没有收到 defensive briefing，也没有人告诉我这段关系会触发反情报审查。这一点已经写进我的书面陈述。" }
    ],
    H04: [
      { justice: 'levy', label: '程序 · 不替政府确认', text: "主席先生，我能确认的是我把设备交给了公司。政府是否检查、何时检查，属于政府和公司的取证流程，不在我的个人知识范围内。" },
      { justice: 'fischman', label: '时间线 · 交给公司', text: "时间线是：我在 11 月把手机和笔记本交给公司取证；我没有收到政府完成检查的通知；今天我无法替政府确认。" }
    ],
    H05: [
      { justice: 'brown', label: '责任 · 不拿律师挡箭', text: "主席先生，我没有拿“律师说不用报”当挡箭牌。我接受了那个建议，没有继续追问，这是我的责任。" },
      { justice: 'fischman', label: '时间线 · 先问律师', text: "我按顺序说：我先问律师，律师说不需要填；我照做了；我没有再向安全团队确认。这是我最后悔的一步。" }
    ],
    H06: [
      { justice: 'levy', label: '程序 · 按四件事审查', text: "主席先生，“公关”是结论，不是事实。可核验的是四件事：2024 年调查、对方拒绝检查、停止销售、2025 年 6 月列入名单。" },
      { justice: 'brown', label: '责任 · 落到具体环节', text: "如果委员会认为程序形同虚设，我接受审查。但请把责任落到具体环节：谁批准继续销售、谁负责合规、谁在董事会看到报告。" }
    ],
    H07: [
      { justice: 'levy', label: '程序 · 只讲机制', text: "主席先生，两种解释都可能成立。我能回答的是机制：我们保留所有权、保留位置信息、保留远程管理权。商业动机请按文件问。" },
      { justice: 'brown', label: '监督 · 要求可验证', text: "如果这是为了保住中国市场，我应该反对；如果是为了可见性，就必须可验证。我请求委员会要求公司提交每套系统的位置和最终用户记录。" }
    ],
    H08: [
      { justice: 'levy', label: '程序 · 不接受标签', text: "主席先生，我不接受“天真”这个标签，但我接受我在识人上的错误。出口管制上，我知道转运存在，也知道必须切断不合规客户。" },
      { justice: 'fischman', label: '事实 · 三步时间线', text: "我按事实回答：2024 年知道 Megaspeed 拒绝检查，2025 年 5 月仍与她吃饭，2025 年 6 月切断。前两步是判断错误，第三步是行动。" }
    ],
    H09: [
      { justice: 'levy', label: '程序 · 不替执法机关', text: "主席先生，我不能替执法机关确认他们是否问过我。我只能说：我没有被告知自己是调查目标，也没有收到传票。" },
      { justice: 'reisner', label: '记录 · 请求过 briefing', text: "我向政府请求过 briefing，也配合了公司调查。司法部是否正式问过我，我的律师会按记录回答，我不猜。" }
    ],
    H10: [
      { justice: 'levy', label: '程序 · 不接结论', text: "主席先生，“有用的傻瓜”和“知情的一部分”都是结论。我的回答是：我犯了个人判断错误，但没有提供敏感信息，也没有参与走私。" },
      { justice: 'fischman', label: '事实 · 三件事', text: "两者都不是。我可以用事实说明：我没有向任何人提供机密，没有参与转运，也没有从 Megaspeed 的交易里获得个人利益。" }
    ],
    H11: [
      { justice: 'brown', label: '责任 · 不替政府认罪', text: "主席先生，我接受我在个人判断上的责任，但我不会替整个美国政府认罪，也不会把责任推给政府。要问系统性问题，请把每个机构的记录都调出来。" },
      { justice: 'reisner', label: '系统 · 规则与执行', text: "我同意有一部分是系统问题：披露规则不清楚、律师建议不一致、政府 briefing 没有到位。但我的个人责任不能被系统问题吞掉。" }
    ],
    H12: [
      { justice: 'levy', label: '程序 · 记录写清楚', text: "主席先生，谢谢。我愿意回来，也愿意补充书面问题。但请把今天的记录写清楚：我配合了，也没有拒绝回答。" },
      { justice: 'fischman', label: '记录 · 没有公开 transcript', text: "主席先生，我尊重委员会。离开前我只请求一件事：如果委员会要引用今天的闭门内容，请同时说明这是一次没有公开 transcript 的会谈。" }
    ]
  },
  en: {
    H01: [
      { justice: 'brown', label: 'Rights · Same standard', text: "Mr. Chairman, I am not asking the committee to believe me first. I am asking for the same standard: I produced the devices, sat for the interview, and did not invoke the Fifth Amendment." },
      { justice: 'fischman', label: 'Record · Three appearances', text: "Mr. Chairman, I will list facts: public Senate testimony, the closed House interview, and today’s closed session. I appeared for all three and did not refuse to answer." }
    ],
    H02: [
      { justice: 'levy', label: 'Procedure · No legal label', text: "Mr. Chairman, if the committee wants me to turn “poor judgment” into a legal conclusion, I cannot accept that. I can describe what I did: I did not disclose the relationship, and I did not hand the devices directly to the government." },
      { justice: 'brown', label: 'Responsibility · Not the lawyers', text: "Mr. Chairman, the poor judgment was mine, not my lawyers’ and not the company’s. I failed to disclose because I wrongly treated the relationship as a private matter." }
    ],
    H03: [
      { justice: 'levy', label: 'Procedure · Only myself', text: "Mr. Chairman, I can confirm only that I did not receive a defensive briefing. Whether the company received one, or whether the government tried to contact me, I will not answer for them." },
      { justice: 'brown', label: 'Facts · In my statement', text: "No. I did not receive a defensive briefing, and no one told me the relationship would trigger a counterintelligence review. That is already in my written statement." }
    ],
    H04: [
      { justice: 'levy', label: 'Procedure · Not the government', text: "Mr. Chairman, what I can confirm is that I gave the devices to the company. Whether and when the government examined them is part of the government and company process, not my personal knowledge." },
      { justice: 'fischman', label: 'Timeline · To the company', text: "The timeline is this: in November I gave my phone and laptop to the company for forensics; I received no notice that the government completed an examination; I cannot confirm that for the government today." }
    ],
    H05: [
      { justice: 'brown', label: 'Responsibility · No shield', text: "Mr. Chairman, I am not using “my lawyer said it was not required” as a shield. I accepted that advice and did not follow up. That is my responsibility." },
      { justice: 'fischman', label: 'Timeline · Asked counsel', text: "In order: I asked counsel, counsel said it did not need to be listed, I followed that advice, and I did not check again with security. That is the step I regret most." }
    ],
    H06: [
      { justice: 'levy', label: 'Procedure · Four facts', text: "Mr. Chairman, “public relations” is a conclusion, not a fact. What can be checked is four things: the 2024 inquiry, the refusal to let us inspect the chassis, the sales stop, and the June 2025 designation." },
      { justice: 'brown', label: 'Responsibility · Name the step', text: "If the committee believes the program was a shell, I accept the review. But put responsibility on a specific step: who approved continued sales, who owned compliance, and who saw the board report." }
    ],
    H07: [
      { justice: 'levy', label: 'Procedure · Mechanism only', text: "Mr. Chairman, both explanations are possible. What I can answer is the mechanism: we retain ownership, location data, and remote management. Ask the commercial motive from the documents, not from a guess." },
      { justice: 'brown', label: 'Oversight · Make it verifiable', text: "If this was meant to preserve the China market, I should oppose it. If it was meant to create visibility, it has to be verifiable. I ask the committee to require location and end-user records for every system." }
    ],
    H08: [
      { justice: 'levy', label: 'Procedure · No label', text: "Mr. Chairman, I do not accept the “naive” label, but I accept that I misjudged people. On export controls, I knew diversion was possible, and I knew we had to cut off noncompliant customers." },
      { justice: 'fischman', label: 'Facts · Three dates', text: "I will answer with facts: in 2024 I knew Megaspeed refused inspection; in May 2025 I still had dinner with her; in June 2025 we cut the company off. The first two were errors of judgment; the third was action." }
    ],
    H09: [
      { justice: 'levy', label: 'Procedure · Not law enforcement', text: "Mr. Chairman, I cannot confirm for law enforcement whether they questioned me. I can say only that I was not told I was a target and did not receive a subpoena." },
      { justice: 'reisner', label: 'Record · Requested briefing', text: "I asked the government for a briefing and cooperated with the company investigation. Whether DOJ formally questioned me is a matter for my counsel and the record. I will not guess." }
    ],
    H10: [
      { justice: 'levy', label: 'Procedure · No conclusions', text: "Mr. Chairman, “useful idiot” and “part of the knowing scheme” are both conclusions. My answer is this: I made a personal error of judgment, but I provided no sensitive information and took part in no smuggling." },
      { justice: 'fischman', label: 'Facts · Three things', text: "Neither. I can show three facts: I gave no one classified information, I took part in no diversion, and I received no personal benefit from the Megaspeed business." }
    ],
    H11: [
      { justice: 'brown', label: 'Responsibility · Not the government', text: "Mr. Chairman, I accept responsibility for my own judgment, but I will not plead guilty for the entire U.S. government, and I will not push the blame onto it. If the committee wants to examine systemic failure, produce every agency’s record." },
      { justice: 'reisner', label: 'System · Rules and execution', text: "I agree part of this is systemic: disclosure rules are unclear, legal advice is inconsistent, and government briefings did not reach the right people. But my personal responsibility cannot be swallowed by a systemic problem." }
    ],
    H12: [
      { justice: 'levy', label: 'Procedure · Write it clearly', text: "Mr. Chairman, thank you. I will return and answer written questions. But please write today’s record clearly: I cooperated and did not refuse to answer." },
      { justice: 'fischman', label: 'Record · No public transcript', text: "Mr. Chairman, I respect the committee. Before I leave I ask one thing: if the committee quotes today’s closed session, say at the same time that there is no public transcript of this meeting." }
    ]
  }
};

const REACTIONS = {
  zh: {
    insult: {
      scott: 'Scott 没有抬高音量。他把笔放下：“证人，你刚才那句话会被记进记录。收回，或者接受主席的裁断。”',
      warren: 'Warren 没有笑：“你越是这样说，越证明问题不在记录里。”',
      himes: 'Himes 合上文件：“That is not an answer. 记录在案。”',
      crawford: 'Crawford 没有抬头：“这个房间不是让你骂人的。记录在案。”',
      default: '被点到名字的议员停了一下：“证人，注意你的用词。记录在案。”'
    },
    contempt: {
      scott: 'Scott 敲了一下槌，声音不重：“你在挑战这个委员会。记录在案。”',
      warren: 'Warren 把文件合上：“这不是辩论，这是藐视。”',
      himes: 'Himes 看着你：“You are testing the chair. That is a mistake.”',
      crawford: 'Crawford 把“contempt”写进记录：“你可以不同意，但不能蔑视程序。”',
      default: '主席敲了一下槌：“记录会显示你刚才的态度。”'
    },
    joke: {
      scott: 'Scott 敲了一下槌：“这不是脱口秀。下一个问题。”',
      warren: 'Warren 的嘴角动了一下，但没有笑：“你还有别的话要说吗？”',
      himes: 'Himes 停了一秒：“记录会显示你刚才的玩笑。”',
      crawford: 'Crawford 没有笑：“SCIF 不是喜剧俱乐部。”',
      default: '旁听席有人笑了一声，随即被主席敲槌压下去。'
    }
  },
  en: {
    insult: {
      scott: 'Scott does not raise his voice. He sets the pen down: “Witness, those words will go into the record. Withdraw them, or accept the chair’s ruling.”',
      warren: 'Warren does not smile: “The more you talk like that, the more you prove the problem is not the record.”',
      himes: 'Himes closes the folder: “That is not an answer. The record will show it.”',
      crawford: 'Crawford does not look up: “This room is not for that language. The record will show it.”',
      default: 'The senator pauses: “Watch your language, witness. The record will show it.”'
    },
    contempt: {
      scott: 'Scott brings the gavel down once, lightly: “You are challenging this committee. The record will show it.”',
      warren: 'Warren closes the file: “That is not debate. That is contempt.”',
      himes: 'Himes looks at you: “You are testing the chair. That is a mistake.”',
      crawford: 'Crawford writes “contempt” into the record: “You may disagree, but you will not show contempt for the process.”',
      default: 'The chair brings the gavel down: “The record will show your attitude.”'
    },
    joke: {
      scott: 'Scott taps the gavel: “This is not a talk show. Next question.”',
      warren: 'Warren’s mouth twitches, but she does not smile: “Do you have anything else to say?”',
      himes: 'Himes pauses: “The record will show the joke.”',
      crawford: 'Crawford does not smile: “The SCIF is not a comedy club.”',
      default: 'Someone in the room laughs, then the chair’s gavel cuts it off.'
    }
  }
};

const KIND_LABELS = {
  zh: { insult: '粗口', joke: '嘲弄', contempt: '挑衅' },
  en: { insult: 'PROFANITY', joke: 'MOCKERY', contempt: 'CONTEMPT' }
};

const LAWYER_REPLY = {
  zh: {
    scott: 'Scott 在记录上划了一下：“记下了。下一幕。”',
    warren: 'Warren 没有抬头：“这不是回答，但先记下。”',
    himes: 'Himes 合上文件：“The record will show that.”',
    crawford: 'Crawford 没有评价：“Recorded. Next.”',
    default: '书记员把这句话记进记录。房间等着下一句。'
  },
  en: {
    scott: 'Scott marks the record: “Noted. Next scene.”',
    warren: 'Warren does not look up: “That is not an answer, but it is recorded.”',
    himes: 'Himes closes the file: “The record will show that.”',
    crawford: 'Crawford does not react: “Recorded. Next.”',
    default: 'The clerk enters the line. The room waits for the next question.'
  }
};

function lawyerReply(id, lang) {
  return LAWYER_REPLY[lang]?.[id] || LAWYER_REPLY[lang]?.default || '';
}

export function lawyerOptions(scene, lang = 'zh') {
  const out = [{
    justice: scene.defaultJustice,
    text: scene.defaultAnswer,
    label: scene.defaultLabel,
    canonical: true
  }];
  const sceneExtras = SCENE_LAWYER[lang]?.[scene.id];
  if (sceneExtras?.length) {
    for (const a of sceneExtras) out.push({ justice: a.justice, text: a.text, label: a.label, canonical: false });
  } else {
    for (const a of scene.alternatives || []) {
      out.push({ justice: a.justice, text: a.text, label: a.label, canonical: false });
    }
  }
  if (out.length < 3) {
    for (const a of CLOSED_LAWYER[lang] || []) {
      if (!out.some((x) => x.justice === a.justice)) out.push({ ...a, canonical: false });
    }
  }
  return out.slice(0, 3);
}

export function innerOptions(scene, hearingId, sceneIndex, lang = 'zh') {
  const pool = INNER[lang]?.[hearingId] || INNER.zh['1204'];
  return ['insult', 'joke', 'contempt'].map((kind, i) => {
    const lines = pool[kind] || [];
    return { kind, text: lines[(sceneIndex * 2 + i) % Math.max(1, lines.length)] || '' };
  });
}

export function kindLabel(kind, lang = 'zh') {
  return KIND_LABELS[lang]?.[kind] || kind;
}

export function makeLawyerBranch(choice, scene, lang = 'zh', hearingId = '1204') {
  return {
    kind: 'lawyer',
    label: choice.label,
    justice: choice.justice,
    text: choice.text,
    warning: null,
    blocks: [
      { type: 'narration', text: hearingId === '1210' ? '书记员把回答敲进记录。SCIF 里没有人接话。' : '旁听席的翻纸声停了一拍。' },
      { type: 'dialogue', speaker: scene.speaker, text: lawyerReply(scene.speaker, lang) }
    ]
  };
}

export function makeInnerBranch(choice, scene, lang = 'zh', hearingId = '1204', warnings = 0) {
  const target = scene.speaker || 'scott';
  const isJoke = choice.kind === 'joke';
  const nextWarnings = isJoke ? warnings : Math.min(5, warnings + 1);
  const warning = isJoke ? null : nextWarnings;
  const reaction = REACTIONS[lang]?.[choice.kind]?.[target] || REACTIONS[lang]?.[choice.kind]?.default || '';
  const closed = hearingId === '1210';
  const blocks = [
    {
      type: 'narration',
      text: isJoke
        ? (closed ? 'SCIF 里没有人笑。书记员停了一秒，继续敲字。' : '旁听席先安静了半秒，然后有人没忍住笑了一声。')
        : (closed ? 'SCIF 里安静了半秒。书记员停下键盘。' : '旁听席先安静了半秒，随后快门声像雨点一样响起来。')
    },
    { type: 'dialogue', speaker: target, text: reaction },
    {
      type: 'narration',
      text: warning >= 5
        ? (lang === 'en'
          ? 'The Sergeant-at-Arms shifts at the door. The full version would clear the room here; the demo keeps going.'
          : 'Sergeant-at-Arms 在门口动了一下。完整版会在这里清场；Demo 仍按剧本继续。')
        : (warning
          ? (lang === 'en' ? `The warning is entered: ${warning}/5.` : `现场警告被记入：${warning}/5。`)
          : (lang === 'en' ? 'No warning is entered. The room moves on.' : '这一次没有累计警告。记录继续。'))
    }
  ];
  return {
    branch: {
      kind: 'inner',
      kindLabel: kindLabel(choice.kind, lang),
      text: choice.text,
      warning,
      blocks
    },
    warnings: nextWarnings
  };
}

export { INNER, KIND_LABELS, CLOSED_LAWYER, REACTIONS, LAWYER_REPLY };
