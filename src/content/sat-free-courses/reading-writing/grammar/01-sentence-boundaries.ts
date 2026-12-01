import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'sentence-boundaries',
  title: 'Sentence boundaries: run-ons and fragments',
  summary: 'Spot independent clauses, fix comma splices and fragments, and choose the right way to join two sentences.',
  minutes: 15,
  goals: [
    'Tell an independent clause from a dependent clause',
    'Recognise comma splices, run-ons and fragments',
    'Join two independent clauses correctly, including with "however" and "therefore"',
  ],
  sections: [
    {
      heading: 'Clauses: the building blocks',
      blocks: [
        { type: 'text', text: 'An **independent clause** has a subject and a verb and makes sense on its own: "The tide rose." A **dependent clause** also has a subject and a verb but starts with a word like **because, although, when, if, since, which** or **who**, so it cannot stand alone: "Because the tide rose."' },
        { type: 'rule', title: 'The core test', text: 'Cover everything after the punctuation in the answer choice. Could the part before it be a sentence on its own? Then check the part after it the same way. Most boundary questions are decided by this test.' },
      ],
    },
    {
      heading: 'Correct ways to join two independent clauses',
      blocks: [
        {
          type: 'table',
          head: ['Method', 'Example'],
          rows: [
            ['Period', 'The tide rose. The boats floated free.'],
            ['Semicolon', 'The tide rose; the boats floated free.'],
            ['Comma + FANBOYS (for, and, nor, but, or, yet, so)', 'The tide rose, and the boats floated free.'],
            ['Colon or dash (when the second explains the first)', 'The plan failed for one reason: the tide rose early.'],
          ],
        },
        { type: 'text', text: 'A comma **alone** cannot join two independent clauses; that error is a **comma splice**. Joining them with no punctuation at all is a **run-on**.' },
      ],
    },
    {
      heading: 'The three errors, fixed',
      blocks: [
        {
          type: 'compare',
          rows: [
            {
              wrong: 'The museum opened in 1998**,** it now welcomes thousands of visitors a year.',
              right: 'The museum opened in 1998**;** it now welcomes thousands of visitors a year.',
              why: 'Comma splice: two independent clauses joined by a comma alone.',
            },
            {
              wrong: '**Although the bridge was finished in May.**',
              right: 'Although the bridge was finished in May**, it did not open until July.**',
              why: 'Fragment: a dependent clause needs an independent clause attached to it.',
            },
            {
              wrong: 'The data were incomplete**, however,** the team published its findings.',
              right: 'The data were incomplete**; however,** the team published its findings.',
              why: '"However", "therefore", "moreover" and "nevertheless" are not FANBOYS. Before them you need a semicolon or a period.',
            },
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A team of marine biologists spent ten years tracking leatherback turtles across the Atlantic ______ their data revealed migration routes that had never been mapped. Which choice completes the text so that it conforms to the conventions of Standard English?',
      choices: ['Atlantic,', 'Atlantic;', 'Atlantic', 'Atlantic, which'],
      steps: [
        '"A team ... across the Atlantic" is an independent clause, and so is "their data revealed ... mapped".',
        'A comma alone makes a comma splice; nothing makes a run-on; "which" would need to refer to a noun and creates a confusing structure.',
        'A semicolon joins two independent clauses.',
      ],
      answer: 'Atlantic;',
    },
    {
      prompt: 'Because the soil in the valley holds water for weeks after a storm ______ farmers there grow rice rather than wheat.',
      choices: ['storm.', 'storm,', 'storm;', 'storm:'],
      steps: [
        '"Because ... storm" is a dependent clause, so it cannot end with a period, semicolon or colon.',
        'A dependent clause at the start of a sentence is followed by a comma.',
      ],
      answer: 'storm,',
    },
    {
      prompt: 'The first prototype failed every safety test ______ the engineers used what they learned to design a much sturdier second model.',
      choices: ['test, however,', 'test; however,', 'test however', 'test, however'],
      steps: ['Both sides are independent clauses.', '"However" cannot join clauses with just commas.', 'Use a semicolon before it and a comma after it.'],
      answer: 'test; however,',
    },
  ],
  traps: [
    'A comma that "sounds like a pause" is not enough to join two sentences.',
    'Words like "because" and "although" make a clause dependent; a period after it leaves a fragment.',
    'Check both sides of a semicolon: each must be a full sentence.',
  ],
  quickCheck: [
    {
      question: 'Which sentence is a comma splice?',
      choices: [
        'The lights went out, so we lit candles.',
        'The lights went out, we lit candles.',
        'When the lights went out, we lit candles.',
        'The lights went out; we lit candles.',
      ],
      answer: 'The lights went out, we lit candles.',
      why: 'Two independent clauses joined by a comma alone. The others use "so", a dependent clause, or a semicolon.',
    },
    {
      question: 'The library extended its opening hours during exam week ______ students could study there until midnight.',
      choices: ['week,', 'week, so', 'week so,', 'week, and so,'],
      answer: 'week, so',
      why: 'Comma plus the conjunction "so" correctly joins the two independent clauses.',
    },
    {
      question: 'Which of these is a fragment?',
      choices: ['The river froze early.', 'Since the river froze early.', 'The river froze early, and skaters arrived.', 'Skaters arrived.'],
      answer: 'Since the river froze early.',
      why: '"Since" makes the clause dependent, so it cannot stand alone.',
    },
  ],
};
