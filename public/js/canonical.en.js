/* English canonical replay. Mirrors canonical.js scene-for-scene. */

export const CANONICAL_META_EN = {
  id: 'canonical-2026-12-04-en-v1',
  title: 'December 4 · Record Replay',
  note: 'Default path assembled from the public hearing and the December 4 transcript. English dialogue is the primary text.'
};

export const CANONICAL_SCENES_EN = [
  {
    id: 'C01', beatIndex: 0, speaker: 'scott',
    question: [
      { type: 'narration', text: 'December 4, 2026. Hart 216. The clerk sets the House closed-door transcript on the corner of the table, still warm from the copier. Tim Scott brings the gavel down once.' },
      { type: 'dialogue', speaker: 'scott', text: 'The record will show that the House has released the December 1 closed-door interview. Nearly twelve hours. 138 times, “I do not recall”; 122 times, “I don’t know.” Mr. Huang, on December 3 you told the Senate you did not believe Alice Huang ever had unmonitored access to your devices. In the transcript, you say you believe you fell asleep in a room with her in Shanghai in 2024, with your devices present. Do you want to correct that?' }
    ],
    defaultJustice: 'reisner',
    defaultLabel: 'On the record · Correct the devices',
    defaultAnswer: 'Chairman, I need to correct the record. On December 3 I said “I do not believe so.” The transcript says that in Shanghai in 2024, I fell asleep in a room with her and my devices were present. I do not believe she accessed them, but I should have been more careful.',
    alternatives: [
      { justice: 'levy', text: 'Chairman, before I answer, have the clerk read the S-02 passage about the Shanghai meeting into the record. I will correct only what the document says.', label: 'Procedure · Read the record' },
      { justice: 'brown', text: 'Chairman, before I answer: when the devices were out of my sight, who was responsible for supervising them? Who approved that arrangement?', label: 'Rights · Who supervised' }
    ],
    files: ['F_CLOSED', 'F_DEVICES', 'F_MAST'], stateDelta: { momentum: 0, fidelity: 0 }
  },
  {
    id: 'C02', beatIndex: 1, speaker: 'warren',
    question: [
      { type: 'narration', text: 'Warren does not look at her notes. She turns S-02 to the line about Shanghai and presses a finger to the corner of the page.' },
      { type: 'dialogue', speaker: 'warren', text: 'Mr. Huang, on December 3 you said “I do not believe so.” In the transcript, you say you believe you fell asleep in a room with her in Shanghai in 2024, with your devices present. While you were asleep, could the devices have been accessed? Why are you so sure they were not?' }
    ],
    defaultJustice: 'fischman',
    defaultLabel: 'On the record · No guess at acts',
    defaultAnswer: 'I don’t recall every movement in that room. But I can tell the committee that the devices were turned over to the company for forensics. I did not provide her with sensitive or classified information.',
    alternatives: [
      { justice: 'levy', text: 'I will answer one question: the devices were turned over to the company for forensics. I will not guess what happened while I was asleep.', label: 'Procedure · Narrow it' },
      { justice: 'brown', text: 'Before I answer: when the devices were out of my sight, who was supervising? Who bears the consequences?', label: 'Rights · Accountability' }
    ],
    files: ['F_DEVICES'], stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C03', beatIndex: 2, speaker: 'cortez',
    question: [
      { type: 'narration', text: 'Cortez Masto turns the security-clearance questionnaire toward the witness. The foreign-contacts box is blank.' },
      { type: 'dialogue', speaker: 'cortez', text: 'Mr. Huang, you admit the relationship. Why is this box blank? Did your lawyers know about your security clearance? Did they tell you that you did not have to disclose?' }
    ],
    defaultJustice: 'levy',
    defaultLabel: 'On the record · Lawyers advised',
    defaultAnswer: 'My attorneys gave me that advice, ma’am. They told me the relationship did not need to be listed in the foreign-contacts box.',
    alternatives: [
      { justice: 'brown', text: 'Before I answer: who knew about the relationship, who had a duty to report it, and who was being protected?', label: 'Rights · The chain' },
      { justice: 'reisner', text: 'I accept that my lawyers advised me. Narrow the question to this: did I personally believe I had a duty to disclose?', label: 'Pragmatic · Narrow it' }
    ],
    files: ['F_SECFORM'], stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C04', beatIndex: 2, speaker: 'cramer',
    question: [
      { type: 'narration', text: 'Cramer turns a page and looks up at the witness.' },
      { type: 'dialogue', speaker: 'cramer', text: 'Mr. Huang, do you still hold a security clearance?' }
    ],
    defaultJustice: 'levy',
    defaultLabel: 'On the record · Not sure',
    defaultAnswer: 'I’m not sure, sir. I need to check.',
    alternatives: [
      { justice: 'haag', text: 'Chairman, I ask the committee to identify the specific regulation that imposes the disclosure duty. I need the text before I can answer whether it was violated.', label: 'Text · Legal authority' },
      { justice: 'fischman', text: 'I will answer on a timeline: when I last held a clearance, and when it expired.', label: 'Facts · Timeline' }
    ],
    files: ['F_CLEARANCE'], stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C05', beatIndex: 2, speaker: 'warren',
    question: [
      { type: 'narration', text: 'Warren turns to page S-01 of the closed-door transcript and finds a phone log.' },
      { type: 'dialogue', speaker: 'warren', text: 'When Alice Huang was detained in Singapore, she called you. Did you take the call? Why didn’t you tell the committee?' }
    ],
    defaultJustice: 'fischman',
    defaultLabel: 'On the record · The call',
    defaultAnswer: 'She called me because she wanted to. She asked why she was being held. I called Tim Teter, and he called Commerce to ask. I did not provide her with any information.',
    alternatives: [
      { justice: 'brown', text: 'Before I answer: who had a duty to report this contact, and who was being protected?', label: 'Rights · Duty to report' },
      { justice: 'levy', text: 'I will answer only what I did: she called, I contacted Tim Teter, and he contacted Commerce.', label: 'Procedure · Only actions' }
    ],
    files: ['F_INTEL'], stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C06', beatIndex: 3, speaker: 'rounds',
    question: [
      { type: 'narration', text: 'Rounds slides a timeline across the table, three dates circled in yellow marker.' },
      { type: 'dialogue', speaker: 'rounds', text: 'Help me understand the timeline. You put Megaspeed on the no-sell list in June 2025. When did you know it might be diverting chips? And why, in May 2025, were you still having dinner with Alice Huang in Taipei?' }
    ],
    defaultJustice: 'fischman',
    defaultLabel: 'On the record · Timeline',
    defaultAnswer: 'I would be guessing, sir, but around 2025. We investigated Megaspeed in 2024; they refused to let us inspect the boxes; we stopped sales. The May 2025 dinner was a public setting. I did not discuss a deal with her.',
    alternatives: [
      { justice: 'levy', text: 'I will give dates, not guesses: the 2024 inquiry, the June 2025 cutoff, the May 2025 dinner.', label: 'Procedure · Dates only' },
      { justice: 'reisner', text: 'I accept the dinner. Narrow the question to whether I discussed a deal with her.', label: 'Pragmatic · Narrow it' }
    ],
    files: ['F_CUTOFF', 'F_CLOSED'], stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C07', beatIndex: 3, speaker: 'rounds',
    question: [
      { type: 'narration', text: 'Rounds places the FT clipping beside NVIDIA’s quarterly table.' },
      { type: 'dialogue', speaker: 'rounds', text: 'You invoiced 22 percent of quarterly revenue to Singapore, about 7.8 billion dollars. But local compute demand in Singapore is far lower. Where did that money buy compute?' }
    ],
    defaultJustice: 'reisner',
    defaultLabel: 'On the record · Regional billing',
    defaultAnswer: 'Singapore is our regional billing and invoicing center. Contracts are signed there; compute is deployed across the Asia-Pacific. That is a standard commercial structure. But let me be clear: I do not believe Megaspeed diverted chips to China. We cut them off and reported to the government.',
    alternatives: [
      { justice: 'haag', text: 'Chairman, I ask the committee to identify the export-control authority. Enforcement belongs to Commerce; where is the boundary of a company’s reporting duty?', label: 'Text · Legal authority' },
      { justice: 'brown', text: 'I want to bring this to actual people: who ultimately benefited, who bore the risk, and who was kept in the dark?', label: 'Rights · Actual people' }
    ],
    files: ['F_SINGAPORE', 'F_Q3'], stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C08', beatIndex: 4, speaker: 'banks',
    question: [
      { type: 'narration', text: 'Banks caps his pen and looks up, speaking slowly, like a briefing officer.' },
      { type: 'dialogue', speaker: 'banks', text: 'Let me be blunt. Your chips ended up in the hands of our biggest adversary. Your recklessness made that happen. You now tell this committee that you cut off a company you should have cut off long ago. What does that sound like?' }
    ],
    defaultJustice: 'reisner',
    defaultLabel: 'On the record · Admit smuggling',
    defaultAnswer: 'Regretfully, I do believe that computers are being smuggled with our chips in it. But NVIDIA did not participate. We cut off Megaspeed and reported to the government.',
    alternatives: [
      { justice: 'levy', text: 'I accept that smuggling exists, but do not write “NVIDIA participated” into the record. I will answer only from the document.', label: 'Procedure · Separate facts' },
      { justice: 'brown', text: 'Before I answer: who was harmed, who is responsible, and who was supposed to supervise?', label: 'Rights · Accountability' }
    ],
    files: ['F_SMUGGLE'], stateDelta: { momentum: -2, fidelity: 0 }
  },
  {
    id: 'C09', beatIndex: 5, speaker: 'ricketts',
    question: [
      { type: 'narration', text: 'Ricketts sets the board statement beside the Truth Social post.' },
      { type: 'dialogue', speaker: 'ricketts', text: 'I have to tell you, you don’t have credibility here. I don’t believe a single word you say. On November 17 the board said it did not plan to bring you back. On November 22 the president posted. On November 23 you were back. What happened in those six days?' }
    ],
    defaultJustice: 'levy',
    defaultLabel: 'On the record · No deal',
    defaultAnswer: 'The board conducted an independent review over those six days. They reviewed the investigation and decided to bring me back. I made no deal with the president.',
    alternatives: [
      { justice: 'brown', text: 'I want to know: in those six days, who called whom first, and who benefited from my return?', label: 'Rights · Who benefited' },
      { justice: 'reisner', text: 'I accept the timeline. Separate the “deal” question from the “independent review” question.', label: 'Pragmatic · Separate them' }
    ],
    files: ['F_RESIGN', 'F_BOARD', 'F_TRUMP'], stateDelta: { momentum: -2, fidelity: 0 }
  },
  {
    id: 'C10', beatIndex: 5, speaker: 'warnock',
    question: [
      { type: 'narration', text: 'Warnock places the White House call log on the table and looks up.' },
      { type: 'dialogue', speaker: 'warnock', text: 'In the eleven days you were out of the company, the president called you twice and the vice president once. What did they say? What did you give them in return?' }
    ],
    defaultJustice: 'levy',
    defaultLabel: 'On the record · Family call',
    defaultAnswer: 'The president called me to ask about my family. He said he would be delighted if I came back. I promised him nothing. No deal, sir.',
    alternatives: [
      { justice: 'fischman', text: 'I will answer on a timeline: which day the president called, which day the vice president called, and who was present.', label: 'Facts · Timeline' },
      { justice: 'brown', text: 'I want to know who first raised my return, and who paid the price.', label: 'Rights · Who paid' }
    ],
    files: ['F_TRUMP'], stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C11', beatIndex: 5, speaker: 'kennedy',
    question: [
      { type: 'narration', text: 'Kennedy leans back and speaks slowly, a small, unsettling smile at the corner of his mouth.' },
      { type: 'dialogue', speaker: 'kennedy', text: 'Mr. Huang, you say you knew Megaspeed was a problem in 2024, you were still dining with them in 2025, and you only cut them off in June 2025. You want us to believe you’re this naive? I don’t mean any disrespect, but do you think Elvis is still alive?' }
    ],
    defaultJustice: 'levy',
    defaultLabel: 'On the record · Not naive',
    defaultAnswer: 'Senator, I don’t think I’m naive. I saw the problem, and we acted. As for Elvis, I don’t know, sir.',
    alternatives: [
      { justice: 'reisner', text: 'Senator, if I told you Elvis was alive, you would not believe me either. What I can answer is this: I knew Megaspeed was a problem in 2024, the May 2025 dinner was public, and we cut the company off in June 2025.', label: 'Pragmatic · Defuse it, then the timeline' },
      { justice: 'fischman', text: 'I will not guess about Elvis. I will give dates: 2024, 2025, 2026.', label: 'Facts · Dates only' }
    ],
    files: ['F_CUTOFF'], stateDelta: { momentum: -1, fidelity: 0 }
  },
  {
    id: 'C12', beatIndex: 5, speaker: 'warren',
    question: [
      { type: 'narration', text: 'Warren turns to the last page. Scott sets the gavel down without striking it.' },
      { type: 'dialogue', speaker: 'warren', text: 'One last question. Has anyone from the Justice Department, the FBI, or Homeland Security questioned you about chip smuggling? Is NVIDIA under investigation?' }
    ],
    defaultJustice: 'fischman',
    defaultLabel: 'On the record · Not that I recall',
    defaultAnswer: 'Not that I recall, ma’am. But NVIDIA is cooperating with the investigations and conducting its own.',
    alternatives: [
      { justice: 'levy', text: 'I will answer only for myself: not that I recall. I will not draw conclusions for the company.', label: 'Procedure · Only myself' },
      { justice: 'brown', text: 'I ask that the investigation records be entered, and then I will answer who was protected and who was kept in the dark.', label: 'Rights · Enter the record' }
    ],
    files: ['F_NVIDIA'], stateDelta: { momentum: -1, fidelity: 0 }
  }
];

export const CANONICAL_ENDING_EN = {
  blocks: [
    { type: 'narration', text: 'Warren closes the file. The gallery goes quiet except for camera shutters and the hum of the air vents. Scott picks up the gavel.' },
    { type: 'dialogue', speaker: 'scott', text: 'The record will remain open. The chair will consult the committee about bringing Commerce Secretary Lutnick back to testify. This hearing is adjourned.' },
    { type: 'narration', text: 'The gavel falls. The clerk closes the record. Jensen Huang stands and does not look at the cameras. A few minutes of adjournment are enough to put a crack in the words “fully credible.”' }
  ],
  ending: {
    headline: 'Alternate session adjourned: Huang denies a deal; Lutnick hearing pending',
    body: 'This is an alternate-history December 4 session, not a real hearing. It ends with Huang denying a trade of his resignation for presidential intervention; he acknowledges that in Shanghai in 2024 his devices were in the room with Alice Huang, and that chip smuggling is occurring. In the real world, December 4 was the transcript-release day; Lutnick testified before the Senate Banking Committee on December 17.',
    outcome: 'Record replay · A trial without a verdict'
  }
};

export const CONTEMPT_ENDING_EN = {
  blocks: [
    { type: 'narration', text: 'Scott raises the gavel, holds it for half a second, and brings it down. This time he does not look at the witness; he looks at the door. Two Senate Sergeant-at-Arms enter from the side, their steps almost silent on the carpet.' },
    { type: 'dialogue', speaker: 'scott', text: 'The witness has been warned five times. The record will show it. Sergeant at Arms, remove the witness from the chamber. The committee will proceed to a contempt of Congress vote. The hearing is suspended.' },
    { type: 'narration', text: 'No one in the gallery speaks. Cameras come down as Jensen Huang rises. The clerk writes the last line in the record: five warnings, one removal. The hearing has no verdict—but this time, the record itself is the verdict.' }
  ],
  ending: {
    headline: 'Witness removed: committee opens contempt proceedings',
    body: 'After five warnings for outbursts, Jensen Huang is removed from Hart 216 by the Senate Sergeant-at-Arms. Chairman Scott puts the warnings in the record and opens a contempt of Congress proceeding. The NVIDIA board calls an emergency meeting. The question is no longer whether he told the truth—it is whether he will return to the witness table at all.',
    outcome: 'Free branch · Contempt of Congress'
  }
};
