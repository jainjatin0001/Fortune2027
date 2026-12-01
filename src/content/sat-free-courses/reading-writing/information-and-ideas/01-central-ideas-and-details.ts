import type { Lesson } from '../../types';

const rooftops = `When the city of Harlow Bay began requiring new office buildings to include rooftop gardens, many property owners objected to the added cost. Five years later, the city's energy records tell a different story. Buildings with gardens use noticeably less electricity for summer cooling than similar buildings without them, because the soil and plants absorb heat that would otherwise pass through the roof. Several owners who once opposed the rule now describe their gardens as one of their best investments.`;

export const lesson: Lesson = {
  slug: 'central-ideas-and-details',
  title: 'Central ideas and details',
  summary: 'Find what a text is mostly saying, avoid the four classic wrong-answer types, and locate supporting details.',
  minutes: 14,
  goals: [
    'Summarise a short text in one sentence before looking at the choices',
    'Reject answers that are too narrow, too broad, distorted or not stated',
    'Answer "according to the text" detail questions from the text alone',
  ],
  sections: [
    {
      heading: 'What the question is asking',
      blocks: [
        { type: 'text', text: 'Central idea questions ask "Which choice best states the main idea of the text?" The right answer describes what the **whole** text says, in different words. Detail questions ask "According to the text, ..." and the answer is stated directly, just paraphrased.' },
        { type: 'rule', title: 'Predict before you look', text: 'After reading, say the main idea to yourself in one short sentence. Then find the choice that matches your sentence. This keeps attractive but wrong choices from steering you.' },
      ],
    },
    {
      heading: 'The four wrong-answer types',
      blocks: [
        {
          type: 'table',
          head: ['Type', 'What it does', 'Test'],
          rows: [
            ['Too narrow', 'States one detail, not the whole point', 'Does it cover the first and last sentences too?'],
            ['Too broad', 'Makes a claim bigger than the text', 'Does the text really talk about all of that?'],
            ['Distorted', 'Uses words from the text but changes the meaning', 'Read it slowly: is every part true to the text?'],
            ['Not stated', 'Might be true in real life, but the text never says it', 'Can you point to the sentence that says it?'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Watch the turn', text: 'Many SAT texts set up one view, then turn with "however", "but" or "a different story". The main idea usually lives **after** the turn.' },
      ],
    },
  ],
  examples: [
    {
      passage: rooftops,
      prompt: 'Which choice best states the main idea of the text?',
      choices: [
        'Soil and plants on a roof absorb heat from the sun.',
        'Every city should require rooftop gardens on all new buildings.',
        'A rooftop garden rule that owners first resisted has cut cooling costs and changed many owners\' views.',
        'Property owners in Harlow Bay still believe rooftop gardens cost too much.',
      ],
      steps: [
        'Prediction: "The garden rule was unpopular, but it saved energy, and owners came round."',
        'A is too narrow (one detail). B is too broad (all cities, all buildings). D is distorted (the text says many owners changed their minds).',
        'C covers the setup, the evidence and the turn.',
      ],
      answer: 'A rooftop garden rule that owners first resisted has cut cooling costs and changed many owners\' views.',
    },
    {
      passage: rooftops,
      prompt: 'According to the text, why do buildings with rooftop gardens use less electricity for cooling?',
      choices: [
        'Their owners set thermostats higher.',
        'The soil and plants absorb heat that would otherwise pass through the roof.',
        'The gardens shade nearby buildings.',
        'The city provides them with cheaper electricity.',
      ],
      steps: ['Find the sentence with "because": "because the soil and plants absorb heat that would otherwise pass through the roof."', 'B restates it. The others are never mentioned.'],
      answer: 'The soil and plants absorb heat that would otherwise pass through the roof.',
    },
  ],
  traps: [
    'Choosing an answer because it repeats exact words from the text; distorted answers do this on purpose.',
    'Picking a true detail as the main idea.',
    'Bringing in outside knowledge: the answer must be supported by the text alone.',
  ],
  quickCheck: [
    {
      passage: `For years, Mara walked past the corner bakery on her way to work, telling herself she had no time to stop. The smell of warm bread followed her down the street each morning. One rainy Tuesday, with her bus running late, she finally pushed open the door. The baker greeted her as if she were a regular, and Mara realised she had been missing more than bread.`,
      question: 'Which choice best states the main idea of the text?',
      choices: [
        'Mara often missed her bus on rainy days.',
        'After long hesitation, Mara visits the bakery and finds a welcome she had not expected.',
        'The bakery sells the best bread in the city.',
        'Mara decides to quit her job and work at the bakery.',
      ],
      answer: 'After long hesitation, Mara visits the bakery and finds a welcome she had not expected.',
      why: 'It covers the years of walking past, the visit and what she realises. The others are a minor detail, not stated, or invented.',
    },
    {
      passage: `Honeybees cannot see the colour red, but many red flowers are still pollinated by insects. Researchers studying one red-flowered plant found that its petals reflect ultraviolet light in a pattern that bees can see clearly. To a bee, the flower is not red at all but marked with bright guide lines leading to the nectar.`,
      question: 'According to the text, how can bees find the red-flowered plant?',
      choices: [
        'They follow its strong scent.',
        'They see ultraviolet patterns on its petals.',
        'They learn the colour red over time.',
        'They follow other insects to it.',
      ],
      answer: 'They see ultraviolet patterns on its petals.',
      why: 'The text says the petals reflect ultraviolet light in a pattern bees can see. Scent and learning are not mentioned.',
    },
  ],
};
