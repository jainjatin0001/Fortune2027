import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'words-in-context',
  title: 'Words in context',
  summary: 'Choose the most precise word for a blank, and decode what a familiar word means in an unfamiliar sentence.',
  minutes: 15,
  goals: [
    'Predict the missing word from clues in the text before reading the choices',
    'Recognise the four kinds of context clue: restatement, contrast, cause and example',
    'Spot the less common meaning of everyday words such as "check", "qualify" and "sound"',
  ],
  sections: [
    {
      heading: 'Two question types',
      blocks: [
        {
          type: 'list',
          items: [
            '**Fill the blank:** "Which choice completes the text with the most logical and precise word or phrase?" The text has a blank; the choices are single words or short phrases.',
            '**Meaning in context:** "As used in the text, what does the word *temper* most nearly mean?" The word is in the text; you choose its meaning **in that sentence**, which is often not its most common meaning.',
          ],
        },
        { type: 'rule', title: 'Predict before you look', text: 'Cover the choices. Read the whole text and put your own simple word in the blank (or in place of the word asked about). Then pick the choice closest to your word. The text always contains the clues you need; the right answer is never a matter of taste.' },
      ],
    },
    {
      heading: 'The four context clues',
      blocks: [
        { type: 'text', text: 'SAT texts are built so that the missing word is **forced** by something else in the passage. Find that something and the word follows.' },
        {
          type: 'table',
          head: ['Clue', 'Signal', 'Example', 'Your prediction'],
          rows: [
            ['Restatement', 'colon, dash, "that is", "in other words"', 'The report was ______: it covered every detail of the project.', 'complete'],
            ['Contrast', 'but, however, although, yet, despite', 'Although the first draft was clumsy, the final version was ______.', 'smooth, polished'],
            ['Cause and effect', 'because, so, therefore, as a result', 'The bridge was ______, so engineers closed it to traffic.', 'unsafe'],
            ['Example', 'such as, for instance, including', 'She has ______ interests, such as beekeeping, chess and glass-blowing.', 'varied'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Decide the charge first', text: 'Even if you cannot think of the exact word, decide whether it is **positive**, **negative** or **neutral**. That alone often removes two choices.' },
      ],
    },
    {
      heading: 'Precise, not just possible',
      blocks: [
        { type: 'text', text: 'Several choices may be roughly right. The answer is the one that fits the **exact** meaning and strength the text needs. Watch for words that are too strong, too weak, or the right idea in the wrong situation.' },
        {
          type: 'compare',
          rows: [
            { wrong: 'The new data **destroyed** the earlier estimate slightly.', right: 'The new data **revised** the earlier estimate slightly.', why: '"Slightly" calls for a mild word; "destroyed" is far too strong.' },
            { wrong: 'The committee **ignored** the proposal after careful debate.', right: 'The committee **rejected** the proposal after careful debate.', why: 'You cannot ignore something you debated carefully.' },
            { wrong: 'Her argument was **loud**: every step followed logically.', right: 'Her argument was **rigorous**: every step followed logically.', why: 'The restatement after the colon is about logic, not volume.' },
          ],
        },
      ],
    },
    {
      heading: 'Familiar words, unfamiliar meanings',
      blocks: [
        { type: 'text', text: 'In meaning-in-context questions, the trap answer is usually the **everyday** meaning. Replace the word with each choice and reread the sentence; only one will keep its sense.' },
        {
          type: 'table',
          head: ['Word', 'Everyday meaning', 'Other meaning the SAT likes', 'In a sentence'],
          rows: [
            ['check', 'look over', 'hold back, limit', 'Predators **check** the growth of the rabbit population.'],
            ['qualify', 'meet a requirement', 'limit, add conditions to', 'She **qualified** her praise with a few concerns.'],
            ['sound', 'noise', 'reliable, well-founded', 'The plan rests on **sound** reasoning.'],
            ['temper', 'anger', 'soften, moderate', 'He **tempered** his criticism with encouragement.'],
            ['appreciate', 'be thankful for', 'rise in value; fully understand', 'The land **appreciated** quickly.'],
            ['novel', 'a book', 'new, original', 'The team proposed a **novel** method.'],
            ['arrest', 'detain a suspect', 'stop, halt', 'The treatment **arrested** the spread of the disease.'],
            ['betray', 'be disloyal', 'reveal without meaning to', 'His voice **betrayed** his nerves.'],
            ['reserve', 'book in advance', 'restraint, holding back feelings', 'She spoke with her usual **reserve**.'],
            ['champion', 'winner', 'support, argue for', 'He **championed** the new library.'],
          ],
        },
      ],
    },
  ],
  examples: [
    {
      passage: `Early critics dismissed the painter's use of bright, clashing colours as careless. Later scholars, however, found sketchbooks showing that she tested dozens of combinations before settling on each one, suggesting that her colour choices were highly ______.`,
      prompt: 'Which choice completes the text with the most logical and precise word or phrase?',
      choices: ['accidental', 'deliberate', 'popular', 'fashionable'],
      steps: [
        'Contrast clue: "however" turns away from "careless".',
        'Evidence: she tested dozens of combinations. Prediction: "planned".',
        'A matches the critics, not the scholars. C and D are about other people\'s opinions, which the sketchbooks say nothing about. B means planned.',
      ],
      answer: 'deliberate',
    },
    {
      passage: `The city council welcomed the proposal for a new park but was careful to qualify its support, noting that the plan would be approved only if the cost stayed within the current budget.`,
      prompt: 'As used in the text, what does the word "qualify" most nearly mean?',
      choices: ['pass a test for', 'limit with conditions', 'train for a job', 'describe in detail'],
      steps: [
        'The sentence after "noting that" gives a condition: approval only if the cost stays in budget.',
        'So the council placed a condition on its support.',
        'A and C are everyday meanings that make no sense here. B fits exactly.',
      ],
      answer: 'limit with conditions',
    },
    {
      passage: `Because the volcano had shown no activity for more than four centuries, many geologists had come to regard it as ______. The sudden release of steam in 2019 surprised nearly everyone.`,
      prompt: 'Which choice completes the text with the most logical and precise word or phrase?',
      choices: ['dormant', 'violent', 'dangerous', 'unpredictable'],
      steps: [
        'Cause clue: no activity for four centuries, so they thought it was inactive.',
        'The second sentence confirms the surprise: they did not expect activity.',
        'B, C and D all describe an active volcano, the opposite of the prediction.',
      ],
      answer: 'dormant',
    },
  ],
  traps: [
    'Picking the everyday meaning of a familiar word without testing it in the sentence.',
    'Choosing a word that is related to the topic but does not fit the clue (for example, "popular" in a sentence about planning).',
    'Choosing a word with the right idea but the wrong strength, such as "destroyed" where "revised" is needed.',
    'Reading only the sentence with the blank: the deciding clue is often in the next sentence.',
  ],
  quickCheck: [
    {
      passage: `The researcher's first results were ______, so she repeated the experiment three times before publishing, and each repetition produced the same outcome.`,
      question: 'Which choice completes the text with the most logical and precise word or phrase?',
      choices: ['surprising', 'boring', 'identical', 'expensive'],
      answer: 'surprising',
      why: 'Repeating an experiment to confirm it before publishing is what a scientist does when a result is unexpected. "Identical" cannot describe a first result before any repeats.',
    },
    {
      passage: `Although the old mill had been closed for decades, its owners kept the machinery oiled and in sound condition, hoping that one day it might run again.`,
      question: 'As used in the text, what does the word "sound" most nearly mean?',
      choices: ['noisy', 'good, working', 'deep', 'sensible'],
      answer: 'good, working',
      why: 'Oiled machinery kept ready to run again is in good condition. "Noisy" is the everyday meaning; "sensible" applies to ideas, not machines.',
    },
    {
      passage: `Most of the musician's early songs were short and simple. Her later work, by contrast, is ______, with long pieces that layer several melodies at once.`,
      question: 'Which choice completes the text with the most logical and precise word or phrase?',
      choices: ['brief', 'intricate', 'cheerful', 'forgotten'],
      answer: 'intricate',
      why: '"By contrast" with short and simple, plus "layer several melodies", calls for complex. "Brief" repeats the early style; the others are not supported.',
    },
  ],
};
