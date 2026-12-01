import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'semicolons-colons-and-dashes',
  title: 'Semicolons, colons and dashes',
  summary: 'What each mark needs on either side, lists that contain commas, and why paired dashes must match.',
  minutes: 14,
  goals: [
    'Use a semicolon between independent clauses and in complex lists',
    'Use a colon only after a complete clause',
    'Use single and paired dashes, and never mix a dash with a comma',
  ],
  sections: [
    {
      heading: 'What each mark needs',
      blocks: [
        {
          type: 'table',
          head: ['Mark', 'Before it', 'After it', 'Example'],
          rows: [
            ['Semicolon ;', 'Independent clause', 'Independent clause', 'The road was closed; we took the ferry.'],
            ['Colon :', 'Independent clause', 'A list, explanation, example or quotation', 'We needed one thing: a map.'],
            ['Single dash —', 'Independent clause', 'An explanation or emphasis (like a colon)', 'We needed one thing—a map.'],
            ['Paired dashes — —', 'Sentence continues around them', 'Non-essential information (like paired commas)', 'The map—an old one—was wrong.'],
          ],
        },
        { type: 'rule', title: 'The colon test', text: 'The words **before** a colon must form a complete sentence. "The recipe needs: flour, eggs and milk" is wrong because "The recipe needs" is incomplete.' },
      ],
    },
    {
      heading: 'Lists with commas inside',
      blocks: [
        { type: 'text', text: 'When list items already contain commas (often "city, country"), separate the items with **semicolons** so the reader can see where each item ends.' },
      ],
    },
    {
      heading: 'Common errors',
      blocks: [
        {
          type: 'compare',
          rows: [
            { wrong: 'The recipe needs**:** flour, eggs, and milk.', right: 'The recipe needs **three things:** flour, eggs, and milk.', why: 'The words before a colon must be a complete sentence.' },
            { wrong: 'The mayor**—**who took office in March**,** announced a new budget.', right: 'The mayor**—**who took office in March**—**announced a new budget.', why: 'Paired punctuation must match: two dashes or two commas, never one of each.' },
            {
              wrong: 'She visited Lyon, France, Porto, Portugal, and Graz, Austria.',
              right: 'She visited Lyon, France**;** Porto, Portugal**;** and Graz, Austria.',
              why: 'Semicolons separate list items that contain commas.',
            },
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'The expedition carried only the essentials ______ water filters, two tents, and a satellite phone.',
      choices: ['essentials,', 'essentials;', 'essentials:', 'essentials'],
      steps: ['"The expedition carried only the essentials" is complete, and what follows is a list explaining it.', 'A colon introduces the list. A semicolon would need an independent clause after it.'],
      answer: 'essentials:',
    },
    {
      prompt: 'The novel\'s final chapter—written entirely as a single letter ______ surprised many readers.',
      choices: ['letter,', 'letter—', 'letter;', 'letter'],
      steps: ['The non-essential phrase opened with a dash, so it must close with a dash.'],
      answer: 'letter—',
    },
    {
      prompt: 'The conference drew speakers from Accra, Ghana ______ Quito, Ecuador; and Perth, Australia.',
      choices: ['Ghana,', 'Ghana;', 'Ghana:', 'Ghana'],
      steps: ['The other items are already separated by semicolons because each contains a comma.', 'Keep the pattern: a semicolon after "Ghana".'],
      answer: 'Ghana;',
    },
  ],
  traps: [
    'A colon after an incomplete clause, especially after "such as", "including" or a verb.',
    'Mixing a dash and a comma around the same phrase.',
    'Using a semicolon before a list or a phrase; both sides must be full sentences.',
  ],
  quickCheck: [
    {
      question: 'Only one obstacle stood between the team and the title ______ a final match against the defending champions.',
      choices: ['title,', 'title:', 'title;', 'title'],
      answer: 'title:',
      why: 'A complete clause followed by an explanation of "one obstacle": a colon.',
    },
    {
      question: 'Which sentence uses the colon correctly?',
      choices: ['The menu includes: soup, bread, and salad.', 'The menu includes three dishes: soup, bread, and salad.', 'The menu: includes soup, bread, and salad.', 'The menu includes soup: bread, and salad.'],
      answer: 'The menu includes three dishes: soup, bread, and salad.',
      why: '"The menu includes three dishes" is a complete clause.',
    },
    {
      question: 'The orchestra rehearsed for six hours ______ the musicians were exhausted by the end.',
      choices: ['hours,', 'hours;', 'hours', 'hours that'],
      answer: 'hours;',
      why: 'Two independent clauses: a semicolon joins them. A comma alone is a splice and no punctuation is a run-on.',
    },
  ],
};
