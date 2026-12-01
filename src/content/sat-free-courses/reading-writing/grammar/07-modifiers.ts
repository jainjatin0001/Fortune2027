import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'modifiers',
  title: 'Modifiers and logical comparisons',
  summary: 'Make introductory phrases describe the right noun, and compare like with like.',
  minutes: 13,
  goals: [
    'Fix dangling and misplaced modifiers',
    'Compare things of the same kind ("that of", "those of")',
    'Use comparatives for two items and superlatives for three or more',
  ],
  sections: [
    {
      heading: 'Dangling modifiers',
      blocks: [
        { type: 'text', text: 'An introductory phrase describes whatever comes **right after the comma**. If that noun is not the one doing the action, the modifier "dangles" and the sentence says something absurd.' },
        { type: 'rule', title: 'Ask "who?"', text: 'For "Walking through the market, ______", ask who was walking. The answer must be the first noun after the comma.' },
        {
          type: 'compare',
          rows: [
            { wrong: 'Walking through the market, **the smell of spices** filled the air.', right: 'Walking through the market, **the visitors** noticed the smell of spices.', why: 'The smell was not walking; the visitors were.' },
            { wrong: 'Built in 1890, **the architects** designed the lighthouse to withstand storms.', right: 'Built in 1890, **the lighthouse** was designed to withstand storms.', why: 'The lighthouse was built in 1890, not the architects.' },
          ],
        },
      ],
    },
    {
      heading: 'Logical comparisons',
      blocks: [
        { type: 'text', text: 'Compare a thing with the same kind of thing. "The rainfall in the north is greater than the south" compares rainfall with a region. Fix it with **that of / that in** (singular) or **those of** (plural), or with a possessive.' },
        {
          type: 'compare',
          rows: [
            { wrong: 'Her score was higher than **Ana**.', right: "Her score was higher than **Ana's**.", why: "A score compared with a score: \"Ana's\" means Ana's score." },
            { wrong: 'The novels of the 1920s are longer than **the 1990s**.', right: 'The novels of the 1920s are longer than **those of** the 1990s.', why: '"Those" stands for "the novels", so novels are compared with novels.' },
          ],
        },
        {
          type: 'table',
          head: ['Comparing', 'Use', 'Example'],
          rows: [
            ['Two things', 'Comparative: -er / more', 'the **taller** of the two towers'],
            ['Three or more', 'Superlative: -est / most', 'the **tallest** of the five towers'],
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Walking through the old market, ______',
      choices: [
        'the smell of spices filled the air.',
        'the visitors noticed the smell of spices.',
        'spices could be smelled everywhere.',
        'there was a strong smell of spices.',
      ],
      steps: ['Who was walking? The visitors.', 'Only the second choice puts "the visitors" right after the comma.'],
      answer: 'the visitors noticed the smell of spices.',
    },
    {
      prompt: 'The annual rainfall in the northern valley is greater than ______ the southern valley.',
      choices: ['in', 'that in', 'those in', 'it is in'],
      steps: ['Compare rainfall with rainfall.', '"That" stands for "the rainfall" (singular), so "that in".'],
      answer: 'that in',
    },
    {
      prompt: 'Of the three bridges across the river, the oldest is also the ______.',
      choices: ['longer', 'longest', 'more long', 'most longest'],
      steps: ['Three bridges: superlative.', '"Long" takes "-est"; never combine "most" with "-est".'],
      answer: 'longest',
    },
  ],
  traps: [
    'Choosing an answer that sounds smooth but puts the wrong noun after an introductory phrase.',
    'Comparing a thing with a person or place instead of the same kind of thing.',
    'Using "-est" for two items, or "more" together with "-er".',
  ],
  quickCheck: [
    {
      question: 'Having finished the experiment, ______',
      choices: ['the results were recorded by the students.', 'the students recorded their results.', 'recording the results came next.', 'the notebook held the results.'],
      answer: 'the students recorded their results.',
      why: 'The students finished the experiment, so "the students" must come right after the comma.',
    },
    {
      question: 'Of the two proposals, the second is ______.',
      choices: ['better', 'best', 'more good', 'more better'],
      answer: 'better',
      why: 'Two items: comparative "better".',
    },
    {
      question: 'The paintings in the east wing are brighter than ______ the west wing.',
      choices: ['in', 'that in', 'those in', 'it is in'],
      answer: 'those in',
      why: '"Those" stands for "the paintings" (plural).',
    },
  ],
};
