import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'textual-evidence',
  title: 'Command of evidence: text',
  summary: 'Pick the quotation that illustrates a claim, and the finding that would support or weaken a hypothesis.',
  minutes: 15,
  goals: [
    'Break a claim into its parts before reading the choices',
    'Choose the quotation that matches every part of the claim',
    'Decide which finding would most directly support or weaken a hypothesis',
  ],
  sections: [
    {
      heading: 'Two question types',
      blocks: [
        {
          type: 'list',
          items: [
            '**Illustrate a claim:** "Which quotation from the novel most effectively illustrates the claim?" The text states a claim about a literary work; you pick the quotation that shows it.',
            '**Support or weaken:** "Which finding, if true, would most directly support the researcher\'s hypothesis?" You pick the result that the hypothesis predicts (or, for weaken, the one it does not).',
          ],
        },
      ],
    },
    {
      heading: 'Underline every part of the claim',
      blocks: [
        { type: 'text', text: 'Claims often have **two parts**: "the narrator is **proud of** and **uneasy about** her new job." A quotation that shows only pride is half right, which means wrong.' },
        { type: 'rule', title: 'Match all of it, and only it', text: 'The right evidence matches every part of the claim. Wrong choices usually match one part, match the topic but not the claim, or are interesting but irrelevant.' },
      ],
    },
    {
      heading: 'Support and weaken: think like the researcher',
      blocks: [
        { type: 'text', text: 'Turn the hypothesis into a prediction: "If this is true, then we should see ..." The supporting finding is the one that matches that prediction; the weakening finding contradicts it. Pay special attention to the **reason** in the hypothesis (the "because" part): the best evidence often tests the reason, not just the outcome.' },
      ],
    },
  ],
  examples: [
    {
      passage: `In the novel *The Lantern Keeper*, the narrator, newly hired to tend a remote lighthouse, is shown to be both proud of her position and uneasy about the isolation it brings.`,
      prompt: 'Which quotation from the novel most effectively illustrates the claim?',
      choices: [
        '"I polished the great lens until it shone, certain that no keeper before me had cared for it so well."',
        '"The supply boat came every second Thursday, weather permitting."',
        '"I wore the keeper\'s badge with more pride than I can say, though each night the silence pressed closer against the windows."',
        '"The lighthouse stood on a rock barely larger than a village square."',
      ],
      steps: [
        'Two parts: **proud** of the position, and **uneasy** about the isolation.',
        'A shows pride only. B and D describe the setting with no feelings.',
        'C shows pride ("more pride than I can say") and unease ("the silence pressed closer").',
      ],
      answer: 'C, the badge quotation: it shows both pride and unease',
    },
    {
      passage: `A biologist studying a species of tree frog noticed that the frogs call less often on nights with a full moon. She hypothesises that this is because bright moonlight makes calling frogs easier for predators to spot.`,
      prompt: 'Which finding, if true, would most directly support the biologist\'s hypothesis?',
      choices: [
        'The frogs call more often during warm weather than during cool weather.',
        'On full-moon nights with heavy cloud cover, the frogs call about as often as on moonless nights.',
        'Female frogs prefer males with louder calls.',
        'The frogs\' main predators are owls.',
      ],
      steps: [
        'The reason in the hypothesis is **light**, not the moon itself.',
        'If light is the cause, then a full moon hidden by clouds should not reduce calling.',
        'B tests exactly that. D is related but does not test the light explanation.',
      ],
      answer: 'On full-moon nights with heavy cloud cover, the frogs call about as often as on moonless nights.',
    },
  ],
  traps: [
    'Choosing a quotation that matches only one half of a two-part claim.',
    'Choosing a finding that is on topic but does not test the hypothesis\'s reason.',
    'For "weaken" questions, picking a supporting answer because you were reading quickly.',
  ],
  quickCheck: [
    {
      passage: `An economist hypothesises that small grocery shops in a town lost customers mainly because a large supermarket opened on the edge of town.`,
      question: 'Which finding, if true, would most directly weaken the economist\'s hypothesis?',
      choices: [
        'The supermarket offers lower prices on most items.',
        'Small shops began losing customers two years before the supermarket opened.',
        'Many residents drive to the supermarket on weekends.',
        'The supermarket employs more than one hundred people.',
      ],
      answer: 'Small shops began losing customers two years before the supermarket opened.',
      why: 'If the decline started before the supermarket existed, the supermarket cannot be the main cause.',
    },
    {
      passage: `In the play *The Orchard Gate*, the character Elias is portrayed as generous toward strangers but suspicious of his own family.`,
      question: 'Which quotation from the play most effectively illustrates the claim?',
      choices: [
        '"Elias: Sit, traveller, and share our bread. But you, brother, I will watch closely."',
        '"Elias: The orchard needs rain before the harvest."',
        '"Elias: I welcome anyone who knocks on this gate."',
        '"Elias: My family has farmed this land for a hundred years."',
      ],
      answer: '"Elias: Sit, traveller, and share our bread. But you, brother, I will watch closely."',
      why: 'It shows both parts: generosity to a stranger and suspicion of his brother. The third choice shows only generosity.',
    },
  ],
};
