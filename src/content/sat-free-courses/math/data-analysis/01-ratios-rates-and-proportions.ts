import type { FigureShape, Lesson } from '../../types';

/** Tape diagram: 3 parts boys, 5 parts girls, each part = 5 students. */
const tape: FigureShape[] = [
  ...Array.from({ length: 8 }, (_, i): FigureShape => ({
    kind: 'polygon',
    points: [
      [20 + i * 55, 30],
      [75 + i * 55, 30],
      [75 + i * 55, 80],
      [20 + i * 55, 80],
    ],
    fill: true,
    ink: i < 3 ? 'accent' : 'ink',
  })),
  ...Array.from({ length: 8 }, (_, i): FigureShape => ({ kind: 'label', at: [47.5 + i * 55, 55], text: '5', italic: false })),
  { kind: 'label', at: [102.5, 14], text: 'boys: 3 parts = 15', size: 'sm', italic: false },
  { kind: 'label', at: [322.5, 14], text: 'girls: 5 parts = 25', size: 'sm', italic: false },
  { kind: 'label', at: [240, 100], text: '8 parts = 40 students, so 1 part = 5', size: 'sm', italic: false },
];

export const lesson: Lesson = {
  slug: 'ratios-rates-and-proportions',
  title: 'Ratios, rates and proportions',
  summary: 'Split totals in a given ratio, scale recipes and maps, and use unit rates and direct variation.',
  minutes: 14,
  goals: [
    'Tell part-to-part ratios from part-to-whole ratios',
    'Set up and solve a proportion',
    'Work with unit rates and direct variation $y = kx$',
  ],
  sections: [
    {
      heading: 'Ratios compare amounts',
      blocks: [
        { type: 'text', text: 'A ratio of boys to girls of $3 : 5$ means that for every $3$ boys there are $5$ girls. It does **not** mean there are $3$ boys. The total is $3 + 5 = 8$ parts, so boys are $\\tfrac{3}{8}$ of the class and girls are $\\tfrac{5}{8}$.' },
        { type: 'figure', width: 480, height: 112, shapes: tape, caption: 'A class of $40$ in the ratio $3 : 5$. Find the size of one part first, then multiply.', maxWidth: 520 },
        { type: 'rule', title: 'Part-to-part vs part-to-whole', text: 'Boys : girls $= 3 : 5$ is part-to-part. Boys : all students $= 3 : 8$ is part-to-whole. Read the question to see which one it wants.' },
      ],
    },
    {
      heading: 'Proportions',
      blocks: [
        { type: 'text', text: 'A proportion says two ratios are equal. Line up matching units on top and bottom, then cross-multiply.' },
        { type: 'math', tex: '\\frac{4 \\text{ cups}}{18 \\text{ cookies}} = \\frac{x \\text{ cups}}{45 \\text{ cookies}} \\;\\Rightarrow\\; 18x = 180 \\;\\Rightarrow\\; x = 10' },
      ],
    },
    {
      heading: 'Rates and direct variation',
      blocks: [
        { type: 'text', text: 'A **rate** compares two different units, like miles per hour or dollars per pound. A **unit rate** is the amount for one unit: $156$ miles on $6$ gallons is $26$ miles per gallon.' },
        { type: 'rule', title: 'Distance, rate, time', text: '$d = r \\times t$. Rearranged: $r = \\dfrac{d}{t}$ and $t = \\dfrac{d}{r}$.' },
        { type: 'text', text: 'When $y$ **varies directly** with $x$, $y = kx$ for a constant $k$. The graph is a straight line through the origin, and $\\tfrac{y}{x}$ is the same for every pair.' },
        {
          type: 'graph',
          x: [0, 11],
          y: [0, 40],
          step: [1, 5],
          axisLabels: ['x', 'y'],
          plots: [
            { kind: 'fn', fn: (x) => 3.5 * x, label: 'y = 3.5x', labelAt: 8 },
            { kind: 'point', x: 4, y: 14, label: '(4, 14)', labelPos: 'se' },
            { kind: 'point', x: 10, y: 35, ink: 'accent', label: '(10, 35)', labelPos: 'se' },
          ],
          caption: 'Direct variation from Example 4: $k = \\tfrac{14}{4} = 3.5$, so every point on the line has $\\tfrac{y}{x} = 3.5$.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A class of $40$ students has boys and girls in the ratio $3 : 5$. How many girls are there?',
      steps: ['Total parts: $3 + 5 = 8$.', 'One part: $40 \\div 8 = 5$ students.', 'Girls: $5 \\times 5 = 25$.'],
      answer: '$25$ girls',
    },
    {
      prompt: 'A recipe uses $4$ cups of flour for $18$ cookies. How many cups are needed for $45$ cookies?',
      steps: ['$\\dfrac{4}{18} = \\dfrac{x}{45}$.', 'Cross-multiply: $18x = 180$, so $x = 10$.'],
      answer: '$10$ cups',
    },
    {
      prompt: 'A car travels $156$ miles on $6$ gallons of fuel. At the same rate, how many gallons does it need for $260$ miles?',
      steps: ['Unit rate: $156 \\div 6 = 26$ miles per gallon.', 'Gallons: $260 \\div 26 = 10$.'],
      answer: '$10$ gallons',
    },
    {
      prompt: '$y$ varies directly with $x$, and $y = 14$ when $x = 4$. What is $y$ when $x = 10$?',
      steps: ['$k = \\dfrac{14}{4} = 3.5$, so $y = 3.5x$.', '$y = 3.5 \\times 10 = 35$.'],
      answer: '$35$',
    },
  ],
  traps: [
    'In a $3 : 5$ ratio, $3$ is not a count. Find the size of one part first.',
    'Keep units in the same place in both fractions of a proportion (cups over cookies on both sides).',
    'A line that does not pass through the origin is linear but **not** direct variation.',
  ],
  quickCheck: [
    {
      question: 'A bag has red and blue marbles in the ratio $2 : 7$. There are $54$ marbles. How many are red?',
      answer: '$12$',
      why: '$9$ parts, so one part is $54 \\div 9 = 6$; red is $2 \\times 6 = 12$.',
    },
    {
      question: 'A printer prints $45$ pages in $3$ minutes. At this rate, how many pages does it print in $8$ minutes?',
      answer: '$120$',
      why: 'Unit rate $15$ pages per minute, times $8$.',
    },
    {
      question: 'On a map, $1$ cm represents $25$ km. Two towns are $7.4$ cm apart on the map. How far apart are they?',
      choices: ['$18.5$ km', '$32.4$ km', '$185$ km', '$1{,}850$ km'],
      answer: '$185$ km',
      why: '$7.4 \\times 25 = 185$.',
    },
  ],
};
