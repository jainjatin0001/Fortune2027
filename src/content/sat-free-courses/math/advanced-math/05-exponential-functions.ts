import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'exponential-functions',
  title: 'Exponential growth and decay',
  summary: 'Build and read models like $a(1 + r)^t$, handle doubling and half-life, and tell exponential from linear.',
  minutes: 16,
  goals: [
    'Read the starting value and growth or decay rate from $f(t) = a \\cdot b^t$',
    'Write models for percent change, doubling and half-life',
    'Tell linear from exponential change in words, tables and graphs',
  ],
  sections: [
    {
      heading: 'The shape of an exponential model',
      blocks: [
        { type: 'math', tex: 'f(t) = a \\cdot b^{\\,t}' },
        {
          type: 'list',
          items: [
            '$a$ is the **starting value**, the output when $t = 0$.',
            '$b$ is the **growth factor**: the output is multiplied by $b$ each time $t$ goes up by $1$.',
            '$b > 1$ means growth; $0 < b < 1$ means decay.',
          ],
        },
        {
          type: 'table',
          head: ['Situation', 'Growth factor $b$'],
          rows: [
            ['Increases by $r\\%$ per period', '$1 + \\tfrac{r}{100}$, e.g. $4\\%$ growth: $1.04$'],
            ['Decreases by $r\\%$ per period', '$1 - \\tfrac{r}{100}$, e.g. $15\\%$ loss: $0.85$'],
            ['Doubles every $k$ units of time', '$2^{t/k}$'],
            ['Halves every $k$ units of time (half-life)', '$\\left(\\tfrac{1}{2}\\right)^{t/k}$'],
          ],
        },
      ],
    },
    {
      heading: 'Linear versus exponential',
      blocks: [
        { type: 'rule', title: 'Add or multiply?', text: 'Linear change **adds** the same amount each step. Exponential change **multiplies** by the same factor each step. In a table, check differences for linear and ratios for exponential.' },
        {
          type: 'graph',
          x: [-1, 5],
          y: [-2, 34],
          step: [1, 2],
          labelEvery: [1, 4],
          plots: [
            { kind: 'fn', fn: (x) => 2 * x + 1, ink: 'ink', label: 'linear: y = 2x + 1', labelAt: 4.6 },
            { kind: 'fn', fn: (x) => 2 ** x, label: 'exponential: y = 2ˣ', labelAt: 4.2 },
          ],
          caption: 'Both start small, but doubling soon overtakes adding $2$. By $x = 5$ the exponential is at $32$ and the line is only at $11$.',
        },
        {
          type: 'graph',
          x: [0, 7],
          y: [0, 72],
          step: [1, 8],
          axisLabels: ['t (days)', 'grams'],
          plots: [
            { kind: 'fn', fn: (t) => 64 * 0.5 ** t, label: 'A = 64(½)ᵗ', labelAt: 1.4 },
            { kind: 'point', x: 1, y: 32, label: '32' },
            { kind: 'point', x: 2, y: 16, label: '16' },
            { kind: 'point', x: 3, y: 8, label: '8' },
          ],
          caption: 'Decay with a half-life of $1$ day: each day the amount is multiplied by $\\tfrac{1}{2}$. It gets close to $0$ but never reaches it.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A town of $12{,}000$ people grows by $3\\%$ per year. Write a model for the population after $t$ years and estimate it after $2$ years.',
      steps: ['Starting value $12{,}000$, growth factor $1.03$: $P(t) = 12000(1.03)^t$.', '$P(2) = 12000 \\times 1.0609 = 12730.8$.'],
      answer: '$P(t) = 12000(1.03)^t$; about $12{,}731$ people',
    },
    {
      prompt: 'A car bought for $24{,}000$ dollars loses $15\\%$ of its value each year. What is it worth after $3$ years, to the nearest dollar?',
      steps: ['Decay factor $1 - 0.15 = 0.85$: $V(t) = 24000(0.85)^t$.', '$0.85^3 = 0.614125$, so $V(3) = 24000 \\times 0.614125 = 14739$.'],
      answer: '$14{,}739$ dollars',
    },
    {
      prompt: 'A colony of $500$ bacteria doubles every $4$ hours. How many bacteria are there after $12$ hours?',
      steps: ['Model: $N(t) = 500 \\cdot 2^{t/4}$.', '$t = 12$: $2^{12/4} = 2^3 = 8$, so $N = 4000$.'],
      answer: '$4{,}000$',
    },
    {
      prompt: 'A table shows $y = 5, 15, 45, 135$ for $x = 0, 1, 2, 3$. Is the relationship linear or exponential? Write it.',
      steps: ['Differences: $10, 30, 90$, not constant, so it is not linear.', 'Ratios: $15 \\div 5 = 3$, $45 \\div 15 = 3$, $135 \\div 45 = 3$: constant, so exponential with $b = 3$.', 'Starting value at $x = 0$ is $5$.'],
      answer: 'Exponential: $y = 5 \\cdot 3^x$',
    },
  ],
  traps: [
    '$3\\%$ growth is a factor of $1.03$, not $1.3$ or $0.03$.',
    'A $15\\%$ decrease is a factor of $0.85$, not $0.15$ (that would be keeping only $15\\%$).',
    '"Doubles every $4$ hours" is $2^{t/4}$, not $2^{4t}$.',
    'The starting value is the output at time $0$, which may not be the first number in a table.',
  ],
  quickCheck: [
    {
      question: 'The function $f(t) = 250(0.92)^t$ models a quantity after $t$ years. Which statement is true?',
      choices: ['It grows by $92\\%$ each year', 'It decreases by $8\\%$ each year', 'It decreases by $92\\%$ each year', 'It decreases by $0.92$ each year'],
      answer: 'It decreases by $8\\%$ each year',
      why: 'The factor $0.92 = 1 - 0.08$ keeps $92\\%$ each year, so $8\\%$ is lost.',
    },
    {
      question: 'A sample of $800$ grams halves every $5$ days. How many grams remain after $15$ days?',
      answer: '$100$',
      why: '$15$ days is $3$ half-lives: $800 \\to 400 \\to 200 \\to 100$.',
    },
    {
      question: 'Which list of $y$-values, for $x = 0, 1, 2, 3$, could come from an exponential function?',
      choices: ['$2, 5, 8, 11$', '$2, 6, 18, 54$', '$2, 4, 8, 12$', '$2, 3, 5, 8$'],
      answer: '$2, 6, 18, 54$',
      why: 'Each value is $3$ times the one before. The first list adds $3$ each time (linear); the others follow neither pattern.',
    },
  ],
};
