import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'subject-verb-agreement',
  title: 'Subject–verb agreement',
  summary: 'Find the true subject past every distraction, and handle compound, collective and inverted subjects.',
  minutes: 14,
  goals: [
    'Find the real subject when phrases separate it from the verb',
    'Match verbs to compound subjects, "either/or" subjects and collective nouns',
    'Handle inverted sentences where the verb comes first',
  ],
  sections: [
    {
      heading: 'Singular subject, singular verb',
      blocks: [
        { type: 'text', text: 'A singular subject takes a singular verb ("the bridge **is**", "the river **flows**"); a plural subject takes a plural verb ("the bridges **are**", "the rivers **flow**"). The trouble is that the SAT hides the subject.' },
        { type: 'rule', title: 'Cross out the middle', text: 'Cross out prepositional phrases ("of the ...", "in the ...", "with the ...") and anything between commas or dashes. What is left is usually the subject and its verb side by side.' },
      ],
    },
    {
      heading: 'Tricky subjects',
      blocks: [
        {
          type: 'table',
          head: ['Subject', 'Verb', 'Example'],
          rows: [
            ['$A$ **and** $B$', 'Plural', 'The map and the compass **are** in the bag.'],
            ['$A$ **or / nor** $B$', 'Matches the nearer one', 'Neither the coach nor the players **were** ready.'],
            ['Collective noun (team, committee, family)', 'Singular', 'The committee **meets** on Fridays.'],
            ['each, every, either, neither, everyone', 'Singular', 'Each of the rooms **has** a window.'],
            ['"a number of"', 'Plural', 'A number of trails **are** closed.'],
            ['"the number of"', 'Singular', 'The number of visitors **has** doubled.'],
          ],
        },
      ],
    },
    {
      heading: 'Inverted sentences',
      blocks: [
        { type: 'text', text: 'When a sentence starts with a place phrase or with "there", the subject comes **after** the verb. Flip it to check: "Among the papers **were** two letters" becomes "Two letters **were** among the papers."' },
        {
          type: 'compare',
          rows: [
            { wrong: 'The box of old photographs **are** in the attic.', right: 'The box of old photographs **is** in the attic.', why: 'Cross out "of old photographs": the subject is "box".' },
            { wrong: 'There **is** three reasons for the delay.', right: 'There **are** three reasons for the delay.', why: 'The subject, "reasons", comes after the verb.' },
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'The collection of letters written by early settlers ______ now housed in the state archive.',
      choices: ['is', 'are', 'were', 'have been'],
      steps: ['Cross out "of letters written by early settlers".', 'The subject is "collection", which is singular.'],
      answer: 'is',
    },
    {
      prompt: 'Neither the coach nor the players ______ aware that the match had been postponed.',
      choices: ['was', 'were', 'is', 'has been'],
      steps: ['With "neither ... nor", the verb matches the nearer subject.', '"Players" is plural, and the sentence is in the past.'],
      answer: 'were',
    },
    {
      prompt: 'Beneath the old floorboards ______ several coins from the nineteenth century.',
      choices: ['was', 'were', 'is', 'has been'],
      steps: ['Inverted sentence: flip it to "Several coins ______ beneath the old floorboards".', 'The subject "coins" is plural.'],
      answer: 'were',
    },
  ],
  traps: [
    'Matching the verb to the noun right before it instead of the real subject.',
    'Treating "each" or "every" as plural because of a plural noun after "of".',
    'Missing the subject in an inverted sentence.',
  ],
  quickCheck: [
    {
      question: 'Each of the paintings in the exhibit ______ a handwritten label.',
      choices: ['has', 'have', 'are having', 'were having'],
      answer: 'has',
      why: 'The subject is "each", which is singular.',
    },
    {
      question: 'The committee ______ its final decision every spring.',
      choices: ['announce', 'announces', 'are announcing', 'have announced'],
      answer: 'announces',
      why: 'A collective noun acting as one group is singular (and "its" confirms it).',
    },
    {
      question: 'The number of applicants to the program ______ risen sharply.',
      choices: ['has', 'have', 'are', 'were'],
      answer: 'has',
      why: '"The number of" is singular.',
    },
  ],
};
