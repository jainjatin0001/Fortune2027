import type { Lesson } from '../../types';

const sleepTexts = `**Text 1.** For decades, researchers believed that the main purpose of sleep was to let the brain rest after a day of activity. On this view, a sleeping brain is essentially idle, conserving energy until morning.

**Text 2.** Recordings of brain activity tell a different story. During certain stages of sleep, regions involved in memory are as active as they are during waking hours, replaying patterns from the day. Neuroscientist Lena Varga argues that one of sleep's central jobs is to strengthen new memories, work that requires the brain to be busy, not idle.`;

export const lesson: Lesson = {
  slug: 'cross-text-connections',
  title: 'Cross-text connections',
  summary: 'Read two short texts on one topic, pin down each author\'s position, and predict how one would respond to the other.',
  minutes: 14,
  goals: [
    'Summarise the position of each text in one sentence',
    'Name the relationship: agree, disagree, qualify or extend',
    'Answer "how would the author of Text 2 respond" using only what Text 2 says',
  ],
  sections: [
    {
      heading: 'What the question looks like',
      blocks: [
        { type: 'text', text: 'You see two short texts, labelled Text 1 and Text 2, about the same topic. The question is usually: "Based on the texts, how would the author of Text 2 (or a researcher named in Text 2) most likely respond to the claim in Text 1?" Sometimes it asks what the two authors **agree** on.' },
        { type: 'rule', title: 'Read Text 2 as a reply', text: 'Text 2 is almost always written as if it were answering Text 1. Find the specific claim in Text 1 that Text 2 reacts to, then decide what that reaction is.' },
      ],
    },
    {
      heading: 'A four-step method',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Read Text 1 and write its claim in a few words, e.g. "sleep = rest, brain idle".',
            'Read Text 2 and write its claim the same way, e.g. "sleep = busy memory work".',
            'Name the relationship between the two claims using the table below.',
            'Pick the choice that expresses that relationship in Text 2\'s terms. Reject anything Text 2 does not actually say.',
          ],
        },
        {
          type: 'table',
          head: ['Relationship', 'What Text 2 does', 'Typical answer wording'],
          rows: [
            ['Disagree', 'Rejects Text 1\'s claim with new evidence', '"would argue that the claim overlooks ...", "would reject ..."'],
            ['Qualify', 'Accepts the claim, but only partly or only in some cases', '"would agree only in part", "would say it applies only when ..."'],
            ['Extend', 'Accepts the claim and adds a further point or example', '"would agree and add that ..."'],
            ['Agree', 'Reaches the same conclusion, perhaps by a different route', '"would find it consistent with ..."'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Qualify is the most common', text: 'SAT pairs rarely show total agreement or total disagreement. Very often Text 2 says "yes, but": the claim holds in general but misses a condition. Look for words like *only*, *in some cases*, *also* and *more complicated*.' },
      ],
    },
    {
      heading: 'Stay inside the texts',
      blocks: [
        { type: 'text', text: 'The right answer reflects what the authors **say**, not what you think about the topic. Wrong choices often give Text 2 an opinion it never states, make its view stronger than it is, or describe a disagreement about a point neither text raises.' },
      ],
    },
  ],
  examples: [
    {
      passage: sleepTexts,
      prompt: 'Based on the texts, how would Lena Varga (Text 2) most likely respond to the view described in Text 1?',
      choices: [
        'She would argue that the view overlooks evidence that the sleeping brain does important active work.',
        'She would agree that the brain is mostly idle during sleep.',
        'She would argue that people need less sleep than researchers once thought.',
        'She would claim that memory is stored only while people are awake.',
      ],
      steps: [
        'Text 1: sleep is rest, the brain is idle. Text 2: the brain is busy strengthening memories.',
        'Relationship: disagree, with evidence (brain recordings).',
        'B is the opposite. C is about how much sleep people need, which neither text discusses. D contradicts Text 2.',
      ],
      answer: 'She would argue that the view overlooks evidence that the sleeping brain does important active work.',
    },
    {
      passage: `**Text 1.** City trees are often praised for cooling streets in summer. A study of one city found that streets with full tree cover were on average 4 °C cooler in the afternoon than streets with no trees.

**Text 2.** Trees do cool city streets, but the effect depends on water. In a three-year study of a dry city, researchers found that during drought years, when trees closed their leaf pores to save water, the cooling benefit shrank to less than 1 °C.`,
      prompt: 'Based on the texts, how would the author of Text 2 most likely respond to the finding in Text 1?',
      choices: [
        'By rejecting it, since trees do not cool streets.',
        'By noting that the cooling effect may be much smaller when trees lack water.',
        'By arguing that cities should plant more trees than they do now.',
        'By questioning whether the study in Text 1 measured temperature correctly.',
      ],
      steps: [
        'Text 2 opens with agreement ("Trees do cool city streets") and then adds "but": a condition.',
        'Relationship: qualify. The cooling holds, but not fully in drought.',
        'A is too strong. C is advice neither text gives. D attacks the method, which Text 2 never does.',
      ],
      answer: 'By noting that the cooling effect may be much smaller when trees lack water.',
    },
  ],
  traps: [
    'Treating a "yes, but" text as total disagreement.',
    'Choosing a response based on your own view of the topic rather than Text 2.',
    'Picking an answer that is true of Text 2 but does not respond to the specific claim in Text 1.',
    'Mixing up which text says what. Write a short label for each before reading the choices.',
  ],
  quickCheck: [
    {
      passage: `**Text 1.** Historians have long described the town of Merrow as a fishing village whose economy depended almost entirely on the sea.

**Text 2.** Fishing was certainly central to Merrow's economy. Tax records from the 1700s, however, show that nearly a third of its households also earned money weaving wool, a trade earlier histories rarely mention.`,
      question: 'Based on the texts, how would the author of Text 2 most likely respond to the description in Text 1?',
      choices: [
        'It is entirely mistaken, because Merrow never relied on fishing.',
        'It is largely accurate but leaves out an important second source of income.',
        'It is accurate, and nothing needs to be added.',
        'It relies on tax records that are unreliable.',
      ],
      answer: 'It is largely accurate but leaves out an important second source of income.',
      why: 'Text 2 agrees fishing was central ("certainly") but adds weaving, which earlier accounts missed. That is a qualification, not a rejection.',
    },
    {
      passage: `**Text 1.** Some educators argue that handwriting notes helps students remember lectures better than typing, because writing by hand is slower and forces students to summarise.

**Text 2.** In a study of 200 university students, those who typed notes but were told to summarise in their own words remembered as much as those who wrote by hand.`,
      question: 'Which choice best describes how Text 2 relates to the claim in Text 1?',
      choices: [
        'It suggests that summarising, rather than handwriting itself, may be what improves memory.',
        'It shows that typing is always better than handwriting.',
        'It confirms that handwriting is the only way to remember lectures.',
        'It argues that students should stop taking notes.',
      ],
      answer: 'It suggests that summarising, rather than handwriting itself, may be what improves memory.',
      why: 'Text 1 gives summarising as the reason handwriting helps. Text 2 shows typists who summarise do just as well, so the benefit may come from summarising. B and C are too strong; D is never suggested.',
    },
  ],
};
