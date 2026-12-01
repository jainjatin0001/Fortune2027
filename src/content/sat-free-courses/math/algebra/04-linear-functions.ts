import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'linear-functions',
  title: 'Linear functions and what they mean',
  summary: 'Use function notation, read a rate of change from a table, and explain slope and intercept in context.',
  minutes: 12,
  goals: [
    'Evaluate $f(x)$ and solve $f(x) = k$',
    'Find a linear function from a table of values',
    'Say what the slope and the intercept mean in a real situation, with units',
  ],
  sections: [
    {
      heading: 'Function notation',
      blocks: [
        { type: 'text', text: 'A linear function is written $f(x) = mx + b$. The notation $f(4)$ means "put $4$ in for $x$". Solving $f(x) = 15$ means "which input gives an output of $15$?" Those are two different questions, and the SAT uses both.' },
      ],
    },
    {
      heading: 'Linear functions in tables',
      blocks: [
        { type: 'text', text: 'In a table, a function is linear when equal steps in $x$ always give equal changes in $y$. The rate of change is that change in $y$ divided by the step in $x$.' },
        { type: 'rule', title: 'Rate of change', text: 'rate $= \\dfrac{\\text{change in output}}{\\text{change in input}}$, the same as slope.' },
        {
          type: 'table',
          head: ['$x$', '$1$', '$3$', '$5$', '$7$'],
          rows: [['$f(x)$', '$4$', '$10$', '$16$', '$22$']],
        },
        {
          type: 'graph',
          x: [-1, 8],
          y: [-2, 24],
          step: 2,
          labelEvery: 2,
          plots: [
            { kind: 'fn', fn: (x) => 3 * x + 1, label: 'f(x) = 3x + 1', labelAt: 1.2 },
            { kind: 'point', x: 1, y: 4 },
            { kind: 'point', x: 3, y: 10 },
            { kind: 'point', x: 5, y: 16 },
            { kind: 'point', x: 7, y: 22 },
            { kind: 'segment', from: [3, 10], to: [5, 10], dashed: true, label: '+2' },
            { kind: 'segment', from: [5, 10], to: [5, 16], dashed: true, label: '+6' },
          ],
          caption: 'Every step of $2$ to the right climbs $6$, so the rate of change is $\\tfrac{6}{2} = 3$. Points from a linear table always sit on one straight line.',
        },
      ],
    },
    {
      heading: 'Slope and intercept in context',
      blocks: [
        {
          type: 'list',
          items: [
            'The **slope** is the amount the output changes for **each one unit** of input. Its units are "output units per input unit".',
            'The **intercept** $b$ is the output when the input is $0$: a starting amount, a fixed fee, an initial height.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A phone plan costs $C(m) = 0.05m + 12$ dollars per month, where $m$ is the number of minutes used. What do $0.05$ and $12$ mean?',
      steps: ['$0.05$ is the slope: each additional minute adds $\\$0.05$ to the bill.', '$12$ is the value when $m = 0$: the fixed monthly fee in dollars.'],
      answer: '$\\$0.05$ per minute; a $\\$12$ fixed fee',
    },
    {
      prompt: 'The table shows a linear function: $f(1) = 4$, $f(3) = 10$, $f(5) = 16$, $f(7) = 22$. Write $f(x)$.',
      steps: ['Each step of $2$ in $x$ adds $6$ to $f(x)$, so the slope is $\\tfrac{6}{2} = 3$.', 'Use $f(1) = 4$: $4 = 3(1) + b$, so $b = 1$.', 'Check: $f(7) = 21 + 1 = 22$.'],
      answer: '$f(x) = 3x + 1$',
    },
    {
      prompt: 'If $f(x) = -2x + 7$, find $f(4)$ and the value of $x$ for which $f(x) = 15$.',
      steps: ['$f(4) = -8 + 7 = -1$.', 'Set $-2x + 7 = 15$: $-2x = 8$, so $x = -4$.'],
      answer: '$f(4) = -1$; $x = -4$',
    },
  ],
  traps: [
    'Don\'t mix up $f(4)$ (an output) with "$f(x) = 4$" (find the input).',
    'A table can list $x$ values with uneven gaps. Divide the change in $y$ by the actual change in $x$, not by $1$.',
    'In context answers, the intercept is about the input being $0$, which may be "at the start", not "at the end".',
  ],
  quickCheck: [
    {
      question: 'A tank holds $900$ liters of water and drains at $15$ liters per minute. Which function gives the liters left after $t$ minutes?',
      choices: ['$V(t) = 15t + 900$', '$V(t) = 900 - 15t$', '$V(t) = 900t - 15$', '$V(t) = 15 - 900t$'],
      answer: '$V(t) = 900 - 15t$',
      why: 'It starts at $900$ (the intercept) and loses $15$ each minute (slope $-15$).',
    },
    {
      question: 'If $g(x) = 4x - 9$, what is $g(5) - g(2)$?',
      answer: '$12$',
      why: 'The input rises by $3$ and the slope is $4$, so the output rises by $12$. Directly: $11 - (-1) = 12$.',
    },
  ],
};
