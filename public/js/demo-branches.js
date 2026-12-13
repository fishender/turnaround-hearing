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
        '我见过更聪明的停车场保安。',
        '你刚才那句话，连我公司的法务实习生都说不出口。',
        '你们问来问去，不就是想让我替你们的失败背锅吗？'
      ],
      joke: [
        '这间屋子没有摄像机，你们还是想演给谁看？',
        '我们可以休会，去问问 Siri 什么叫 GPU。',
        '你们要是把查我的时间拿去查预算，政府可能已经开门了。',
        '这屋里的空调比这个问题更有信息量。'
      ],
      contempt: [
        '你们不是要真相，你们只是要一份能写进竞选广告的 record。',
        '这屋子里最不专业的人，正在问我专不专业。',
        '你们已经决定我有罪了，何必还装程序？',
        '你们连 transcript 都没有，就来问我记不记得。'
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
        'I have met sharper parking attendants.',
        'That question could not get past my company’s legal intern.',
        'You are not looking for answers. You are looking for someone to blame.'
      ],
      joke: [
        'There are no cameras in this room. Who exactly are you performing for?',
        'Let us recess and ask Siri what a GPU is.',
        'If you spent this much time on the budget, the government might be open.',
        'The air conditioning has more information than that question.'
      ],
      contempt: [
        'You do not want the truth. You want a record for a campaign ad.',
        'The least qualified person in this room is asking me about competence.',
        'You have already decided I am guilty. Why pretend this is procedure?',
        'You do not even have a transcript, and you are asking what I remember.'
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
  for (const a of scene.alternatives || []) {
    out.push({ justice: a.justice, text: a.text, label: a.label, canonical: false });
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
