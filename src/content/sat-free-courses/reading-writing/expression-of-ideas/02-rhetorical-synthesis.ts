import type { Lesson } from '../../types';

/** Notes are written one per paragraph so they render as separate lines in the passage box. */
const notes = (...lines: string[]) => ['While researching a topic, a student has taken the following notes:', ...lines.map((l) => `• ${l}`)].join('\n\n');

const fungiNotes = notes(
  'Mycorrhizal fungi grow in and around plant roots.',
  'The fungi pass water and minerals such as phosphorus to the plant.',
  'In return, the plant gives the fungi sugars it makes through photosynthesis.',
  'About 80 percent of land plant species form partnerships with these fungi.',
  'Some studies suggest the fungal networks can link the roots of neighbouring trees.',
);

export const lesson: Lesson = {
  slug: 'rhetorical-synthesis',
  title: 'Rhetorical synthesis from notes',
  summary: 'Use a student\'s notes to build the sentence that achieves one specific goal, ignoring choices that are true but off target.',
  minutes: 14,
  goals: [
    'Read the goal in the question before reading the notes',
    'Turn the goal into a checklist of what the sentence must do',
    'Reject choices that are accurate to the notes but do not meet the goal',
  ],
  sections: [
    {
      heading: 'What the question looks like',
      blocks: [
        { type: 'text', text: 'You see a list of four to six bullet-point notes on a topic, followed by a question like: "The student wants to **emphasise a difference** between the two species. Which choice most effectively uses relevant information from the notes to accomplish this goal?"' },
        { type: 'rule', title: 'The goal is everything', text: 'Every choice is usually accurate to the notes. Only one does what the question asks. So the notes matter much less than the goal: read the question first, and you may barely need the notes at all.' },
      ],
    },
    {
      heading: 'Turn the goal into a checklist',
      blocks: [
        {
          type: 'table',
          head: ['If the goal says ...', 'The right sentence must ...', 'Look for'],
          rows: [
            ['emphasise a **similarity**', 'mention both things and what they share', 'both, also, like, similarly'],
            ['emphasise a **difference**', 'mention both things and how they differ', 'while, whereas, but, unlike'],
            ['introduce X to an **unfamiliar audience**', 'say what X is, briefly explaining it', 'a definition or description: "X, a ..."'],
            ['present the study\'s **aim** or **method**', 'say what researchers set out to learn, or how', 'to determine, set out to, by measuring'],
            ['present the study\'s **findings** or **conclusion**', 'say what was found', 'found that, showed that, concluded'],
            ['give an **example** of X', 'name one specific case of X', 'a specific name, place or work'],
            ['make a **generalisation**', 'state a broad point, without one specific case', 'many, most, generally'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Audience matters', text: 'If the audience is "already familiar" with something, the sentence should **not** waste words explaining it. If the audience is "unfamiliar", it **must** explain it. This one word in the question often decides between two choices.' },
      ],
    },
    {
      heading: 'A three-step method',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Read the question and underline the goal. Write the checklist: e.g. "both species + a difference".',
            'Test each choice against the checklist only. Cross out any that miss a part.',
            'If two remain, pick the one that meets the goal most **directly**, without adding unrelated facts.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      passage: fungiNotes,
      prompt: 'The student wants to explain the exchange between the fungi and the plants to an audience unfamiliar with mycorrhizal fungi. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
      choices: [
        'About 80 percent of land plant species form partnerships with mycorrhizal fungi.',
        'Mycorrhizal fungi, which grow in and around plant roots, supply plants with water and minerals and receive sugars from the plants in return.',
        'Some studies suggest that mycorrhizal fungi can link the roots of neighbouring trees.',
        'Plants make sugars through photosynthesis.',
      ],
      steps: [
        'Checklist: (1) say what the fungi are, since the audience is unfamiliar; (2) describe the exchange in both directions.',
        'A gives how common they are, not the exchange. C is about networks. D mentions only one side and not the fungi.',
        'B defines the fungi ("which grow in and around plant roots") and gives both halves of the exchange.',
      ],
      answer: 'Mycorrhizal fungi, which grow in and around plant roots, supply plants with water and minerals and receive sugars from the plants in return.',
    },
    {
      passage: notes(
        'The Atacama Desert in Chile receives an average of about 15 mm of rain per year.',
        'The Sahara Desert receives an average of about 75 mm of rain per year.',
        'The Atacama is a cool coastal desert; average temperatures are mild.',
        'The Sahara is a hot desert; summer temperatures often exceed 40 °C.',
        'Both deserts are home to plants adapted to very little water.',
      ),
      prompt: 'The student wants to emphasise a difference in temperature between the two deserts. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
      choices: [
        'The Atacama receives about 15 mm of rain per year, while the Sahara receives about 75 mm.',
        'Both the Atacama and the Sahara are home to plants adapted to very little water.',
        'While the Atacama is a cool coastal desert with mild temperatures, the Sahara is a hot desert where summer temperatures often exceed 40 °C.',
        'The Sahara is a hot desert where summer temperatures often exceed 40 °C.',
      ],
      steps: [
        'Checklist: both deserts + a difference + about temperature.',
        'A is a difference, but in rainfall. B is a similarity. D mentions only one desert.',
        'C names both deserts and contrasts their temperatures with "while".',
      ],
      answer: 'While the Atacama is a cool coastal desert with mild temperatures, the Sahara is a hot desert where summer temperatures often exceed 40 °C.',
    },
  ],
  traps: [
    'Choosing the most detailed or impressive-sounding choice instead of the one that meets the goal.',
    'Meeting half the goal: a difference that is about the wrong feature, or a comparison that mentions only one item.',
    'Ignoring the audience: explaining what the audience already knows, or not explaining what it does not.',
    'Choosing a specific example when the goal asks for a general statement, or the reverse.',
  ],
  quickCheck: [
    {
      passage: notes(
        'Researchers at a university wanted to know whether background music affects how quickly people solve puzzles.',
        'They gave 120 volunteers the same set of puzzles.',
        'Half worked in silence and half worked with instrumental music playing.',
        'The group with music solved the puzzles 8 percent more slowly on average.',
      ),
      question: 'The student wants to present the study\'s findings. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
      choices: [
        'Researchers wanted to know whether background music affects puzzle-solving speed.',
        'The study gave 120 volunteers the same set of puzzles.',
        'In the study, volunteers who worked with instrumental music solved puzzles about 8 percent more slowly than those who worked in silence.',
        'Half of the volunteers worked in silence.',
      ],
      answer: 'In the study, volunteers who worked with instrumental music solved puzzles about 8 percent more slowly than those who worked in silence.',
      why: 'Findings mean the result. A is the aim, and B and D are parts of the method.',
    },
    {
      passage: fungiNotes,
      question: 'The student wants to emphasise how widespread partnerships with mycorrhizal fungi are. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
      choices: [
        'Mycorrhizal fungi pass phosphorus to plants.',
        'Roughly four out of five land plant species form partnerships with mycorrhizal fungi.',
        'Fungal networks may link the roots of neighbouring trees.',
        'Plants give mycorrhizal fungi sugars.',
      ],
      answer: 'Roughly four out of five land plant species form partnerships with mycorrhizal fungi.',
      why: '"Widespread" is about how common the partnerships are, and 80 percent is four out of five. The other choices describe what the fungi do, not how common they are.',
    },
  ],
};
