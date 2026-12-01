import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'pronouns',
  title: 'Pronouns and possessives',
  summary: 'Match pronouns to what they replace, keep them clear, and get its/it\'s, their/they\'re and every apostrophe right.',
  minutes: 14,
  goals: [
    'Make a pronoun agree in number with the noun it replaces',
    'Choose between possessives and contractions (its / it\'s, whose / who\'s)',
    'Place apostrophes correctly for singular and plural possessive nouns',
  ],
  sections: [
    {
      heading: 'Agreement and clarity',
      blocks: [
        { type: 'text', text: 'A pronoun must match its **antecedent**, the noun it stands for. A company, team, museum or city is singular: use **it** and **its**. Two or more things are plural: use **they**, **them** and **their**.' },
        {
          type: 'compare',
          rows: [
            { wrong: 'The museum updated **their** website.', right: 'The museum updated **its** website.', why: 'One museum: singular.' },
            { wrong: 'Each of the bridges has **their** own design.', right: 'Each of the bridges has **its** own design.', why: 'The subject is "each", which is singular.' },
          ],
        },
        { type: 'text', text: 'A pronoun must also be **clear**. In "When the pilot spoke to the engineer, she was nervous", it is unclear who "she" is. The SAT fixes this by replacing the pronoun with the noun.' },
      ],
    },
    {
      heading: 'Possessives versus contractions',
      blocks: [
        {
          type: 'table',
          head: ['Possessive (owns something)', 'Contraction (two words)', 'Place'],
          rows: [
            ['**its** colour', '**it\'s** = it is / it has', ''],
            ['**their** results', '**they\'re** = they are', '**there** = a place'],
            ['**whose** idea', '**who\'s** = who is / who has', ''],
            ['**your** notes', '**you\'re** = you are', ''],
          ],
        },
        { type: 'rule', title: 'Expand it to test it', text: 'Read "it\'s" as "it is". If the sentence no longer makes sense, you need the possessive "its", which never has an apostrophe.' },
      ],
    },
    {
      heading: 'Apostrophes on nouns',
      blocks: [
        {
          type: 'table',
          head: ['Meaning', 'Form', 'Example'],
          rows: [
            ['One owner', "noun + 's", "the student's project"],
            ['Several owners (plural ends in s)', "noun + '", "the students' projects"],
            ['Plural not ending in s', "noun + 's", "the children's books"],
            ['Just more than one, no ownership', 'no apostrophe', 'the students left'],
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'The city council published ______ annual budget on the first of March.',
      choices: ['its', "it's", 'their', "they're"],
      steps: ['"Council" is one body: singular.', 'It owns the budget, so the possessive "its".'],
      answer: 'its',
    },
    {
      prompt: 'The two engineers presented ______ design for the footbridge to the planning board.',
      choices: ['its', 'their', "they're", 'there'],
      steps: ['Two engineers: plural.', 'They own the design, so the possessive "their".'],
      answer: 'their',
    },
    {
      prompt: 'All of the ______ science projects were displayed in the main hall.',
      choices: ["student's", "students'", 'students', "students's"],
      steps: ['"All of the" means many students.', 'Plural owners of the projects: "students\'".'],
      answer: "students'",
    },
  ],
  traps: [
    '"It\'s" with an apostrophe is never possessive.',
    'Using "their" for a single company or organisation.',
    'Adding an apostrophe to a plain plural that owns nothing.',
  ],
  quickCheck: [
    {
      question: 'Each of the lighthouses along the coast has ______ own keeper\'s cottage.',
      choices: ['its', 'their', "it's", 'there'],
      answer: 'its',
      why: '"Each" is singular, and it owns the cottage.',
    },
    {
      question: 'Several ______ nests were found under the eaves of the old barn.',
      choices: ["bird's", "birds'", 'birds', "birds's"],
      answer: "birds'",
      why: 'Several birds (plural) own the nests.',
    },
    {
      question: 'The orchestra, ______ conductor joined last year, toured four countries.',
      choices: ['whose', "who's", 'who', 'whom'],
      answer: 'whose',
      why: 'The conductor belongs to the orchestra: possessive "whose". "Who\'s" means "who is".',
    },
  ],
};
