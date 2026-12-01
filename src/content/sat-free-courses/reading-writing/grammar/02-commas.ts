import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'commas',
  title: 'Commas',
  summary: 'The five jobs a comma does, the places it never goes, and the "remove it" test for essential and non-essential information.',
  minutes: 15,
  goals: [
    'Use commas for FANBOYS joins, introductions, lists and non-essential information',
    'Never put a comma between a subject and its verb',
    'Decide whether information is essential (no commas) or non-essential (a pair of commas)',
  ],
  sections: [
    {
      heading: 'When a comma is needed',
      blocks: [
        {
          type: 'table',
          head: ['Job', 'Example'],
          rows: [
            ['Before FANBOYS joining two independent clauses', 'The rain stopped, but the wind grew stronger.'],
            ['After an introductory word, phrase or clause', 'After the storm passed, the volunteers cleared the trail.'],
            ['Around non-essential information (always a pair)', 'Glass, which is made mostly from sand, can be recycled.'],
            ['Between items in a list', 'The kit holds a map, a compass, and a whistle.'],
            ['Between adjectives that each describe the noun', 'a long, difficult climb'],
          ],
        },
      ],
    },
    {
      heading: 'Essential or non-essential?',
      blocks: [
        { type: 'rule', title: 'The remove test', text: 'Take the phrase out. If the sentence still makes sense and keeps the same meaning, the phrase is **non-essential** and needs commas on **both** sides. If the meaning changes or becomes unclear, it is **essential** and takes **no** commas.' },
        {
          type: 'compare',
          rows: [
            {
              wrong: 'The students who finished early**,** left the room.',
              right: 'The students who finished early left the room.',
              why: '"Who finished early" tells us which students: essential, so no commas.',
            },
            {
              wrong: 'My neighbour, a retired pilot builds model aircraft.',
              right: 'My neighbour, a retired pilot**,** builds model aircraft.',
              why: 'Non-essential information needs a matching comma on each side.',
            },
            {
              wrong: 'The architect**,** Lena Ortiz**,** designed the new library.',
              right: 'The architect Lena Ortiz designed the new library.',
              why: 'There are many architects, so the name identifies which one: essential, no commas. A title or description directly before a name usually takes no comma.',
            },
          ],
        },
        { type: 'callout', tone: 'tip', title: '"That" versus "which"', text: 'A clause starting with **that** is essential and never takes a comma. A clause starting with **which** is usually non-essential and set off with commas.' },
      ],
    },
    {
      heading: 'Where commas never go',
      blocks: [
        {
          type: 'list',
          items: [
            'Between a subject and its verb: write "The new policy takes effect", not "The new policy, takes effect".',
            'Between a verb and its object, or a preposition and its object.',
            'Before the first item of a list, or after the last.',
            'Before "that" when it starts an essential clause.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'The report, which was released on Monday ______ recommends expanding the city\'s bus network.',
      choices: ['Monday', 'Monday,', 'Monday;', 'Monday—'],
      steps: ['The "which" clause opened with a comma, so it must close with one.', 'A dash would not match the opening comma, and a semicolon would split the subject from its verb.'],
      answer: 'Monday,',
    },
    {
      prompt: 'The botanist Mei Tanaka ______ catalogued more than four hundred species of moss.',
      choices: ['Tanaka', 'Tanaka,', 'Tanaka;', 'Tanaka—'],
      steps: ['"The botanist Mei Tanaka" is the subject and "catalogued" is its verb.', 'The name is essential (no opening comma), and no punctuation can separate the subject from the verb.'],
      answer: 'Tanaka',
    },
    {
      prompt: 'After the storm passed ______ the volunteers began clearing fallen branches from the trail.',
      choices: ['passed', 'passed,', 'passed;', 'passed:'],
      steps: ['"After the storm passed" is an introductory dependent clause.', 'It is followed by a comma before the main clause.'],
      answer: 'passed,',
    },
  ],
  traps: [
    'A single comma where a pair is needed: if a non-essential phrase opens with a comma, it must close with one.',
    'A comma between a long subject and its verb; the length of the subject does not matter.',
    'Commas around essential names or "that" clauses.',
  ],
  quickCheck: [
    {
      question: 'The fossils ______ that the team uncovered last summer are now on display.',
      choices: ['fossils', 'fossils,', 'fossils;', 'fossils—'],
      answer: 'fossils',
      why: 'The "that" clause is essential, so no comma.',
    },
    {
      question: 'Glass, which is made mostly from sand ______ can be recycled again and again.',
      choices: ['sand', 'sand,', 'sand;', 'sand:'],
      answer: 'sand,',
      why: 'Close the non-essential "which" clause with the second comma of the pair.',
    },
    {
      question: 'The emergency kit contains a flashlight, a first-aid manual ______ and two days of water.',
      choices: ['manual', 'manual,', 'manual;', 'manual:'],
      answer: 'manual,',
      why: 'Items in a list are separated by commas (the comma before "and" matches the list style already used).',
    },
  ],
};
