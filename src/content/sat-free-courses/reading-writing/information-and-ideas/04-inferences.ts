import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'inferences',
  title: 'Inferences',
  summary: 'Complete a text with the conclusion that must follow from it, using its logic, not your guesses.',
  minutes: 14,
  goals: [
    'Follow the chain of reasoning in a short text to its conclusion',
    'Choose what must be true, not what might be true',
    'Use contrast and cause words to predict the ending',
  ],
  sections: [
    {
      heading: 'What an inference question is',
      blocks: [
        { type: 'text', text: 'Inference questions end the text with a blank and ask: "Which choice most logically completes the text?" The answer is the conclusion that the earlier sentences **force**, the way a good detective\'s conclusion follows from the clues.' },
        { type: 'rule', title: 'Must be true, not could be true', text: 'Wrong answers are often reasonable ideas that the text never establishes. If you need an extra assumption to get from the text to the answer, it is too far.' },
      ],
    },
    {
      heading: 'Follow the logic words',
      blocks: [
        {
          type: 'table',
          head: ['Word in the text', 'What the ending will do'],
          rows: [
            ['however, but, yet, although', 'Go against the expectation set up earlier'],
            ['because, since, so, therefore', 'Give a cause or a result'],
            ['similarly, likewise', 'Extend the same pattern'],
            ['this suggests that', 'State the conclusion the evidence points to'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Predict, then match', text: 'Cover the choices and finish the sentence yourself in a few words. Then pick the choice closest to your prediction, checking that it does not claim more than the text supports.' },
      ],
    },
  ],
  examples: [
    {
      passage: `At a coastal site occupied about 9,000 years ago, archaeologists found dozens of grinding stones. Such stones are often linked to grain, but no grain remains were found anywhere at the site. Chemical residue on the stones, however, closely matches that of acorns, which grew in large numbers nearby. This suggests that ______`,
      prompt: 'Which choice most logically completes the text?',
      choices: [
        'the people at the site farmed grain on a large scale.',
        'the people at the site used the stones to process acorns rather than grain.',
        'acorns were more nutritious than grain.',
        'the site was abandoned because acorns became scarce.',
      ],
      steps: [
        'Clues: no grain at all, residue matches acorns, acorns were plentiful.',
        'Conclusion forced by those clues: the stones were used for acorns.',
        'A contradicts the text; C and D bring in ideas the text never mentions.',
      ],
      answer: 'the people at the site used the stones to process acorns rather than grain.',
    },
    {
      passage: `Most species of tetra fish rely on sight to find food and avoid predators. One species, however, lives only in pitch-dark underground caves and has no functioning eyes. Since it still finds food successfully, it must ______`,
      prompt: 'Which choice most logically completes the text?',
      choices: [
        'rely on senses other than sight to locate food.',
        'see better than other tetras.',
        'leave the caves at night to hunt.',
        'have fewer predators than other tetras.',
      ],
      steps: ['It has no working eyes, yet finds food.', 'So it must use some other sense. B contradicts the text; C and D are not supported.'],
      answer: 'rely on senses other than sight to locate food.',
    },
  ],
  traps: [
    'Choosing an answer that is true in the real world but not supported by the text.',
    'Choosing an answer that goes one step too far ("always", "the only reason").',
    'Ignoring a contrast word such as "however" that reverses the expected ending.',
  ],
  quickCheck: [
    {
      passage: `A library extended its weekday hours until 10 p.m. for one month. During that month, evening visits rose sharply, but almost all of the new evening visitors were people who had already been using the library during the day. The extension therefore ______`,
      question: 'Which choice most logically completes the text?',
      choices: [
        'attracted many people who had never used the library before.',
        'mostly shifted existing visitors to later times rather than bringing in new ones.',
        'reduced the total number of visits.',
        'should be made permanent.',
      ],
      answer: 'mostly shifted existing visitors to later times rather than bringing in new ones.',
      why: 'The new evening visitors were people who already came during the day. A contradicts this; C is not stated; D is an opinion the text does not reach.',
    },
    {
      passage: `In a lab study, plants given extra nitrogen grew faster than plants without it. In a second study, however, plants given extra nitrogen in very dry soil grew no faster than the others. Together, these results suggest that ______`,
      question: 'Which choice most logically completes the text?',
      choices: [
        'nitrogen slows plant growth.',
        'the benefit of extra nitrogen depends on the plants having enough water.',
        'dry soil contains more nitrogen.',
        'plants never need nitrogen.',
      ],
      answer: 'the benefit of extra nitrogen depends on the plants having enough water.',
      why: 'Nitrogen helped in normal conditions but not in dry soil, so water availability limits the benefit.',
    },
  ],
};
