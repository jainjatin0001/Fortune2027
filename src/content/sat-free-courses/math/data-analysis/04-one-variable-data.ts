import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'one-variable-data',
  title: 'Mean, median, range and spread',
  summary: 'Find centre and spread from lists, tables, dot plots, histograms and box plots, and know what an outlier does to each.',
  minutes: 18,
  goals: [
    'Calculate mean, median, mode and range from any display',
    'Read dot plots, histograms and box plots',
    'Compare standard deviations and explain the effect of outliers',
  ],
  sections: [
    {
      heading: 'Measures of centre',
      blocks: [
        {
          type: 'table',
          head: ['Measure', 'How to find it', 'For $4, 7, 7, 9, 13$'],
          rows: [
            ['Mean', 'Sum of values $\\div$ number of values', '$40 \\div 5 = 8$'],
            ['Median', 'Middle value when sorted (mean of the two middle values if the count is even)', '$7$'],
            ['Mode', 'Most frequent value', '$7$'],
            ['Range', 'Largest minus smallest', '$13 - 4 = 9$'],
          ],
        },
        { type: 'rule', title: 'Mean from a total', text: 'sum $=$ mean $\\times$ count. Many SAT questions give a mean and ask for a missing value; turn the mean into a total first.' },
      ],
    },
    {
      heading: 'Reading data displays',
      blocks: [
        { type: 'text', text: 'A **dot plot** shows every value. Count the dots to find the number of values, then count from the left to find the median.' },
        {
          type: 'dotPlot',
          min: 0,
          max: 6,
          values: [1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 5, 5],
          xLabel: 'books read in a month',
          caption: '$20$ students. The $10$th and $11$th values (counting from the left) are both $3$, so the median is $3$. The mean is $\\tfrac{58}{20} = 2.9$.',
        },
        { type: 'text', text: 'A **histogram** groups values into intervals. You can find which interval holds the median, but not the exact values.' },
        {
          type: 'bars',
          histogram: true,
          categories: ['50–60', '60–70', '70–80', '80–90', '90–100'],
          values: [2, 5, 9, 6, 3],
          yMax: 10,
          yStep: 2,
          highlight: [2],
          xLabel: 'test score',
          yLabel: 'students',
          caption: '$25$ scores. The median is the $13$th value: $2 + 5 = 7$ fall below $70$, and the next $9$ cover the $8$th to $16$th, so the median is in the $70$–$80$ interval.',
        },
        { type: 'text', text: 'A **box plot** shows the five-number summary. The box covers the middle half of the data; its width is the **interquartile range** (IQR $= Q3 - Q1$).' },
        {
          type: 'boxPlot',
          min: 10,
          max: 45,
          step: 5,
          five: [12, 18, 24, 30, 41],
          xLabel: 'minutes spent on homework',
          caption: 'Median $24$, IQR $= 30 - 18 = 12$, range $= 41 - 12 = 29$.',
        },
      ],
    },
    {
      heading: 'Spread and outliers',
      blocks: [
        { type: 'text', text: '**Standard deviation** measures how far values typically are from the mean. The SAT never asks you to calculate it, only to compare: data bunched close to the mean has a smaller standard deviation than data spread out.' },
        {
          type: 'list',
          items: [
            'An **outlier** pulls the mean towards it much more than the median.',
            'Adding the same number to every value raises the mean and median by that number but leaves the range and standard deviation unchanged.',
            'For skewed data or data with outliers, the median describes a typical value better than the mean.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'The data set $4, 7, 7, 9, 13$ gains one more value, $50$. What happens to the mean and the median?',
      steps: ['New mean: $\\dfrac{40 + 50}{6} = 15$ (up from $8$).', 'New median: values $4, 7, 7, 9, 13, 50$; middle two are $7$ and $9$, so $8$ (up from $7$).'],
      answer: 'Mean rises by $7$, median by only $1$',
    },
    {
      prompt: 'A student\'s mean on $5$ tests is $84$. What score on the $6$th test would raise the mean to $86$?',
      steps: ['Current total: $5 \\times 84 = 420$.', 'Needed total: $6 \\times 86 = 516$.', 'Sixth score: $516 - 420 = 96$.'],
      answer: '$96$',
    },
    {
      prompt: 'Data set A is $10, 10, 10, 10, 10$ and data set B is $2, 6, 10, 14, 18$. Compare their means and standard deviations.',
      steps: ['Both means are $10$.', 'Every A value equals the mean; B values are spread up to $8$ away.'],
      answer: 'Same mean; B has the larger standard deviation',
    },
  ],
  traps: [
    'Forgetting to sort the data before finding the median.',
    'With an even number of values, the median is the mean of the two middle values.',
    'On a dot plot or frequency table, each value counts as many times as it appears.',
  ],
  quickCheck: [
    {
      question: 'Using the box plot of homework minutes above, what is the interquartile range?',
      answer: '$12$',
      why: '$Q3 - Q1 = 30 - 18$.',
    },
    {
      question: 'The mean of four numbers is $15$. Three of them are $10$, $12$ and $20$. What is the fourth?',
      answer: '$18$',
      why: 'Total $= 4 \\times 15 = 60$, and $60 - 42 = 18$.',
    },
    {
      question: 'Every value in a data set is increased by $5$. Which statement is true?',
      choices: ['The mean and the range both increase by $5$', 'The mean increases by $5$; the range is unchanged', 'The mean is unchanged; the range increases by $5$', 'Neither changes'],
      answer: 'The mean increases by $5$; the range is unchanged',
      why: 'The whole data set shifts, so the centre moves but the distance between the largest and smallest values stays the same.',
    },
  ],
};
