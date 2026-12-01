import type { BarsBlock, Lesson } from '../../types';

const cyclists: BarsBlock = {
  type: 'bars',
  categories: ['2020', '2021', '2022', '2023'],
  values: [310, 340, 620, 680],
  yMax: 800,
  yStep: 100,
  highlight: [2],
  xLabel: 'year',
  yLabel: 'average daily cyclists',
  caption: 'Average daily cyclists counted on Mill Street (illustrative data). The bike lane opened at the start of 2022.',
};

const travel: BarsBlock = {
  type: 'bars',
  categories: ['bus', 'car', 'walk', 'cycle'],
  values: [42, 27, 19, 12],
  yMax: 50,
  yStep: 10,
  yLabel: 'percent of students',
  caption: 'How students travel to school (illustrative data).',
};

export const lesson: Lesson = {
  slug: 'quantitative-evidence',
  title: 'Command of evidence: tables and graphs',
  summary: 'Use data from a table or graph to complete a claim: the answer must be accurate to the data and relevant to the claim.',
  minutes: 15,
  goals: [
    'Read titles, labels and units before reading the data',
    'Find the exact data the claim in the text needs',
    'Reject choices that are accurate but irrelevant, or relevant but inaccurate',
  ],
  sections: [
    {
      heading: 'Two tests every answer must pass',
      blocks: [
        { type: 'rule', title: 'Accurate and relevant', text: 'The right choice is **accurate** (it matches the table or graph exactly) **and relevant** (it supports the specific claim in the text). Most wrong choices pass one test and fail the other.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Read the text first and find the claim the data should support. It is usually in the last sentence, just before the blank.',
            'Read the graph\'s title, axis labels and units, and the table\'s column headings.',
            'Look for the data that addresses the claim, e.g. a comparison of two groups or a change over time.',
            'Check each choice against both tests.',
          ],
        },
      ],
    },
    {
      heading: 'Read the graph before the numbers',
      blocks: [
        cyclists,
        { type: 'text', text: 'Notice what the graph can and cannot show. It shows counts each year; it does not show *why* the counts changed. A claim that the lane "coincided with" a rise fits the data; a claim that it "caused" the rise goes beyond it.' },
      ],
    },
  ],
  examples: [
    {
      passage: `City planners opened a protected bike lane on Mill Street at the start of 2022. A local cycling group argues that the lane coincided with a sharp increase in cycling on the street, noting that ______`,
      visual: cyclists,
      prompt: 'Which choice most effectively uses data from the graph to complete the statement?',
      choices: [
        'the average number of daily cyclists rose from 310 in 2020 to 340 in 2021.',
        'the average number of daily cyclists rose from 340 in 2021 to 620 in 2022.',
        'the average number of daily cyclists fell from 680 in 2023 to 620 in 2022.',
        'more than 800 cyclists used the street each day in 2023.',
      ],
      steps: [
        'Claim: a sharp increase when the lane opened (2022).',
        'A is accurate but about the years before the lane. C reads the years backwards. D is inaccurate (680, not 800).',
        'B is accurate and compares the year before with the year the lane opened.',
      ],
      answer: 'the average number of daily cyclists rose from 340 in 2021 to 620 in 2022.',
    },
    {
      passage: `A gardener tested three tomato varieties, growing plants of each in full sun and in shade and recording their average height after eight weeks. She concluded that variety B is the best suited to shady gardens, since ______`,
      prompt: 'Which choice most effectively uses data from the table to complete the statement?',
      visual: {
        type: 'table',
        head: ['Variety', 'Average height in full sun (cm)', 'Average height in shade (cm)'],
        rows: [
          ['A', '$42$', '$18$'],
          ['B', '$38$', '$33$'],
          ['C', '$45$', '$21$'],
        ],
      },
      choices: [
        'variety C grew taller in full sun than any other variety.',
        'variety B grew 33 cm in shade, more than varieties A (18 cm) and C (21 cm) did in shade.',
        'variety B grew 38 cm in full sun.',
        'all three varieties grew taller in full sun than in shade.',
      ],
      steps: [
        'Read the shade column: A $18$, B $33$, C $21$.',
        'The claim is about shade, and about B compared with the others.',
        'Only B compares the three varieties in shade. A and C are accurate but not about shade; D is accurate but does not single out B.',
      ],
      answer: 'variety B grew 33 cm in shade, more than varieties A (18 cm) and C (21 cm) did in shade.',
    },
  ],
  traps: [
    'An accurate number from the wrong row, column or year.',
    'A choice that is true of the data but does not support the claim.',
    'Over-reading: graphs show what happened, not why.',
  ],
  quickCheck: [
    {
      passage: `A survey asked students how they usually travel to school. A school newsletter reported that walking is more common than cycling among the students surveyed.`,
      visual: travel,
      question: 'Which choice most effectively uses data from the graph to support the newsletter\'s claim?',
      choices: [
        '42% of students take the bus.',
        '19% of students walk, while 12% cycle.',
        'More students travel by car than walk.',
        'Fewer than half of students take the bus.',
      ],
      answer: '19% of students walk, while 12% cycle.',
      why: 'The claim compares walking with cycling, and this choice does exactly that with accurate numbers.',
    },
    {
      passage: `Using the same survey, the school wanted to show that most students do not arrive by car.`,
      visual: travel,
      question: 'Which value from the graph best supports this?',
      choices: ['27% travel by car', '42% take the bus', '12% cycle', '19% walk'],
      answer: '27% travel by car',
      why: 'If 27% come by car, then 73% do not, which is most students.',
    },
  ],
};
