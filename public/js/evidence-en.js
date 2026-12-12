// English bodies for the documents the player can open from the file shelf.
// Kept beside the Chinese source in data.js so the bilingual UI does not have
// to translate at runtime. Facts and dates mirror the Chinese document.
export const EVIDENCE_DETAIL_EN = {
  DEVICES:
    'December 3, Senate hearing: Huang was asked whether Alice Huang had ever had unmonitored access to his devices. He answered, “I do not believe so.”\n\nDecember 4, House closed-door transcript: pressed on whether he had ever fallen asleep in a room with her while his devices were present, he said he believed that had happened in Shanghai in 2024. The record does not say he confirmed she looked at the devices. The dispute is whether his public answer was too categorical.\n\nHuang later said he “should have been more careful,” and that the phone and laptop had been handed over to the company.',

  SEC_FORM:
    'Senator Catherine Cortez Masto asked: your lawyers knew you held a security clearance and told you that you did not need to comply with the disclosure obligation attached to it, correct?\n\nHuang answered: “My attorneys gave me that advice, ma’am.”\n\nA clearance is not a one-time honor; it is a continuing obligation. Foreign contacts, close relationships, and contacts that a foreign intelligence service could exploit are normally reportable. Advice of counsel can explain why he did not disclose the relationship. It does not automatically waive the obligation.',

  CLOSED_TRANSCRIPT:
    'The closed-door interview ran nearly twelve hours. According to the transcript released afterward, Huang said “I do not recall” 138 times and “I don’t know” 122 times while answering key questions.\n\nAfter an early run of “I don’t recall,” an investigator asked: “Mr. Huang, do you have a memory disorder?”\n\nThe transcript is the key to the whole hearing. It does not prove Huang lied. It turns “I don’t remember” from an answer into a strategy.',

  INTEL_TIMELINE:
    'Fall 2025: U.S. intelligence indicated that Huang was in an extramarital relationship with a woman believed to work for Chinese intelligence. President Trump was briefed but took no action.\n\nMay 12, 2026: Secretary of State Marco Rubio briefed Trump again aboard Air Force One.\n\nOctober 29, 2026: The New York Times reported the “close relationship” between Huang and Alice Huang.\n\nOctober 31, 2026: The Wall Street Journal reported that U.S., Singaporean, and Taiwanese intelligence officials believed Alice Huang might be a Chinese spy.\n\nNovember 9, 2026: China’s Foreign Ministry called the allegations “completely groundless and pure slander.”\n\nWhat this timeline proves is when the U.S. government knew — not when Huang knew. It cannot, by itself, prove that Huang knew she was a spy all along.',

  MEGASPEED_CUTOFF:
    'Huang testified that NVIDIA began investigating Megaspeed in 2024. “We sent people to their data center. At one point, they did not want us to inspect the boxes.”\n\nAccording to public reporting by CBC, Zee News and others, NVIDIA stopped selling to Megaspeed after the inspection. The Trump administration later placed Megaspeed on a blacklist.\n\nThis proves NVIDIA took action. It does not prove the action was early or thorough enough. It rebuts “you did nothing,” not “NVIDIA is entirely innocent.”',

  SINGAPORE_REVENUE:
    'According to the Financial Times and DigitalToday, NVIDIA once billed about 22% of its quarterly revenue to Singapore — roughly $7.8 billion — while Singapore’s actual AI data-center capacity was far smaller than that figure implied.\n\nThe gap between the billing location and the place of deployment is the core of the transshipment inquiry. After cutting off Megaspeed, NVIDIA stopped disclosing the Singapore revenue breakdown. Quarterly revenue reached $104 billion.\n\nHuang’s defense is that Singapore is a regional billing hub: customers buy there and deploy elsewhere. But the gap between “real demand” and “billing address” needs an explanation.',

  SMUGGLING_QUOTE:
    'Senator Mike Rounds pressed Huang on when NVIDIA realized its chips might be smuggled. Huang said it was probably around 2025, during “all those investigations.”\n\nThen he said the line that would be quoted again and again: “Regretfully, I do believe that computers are being smuggled with our chips in it.”\n\nThe sentence is not a confession. It acknowledges that criminals divert the product, not that the company participated in smuggling. But in a political hearing, one “yes, it is happening” can destroy a “zero risk” public-relations narrative.',

  BOARD_REVERSAL:
    'November 17, 2026: NVIDIA board chairman Harvey C. Jones said on the earnings call that the board “does not intend to reinstate” Huang.\n\nNovember 22, 2026: Trump posted on Truth Social that he hoped the board would rehire Huang, calling it “the best thing for the Company, and also, for the U.S.A.”\n\nNovember 23, 2026: the NVIDIA board announced that Huang would return as president, CEO, and director, “effective immediately.”\n\nSix days, one public pressure campaign, one 180-degree reversal. The board called it an independent judgment; critics called it political interference. Either way, the timeline itself is a large question mark.',

  TRUMP_POST:
    'On November 22, 2026, Trump posted on Truth Social: “I hope the Board of Nvidia rehires Jensen Huang. It would be the best thing for the Company, and also, for the U.S.A. President DONALD J. TRUMP.”\n\nOne day later, the board announced Huang’s reinstatement.\n\nTrump later told CNBC that he had “made the deal” with the board. He also called Huang the “Babe Ruth” of chips and said, “I saw nothing criminal.”\n\nThe post does not prove a legal quid pro quo. It does prove that a president publicly intervened in the appointment of a company’s CEO.',

  RESIGN_LETTER:
    'November 12, 2026: NVIDIA announced that Huang had resigned as CEO. CFO Colette Kress became interim CEO.\n\nNovember 17, 2026: Huang issued a statement acknowledging that he had “not met NVIDIA’s standards for everyone,” while saying that if the board believed his return was in the best interest of shareholders, employees, the company, and the United States, he “would be honored to answer these calls and return as CEO.”\n\nThat is not entirely consistent with his later testimony that he “never asked to return.” A public offer is not a private request, but it shows he wanted to come back.',

  H200_TIMELINE:
    'On December 8, 2025, Trump announced a major policy change: NVIDIA would be allowed to sell H200 AI chips to China, with the U.S. government taking 25% of the sales revenue.\n\nIn November 2026, Huang resigned over the relationship with Alice Huang and the national-security controversy, then returned after public pressure from Trump.\n\nTo tie those two events into a “25% cut for reinstatement” quid pro quo leaves a gap of nearly a year. That does not mean they are unrelated. It means the charge of an explicit quid pro quo needs more than one timeline.',

  SECURITY_CLEARANCE:
    'Senator Kevin Cramer asked Huang whether he still held a security clearance. Huang answered: “I’m not sure, sir.”\n\nLater, under questioning from Catherine Cortez Masto, he confirmed that he had held a clearance in the past and acknowledged that, on his lawyers’ advice, he had not disclosed the relationship with Alice Huang.\n\nThe man who runs the world’s most important AI chip company was not sure whether he still held a U.S. security clearance. The sentence is its own metaphor for the hearing.',

  OPENING_STATEMENT:
    'Before the hearing began, Huang’s written opening statement said plainly that he had never provided sensitive or confidential information to Alice Huang.\n\nThat is not the same claim as “she never touched my devices.” It is narrower and more testable: was any document, dataset, roadmap, or customer information passed to her?\n\nIf investigators cannot prove a transfer, Huang’s “personal mistake, no national-security harm” narrative survives. If he is contradicted on this sentence, the whole defense collapses.',

  NVIDIA_STATEMENT:
    'On November 8, 2026, the NVIDIA board announced an independent investigation into the allegation that Huang had been “the target of a foreign intelligence operation.”\n\nThe board said there was currently “no reason to believe that either national security or NVIDIA secrets were compromised,” while the investigation would review all available information.\n\nThat wording matters: it is not “nothing happened,” but “no reason to believe so far.” In the game it is both Huang’s shield and a deliberately vague statement that can be pressed.',

  MAST_LETTER:
    'On November 10, 2026, Republican Representative Brian Mast, chairman of the House Foreign Affairs Committee, told ABC News that if Huang did not respond to a request from several Republican lawmakers for a closed briefing on the “relationship with a suspected Chinese spy,” he was prepared to issue a subpoena.\n\nOn November 12, Huang resigned as CEO.\n\nThe record shows congressional pressure escalating before the resignation. It does not prove the resignation was forced, but it does show that Huang was facing more than an ordinary public-relations crisis.',

  Q3_REVENUE:
    'NVIDIA’s quarterly revenue reached $104 billion, with a market value approaching $4 trillion. It is the core supplier of global AI infrastructure.\n\nThe number has two meanings in the hearing:\n\nFirst, NVIDIA is too large to be reviewed by the standards applied to an ordinary company.\n\nSecond, NVIDIA is too important to be destroyed by a political storm.\n\nHuang’s entire defense strategy lives between those two meanings.'
};

// One-line card summaries for the file shelf. These are deliberately shorter
// than the document bodies and preserve the same verified facts.
export const EVIDENCE_SUMMARY_EN = {
  DEVICES:
    'On Dec 3 Huang said he did not believe she had unmonitored access. In the Dec 4 closed-door record he said he believed he had slept in a Shanghai room with her and his devices in 2024.',
  SEC_FORM:
    'Clearance holders must report close foreign contacts. Huang admitted he followed his lawyers’ advice not to disclose the relationship with Alice Huang.',
  CLOSED_TRANSCRIPT:
    'In a nearly 12-hour closed interview, Huang said “I do not recall” 138 times and “I don’t know” 122 times. An investigator asked whether he had a memory disorder.',
  INTEL_TIMELINE:
    'U.S. intelligence suspicions about Alice Huang were reported to Trump in fall 2025 and again in May 2026. Public reporting says Huang did not learn of them until late October 2026.',
  MEGASPEED_CUTOFF:
    'NVIDIA investigated Megaspeed in 2024 and stopped selling after it was refused a look at the boxes. The Trump administration later blacklisted Megaspeed.',
  SINGAPORE_REVENUE:
    'NVIDIA once billed about 22% of quarterly revenue (roughly $7.8B) to Singapore, far above local compute demand. It stopped disclosing the Singapore breakdown after cutting off Megaspeed.',
  SMUGGLING_QUOTE:
    'Huang conceded: “Regretfully, I do believe that computers are being smuggled with our chips in it.” The line qualifies his long-standing denial of smuggling.',
  BOARD_REVERSAL:
    'Nov 17: the board said it did not intend to reinstate Huang. Nov 22: Trump posted in his favor. Nov 23: the board reinstated him immediately.',
  TRUMP_POST:
    'Trump publicly urged the NVIDIA board to rehire Huang, then told CNBC he had “made the deal” with the board.',
  RESIGN_LETTER:
    'Huang resigned Nov 12 and said Nov 17 he “would be honored” to return as CEO if the board asked. Later he said he never asked to return.',
  H200_TIMELINE:
    'In Dec 2025 Trump allowed H200 sales to China with a 25% government cut — nearly a year before the 2026 resignation and reinstatement.',
  SECURITY_CLEARANCE:
    'Asked whether he still held a security clearance, Huang said: “I’m not sure, sir.”',
  OPENING_STATEMENT:
    'Huang’s written opening statement said he never provided sensitive or confidential information to Alice Huang. It is his core defense.',
  NVIDIA_STATEMENT:
    'The board opened an independent investigation and said there was “no reason to believe” national security or NVIDIA secrets were compromised.',
  MAST_LETTER:
    'House Foreign Affairs Chairman Brian Mast said he was prepared to subpoena Huang for a closed briefing. Two days later, Huang resigned.',
  Q3_REVENUE:
    'NVIDIA’s quarterly revenue reached $104B and its market value approached $4T, which is why one hearing could move global markets.'
};
