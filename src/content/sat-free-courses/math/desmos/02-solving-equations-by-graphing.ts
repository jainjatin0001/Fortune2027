import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'solving-equations-by-graphing',
  title: 'Solving equations by graphing',
  summary: 'Turn any one-variable equation into two graphs and read the solutions where they meet, or type it directly and read the vertical lines.',
  minutes: 13,
  goals: [
    'Solve an equation by graphing each side as its own function',
    'Use the "type it as is" shortcut that draws solutions as vertical lines',
    'Count the number of solutions, and convert decimal answers to the form in the choices',
  ],
  sections: [
    {
      heading: 'Two sides, two graphs',
      blocks: [
        { type: 'text', text: 'To solve $\\text{left side} = \\text{right side}$, graph $y = \\text{left side}$ and $y = \\text{right side}$. Wherever the graphs meet, the two sides are equal, so the **$x$-coordinate** of each meeting point is a solution.' },
        {
          type: 'graph',
          x: [-1, 6],
          y: [-1, 12],
          labelEvery: [1, 2],
          plots: [
            { kind: 'fn', fn: (x) => 2 * (x + 1), label: 'y = 2(x + 1)', labelAt: 4.4 },
            { kind: 'fn', fn: (x) => x + 5, ink: 'ink', label: 'y = x + 5', labelAt: 1.4 },
            { kind: 'point', x: 3, y: 8, ink: 'accent', label: '(3, 8)', labelPos: 'nw' },
            { kind: 'vline', x: 3, ink: 'muted', dashed: true },
          ],
          caption: 'Solving $2(x + 1) = x + 5$. The graphs meet at $(3, 8)$, so the solution is $x = 3$. The $8$ is just the value of both sides there.',
        },
        { type: 'rule', title: 'Answer with the x', text: 'The solution is the $x$-coordinate of the meeting point. The $y$-coordinate is the value both sides share, and it is a common wrong answer.' },
      ],
    },
    {
      heading: 'The shortcut: type the equation itself',
      blocks: [
        { type: 'text', text: 'If you type an equation that uses only $x$, such as $2(x + 1) = x + 5$, Desmos draws a **vertical line** at each solution. Click the line to see its $x$-value. This is the quickest method when you only need the solutions.' },
        { type: 'callout', tone: 'desmos', title: 'Moving everything to one side also works', text: 'Graph $y = \\text{left} - \\text{right}$. The solutions are its $x$-intercepts, which Desmos marks with grey dots.' },
      ],
    },
    {
      heading: 'Equations with more than one solution',
      blocks: [
        {
          type: 'graph',
          x: [-4, 5],
          y: [-1, 12],
          labelEvery: [1, 2],
          plots: [
            { kind: 'fn', fn: (x) => x * x, label: 'y = x²', labelAt: -3.1 },
            { kind: 'fn', fn: (x) => x + 6, ink: 'ink', label: 'y = x + 6', labelAt: 4.2 },
            { kind: 'point', x: -2, y: 4, ink: 'accent', label: '(−2, 4)', labelPos: 'nw' },
            { kind: 'point', x: 3, y: 9, ink: 'accent', label: '(3, 9)', labelPos: 'se' },
          ],
          caption: '$x^2 = x + 6$ has two solutions: $x = -2$ and $x = 3$.',
        },
        { type: 'text', text: 'Count the meeting points to count the solutions. Zoom out once before deciding, because a second meeting point can sit outside the first window.' },
      ],
    },
    {
      heading: 'Decimals versus exact answers',
      blocks: [
        { type: 'text', text: 'Desmos gives decimals such as $1.667$. If the choices are fractions or roots, compute each choice\'s decimal (type it into Desmos) and match. For a grid-in answer, enter an exact fraction like $5/3$ rather than a rounded decimal when possible.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'What is the solution to $3(x - 2) + 4 = 5x - 12$?',
      steps: [
        'Type $3(x - 2) + 4 = 5x - 12$ directly. A vertical line appears at $x = 5$.',
        'Or graph both sides: they meet at $(5, 13)$, and the answer is the $x$-value, $5$.',
        'Check: $3(3) + 4 = 13$ and $25 - 12 = 13$.',
      ],
      answer: '$x = 5$',
    },
    {
      prompt: 'How many real solutions does $x^2 - 4 = 2x - 6$ have?',
      choices: ['$0$', '$1$', '$2$', 'Infinitely many'],
      steps: [
        'Graph $y = x^2 - 4$ and $y = 2x - 6$.',
        'The line passes below the parabola everywhere; zooming out confirms the graphs never meet.',
        'Algebra agrees: $x^2 - 2x + 2 = 0$ has discriminant $4 - 8 < 0$.',
      ],
      answer: '$0$',
    },
    {
      prompt: 'What is the positive solution to $\\sqrt{x + 7} = x - 5$?',
      steps: [
        'Type $\\sqrt{x + 7} = x - 5$. Desmos draws one vertical line, at $x = 9$.',
        'Squaring by hand gives $x^2 - 11x + 18 = 0$, so $x = 2$ or $x = 9$; but $x = 2$ makes the right side negative, so it does not work.',
        'The graph shows only real solutions, so it skips the false one automatically.',
      ],
      answer: '$x = 9$',
    },
  ],
  traps: [
    'Giving the $y$-coordinate of the meeting point as the solution.',
    'Deciding there is only one solution without zooming out.',
    'Choosing the nearest-looking fraction instead of checking each choice\'s decimal value.',
  ],
  quickCheck: [
    {
      question: 'What is the solution to $\\frac{x}{3} + 4 = \\frac{x}{2} - 1$?',
      answer: '$x = 30$',
      why: 'Typing the equation gives a vertical line at $x = 30$. By hand, multiply by $6$: $2x + 24 = 3x - 6$.',
    },
    {
      question: 'The equation $|x - 2| = 5$ has two solutions. What is their sum?',
      choices: ['$-3$', '$4$', '$7$', '$10$'],
      answer: '$4$',
      why: 'Desmos draws vertical lines at $x = -3$ and $x = 7$; their sum is $4$.',
    },
  ],
};
