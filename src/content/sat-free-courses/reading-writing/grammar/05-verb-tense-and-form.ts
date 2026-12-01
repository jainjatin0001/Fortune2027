import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'verb-tense-and-form',
  title: 'Verb tense and form',
  summary: 'Match tense to the time clues, use the perfect tenses correctly, get irregular verbs right, and make sure every sentence has a real verb.',
  minutes: 15,
  goals: [
    'Use time clues in the sentence to choose the tense',
    'Use the present perfect and past perfect correctly',
    'Pick a finite verb when the sentence needs its main verb',
  ],
  sections: [
    {
      heading: 'Let the time clues decide',
      blocks: [
        { type: 'text', text: 'The SAT always gives you a clue: a date, a word like "yesterday" or "next year", or the tense of the other verbs in the passage. Stay consistent unless the time actually changes.' },
        {
          type: 'table',
          head: ['Tense', 'Form', 'Use it for', 'Clue words'],
          rows: [
            ['Simple past', 'planted', 'A finished action at a past time', 'in 1990, last year, ago'],
            ['Present perfect', 'has / have planted', 'From the past up to now', 'since, for, so far, recently'],
            ['Past perfect', 'had planted', 'An action before another past action', 'by the time, before, already'],
            ['Future', 'will plant', 'Later', 'next month, soon, tomorrow'],
          ],
        },
      ],
    },
    {
      heading: 'Irregular verbs',
      blocks: [
        { type: 'text', text: 'Perfect tenses use the **past participle**, and for irregular verbs it differs from the simple past.' },
        {
          type: 'table',
          head: ['Base', 'Simple past', 'Past participle (has / had ...)'],
          rows: [
            ['begin', 'began', 'begun'],
            ['write', 'wrote', 'written'],
            ['choose', 'chose', 'chosen'],
            ['rise', 'rose', 'risen'],
            ['swim', 'swam', 'swum'],
            ['lie (rest)', 'lay', 'lain'],
          ],
        },
      ],
    },
    {
      heading: 'Every sentence needs a main verb',
      blocks: [
        { type: 'text', text: 'A frequent SAT trap: the blank is the main verb of the sentence, and the wrong choices are "-ing" forms, "to" forms or "having" forms, which cannot act as a main verb on their own.' },
        {
          type: 'compare',
          rows: [
            { wrong: 'The historian, who had spent years in the archive, **publishing** a new account of the trade route.', right: 'The historian, who had spent years in the archive, **published** a new account of the trade route.', why: '"Publishing" is not a finite verb, so the sentence would have no main verb.' },
            { wrong: 'Last year the club **has raised** money for the shelter.', right: 'Last year the club **raised** money for the shelter.', why: '"Last year" is a finished past time: simple past, not present perfect.' },
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'By the time the rescue team arrived, the hikers ______ their way back to the trail.',
      choices: ['find', 'have found', 'had found', 'will find'],
      steps: ['Two past events: the hikers found the trail **before** the team arrived.', 'The earlier past action takes the past perfect.'],
      answer: 'had found',
    },
    {
      prompt: 'Since 2015, the city ______ more than two hundred trees along the river.',
      choices: ['plants', 'has planted', 'had planted', 'planting'],
      steps: ['"Since 2015" means from then until now.', 'From the past up to now: present perfect.'],
      answer: 'has planted',
    },
    {
      prompt: 'The historian, who had spent years in the archive, ______ a new account of the trade route.',
      choices: ['publishing', 'to publish', 'published', 'having published'],
      steps: ['Remove the "who" clause: "The historian ______ a new account".', 'The blank is the main verb, so it must be finite.'],
      answer: 'published',
    },
  ],
  traps: [
    'Using the simple past where the participle is needed: "had began" should be "had begun".',
    'Choosing an "-ing" form for the main verb of a sentence.',
    'Changing tense in the middle of a passage without a time reason.',
  ],
  quickCheck: [
    {
      question: 'Last spring, the students ______ a vegetable garden behind the school, and they still tend it every week.',
      choices: ['planted', 'plant', 'have planted', 'will plant'],
      answer: 'planted',
      why: '"Last spring" is a finished past time.',
    },
    {
      question: 'The river had ______ above its banks twice before the dam was built.',
      choices: ['rose', 'risen', 'rised', 'rising'],
      answer: 'risen',
      why: '"Had" takes the past participle, and the participle of "rise" is "risen".',
    },
    {
      question: 'The researchers ______ their results in a journal next month.',
      choices: ['published', 'had published', 'will publish', 'have published'],
      answer: 'will publish',
      why: '"Next month" points to the future.',
    },
  ],
};
