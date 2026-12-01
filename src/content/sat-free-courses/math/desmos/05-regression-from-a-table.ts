import type { Lesson } from '../../types';

/** Illustrative data for the line-of-best-fit picture: y ≈ 1.97x + 3.06. */
const data: [number, number][] = [
  [0, 3],
  [1, 5.1],
  [2, 6.9],
  [3, 9.2],
  [4, 10.8],
];

export const lesson: Lesson = {
  slug: 'regression-from-a-table',
  title: 'Regression from a table',
  summary: 'Put a table of values into Desmos and fit a line, parabola or exponential to find the function behind it, exactly or as a best fit.',
  minutes: 14,
  goals: [
    'Enter a table of values in Desmos',
    'Fit linear, quadratic and exponential models with the ~ symbol',
    'Read the fitted constants and use $R^2$ to tell an exact fit from an approximate one',
  ],
  sections: [
    {
      heading: 'When to reach for regression',
      blocks: [
        { type: 'text', text: 'Some questions give a table of $x$ and $f(x)$ values and ask "Which equation defines $f$?" or "Which equation best models the data?" Instead of working out slopes and checking each choice, let Desmos find the equation.' },
      ],
    },
    {
      heading: 'Three steps',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Make a table:** click + at the top left and choose "table". The columns are named $x_1$ and $y_1$. Type the values in.',
            '**Type a model on a new line,** using ~ (tilde, "is approximately") instead of =. The constants can be any letters you choose.',
            '**Read the results** that appear under the line: the constants, and $R^2$.',
          ],
        },
        {
          type: 'table',
          head: ['Model', 'Type', 'Use when'],
          rows: [
            ['Linear', '$y_1 \\sim mx_1 + b$', 'Equal steps in $x$ give equal changes in $y$'],
            ['Quadratic', '$y_1 \\sim ax_1^2 + bx_1 + c$', 'The values rise then fall, or fall then rise'],
            ['Exponential', '$y_1 \\sim a \\cdot b^{x_1}$', 'Equal steps in $x$ multiply $y$ by the same factor'],
          ],
        },
        { type: 'rule', title: 'What R² tells you', text: '$R^2 = 1$ means the model goes through every point exactly: the table comes from that function. $R^2$ close to $1$ (say $0.98$) means a good fit for real data that is not perfectly regular.' },
      ],
    },
    {
      heading: 'A best fit for real data',
      blocks: [
        {
          type: 'graph',
          x: [-1, 5],
          y: [0, 12],
          labelEvery: [1, 2],
          plots: [
            { kind: 'fn', fn: (x) => 1.97 * x + 3.06, ink: 'accent', label: 'y = 1.97x + 3.06', labelAt: 1 },
            ...data.map(([x, y]) => ({ kind: 'point' as const, x, y, ink: 'ink' as const })),
          ],
          caption: 'Five points from a table (illustrative data) and the line Desmos fits with $y_1 \\sim mx_1 + b$: $m \\approx 1.97$, $b \\approx 3.06$, $R^2 \\approx 0.998$.',
        },
        { type: 'callout', tone: 'desmos', title: 'Predicting from the fit', text: 'After the regression, the letters $m$ and $b$ keep their fitted values. Type $m \\cdot 10 + b$ on a new line to predict $y$ when $x = 10$.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'For the linear function $f$, the table shows three values of $x$ and $f(x)$. Which equation defines $f$?',
      visual: {
        type: 'table',
        head: ['$x$', '$f(x)$'],
        rows: [
          ['$2$', '$7$'],
          ['$5$', '$16$'],
          ['$9$', '$28$'],
        ],
      },
      choices: ['$f(x) = 3x + 1$', '$f(x) = 3x - 1$', '$f(x) = 4x - 1$', '$f(x) = 2x + 3$'],
      steps: [
        'Enter the table, then type $y_1 \\sim mx_1 + b$.',
        'Desmos gives $m = 3$, $b = 1$ and $R^2 = 1$, an exact fit.',
        'By hand: slope $\\frac{16 - 7}{5 - 2} = 3$, then $7 = 3(2) + b$ gives $b = 1$.',
      ],
      answer: '$f(x) = 3x + 1$',
    },
    {
      prompt: 'The table shows values of an exponential function $g$. Which equation defines $g$?',
      visual: {
        type: 'table',
        head: ['$x$', '$g(x)$'],
        rows: [
          ['$0$', '$5$'],
          ['$1$', '$10$'],
          ['$2$', '$20$'],
          ['$3$', '$40$'],
        ],
      },
      choices: ['$g(x) = 5x + 5$', '$g(x) = 2 \\cdot 5^x$', '$g(x) = 5 \\cdot 2^x$', '$g(x) = 10^x$'],
      steps: [
        'Type $y_1 \\sim a \\cdot b^{x_1}$.',
        'Desmos gives $a = 5$, $b = 2$, $R^2 = 1$.',
        'Check: the starting value is $5$ and each step doubles.',
      ],
      answer: '$g(x) = 5 \\cdot 2^x$',
    },
  ],
  traps: [
    'Typing = instead of ~, which tells Desmos to graph an equation rather than fit one.',
    'Using $e$ as a constant name; Desmos reads it as $2.718\\ldots$, so choose letters like $a$, $b$, $m$.',
    'Picking a linear model for data that multiplies by a constant factor (exponential).',
    'Rounding the fitted constants too early when the question asks for a prediction.',
  ],
  quickCheck: [
    {
      question: 'A quadratic function $h$ has $h(0) = 3$, $h(1) = 2$, $h(2) = 3$ and $h(3) = 6$. What is $h(5)$?',
      answer: '$18$',
      why: 'Fit $y_1 \\sim ax_1^2 + bx_1 + c$: $a = 1$, $b = -2$, $c = 3$, so $h(x) = x^2 - 2x + 3$ and $h(5) = 25 - 10 + 3 = 18$.',
    },
    {
      question: 'A linear regression on some data gives $R^2 = 1$. What does this mean?',
      choices: ['The line passes through every data point', 'The slope is $1$', 'The line passes through $(0, 1)$', 'The data are not linear'],
      answer: 'The line passes through every data point',
      why: '$R^2 = 1$ means a perfect fit. It says nothing about the slope or the intercept.',
    },
  ],
};
