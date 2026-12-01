import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'systems-with-no-or-infinitely-many-solutions',
  title: 'Systems with no solution or infinitely many',
  summary: 'Use slopes or coefficient ratios to tell parallel lines from the same line, and solve for the missing constant.',
  minutes: 11,
  goals: [
    'Explain no solution and infinitely many solutions as parallel lines and identical lines',
    'Use coefficient ratios to find a missing constant',
  ],
  sections: [
    {
      heading: 'Three possible pictures',
      blocks: [
        {
          type: 'table',
          head: ['Lines', 'Slopes and intercepts', 'Solutions'],
          rows: [
            ['Cross once', 'Different slopes', 'Exactly one'],
            ['Parallel', 'Same slope, different intercepts', 'None'],
            ['Lie on top of each other', 'Same slope, same intercept', 'Infinitely many'],
          ],
        },
        {
          type: 'graph',
          x: [-3, 6],
          y: [-3, 5],
          plots: [
            { kind: 'fn', fn: (x) => (7 - 2 * x) / 3, label: '2x + 3y = 7', labelAt: -2.6 },
            { kind: 'fn', fn: (x) => (5 - 2 * x) / 3, ink: 'ink', dashed: true, label: '4x + 6y = 10', labelAt: 2.4 },
          ],
          caption: 'Example 1: both lines have slope $-\\tfrac{2}{3}$ but different $y$-intercepts ($\\tfrac{7}{3}$ and $\\tfrac{5}{3}$). Parallel lines never meet, so the system has no solution.',
        },
      ],
    },
    {
      heading: 'The ratio test for standard form',
      blocks: [
        { type: 'text', text: 'For $a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$, compare the ratios of matching coefficients.' },
        {
          type: 'list',
          items: [
            'If $\\tfrac{a_1}{a_2} = \\tfrac{b_1}{b_2} = \\tfrac{c_1}{c_2}$, one equation is a multiple of the other: **infinitely many** solutions.',
            'If $\\tfrac{a_1}{a_2} = \\tfrac{b_1}{b_2} \\neq \\tfrac{c_1}{c_2}$, the lines are parallel: **no** solution.',
            'If $\\tfrac{a_1}{a_2} \\neq \\tfrac{b_1}{b_2}$: exactly **one** solution.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'How many solutions does the system $2x + 3y = 7$ and $4x + 6y = 10$ have?',
      steps: ['Ratios: $\\tfrac{2}{4} = \\tfrac{1}{2}$, $\\tfrac{3}{6} = \\tfrac{1}{2}$, $\\tfrac{7}{10}$.', 'The $x$ and $y$ ratios match but the constants do not: parallel lines.'],
      answer: 'No solution',
    },
    {
      prompt: 'For what value of $k$ does the system $3x - 2y = 5$ and $kx - 4y = 10$ have infinitely many solutions?',
      steps: ['The second equation must be a multiple of the first. $-4y$ is $2 \\times (-2y)$ and $10$ is $2 \\times 5$, so the multiple is $2$.', 'Then $k = 2 \\times 3 = 6$.'],
      answer: '$k = 6$',
    },
    {
      prompt: 'For what value of $c$ does the system $y = 4x + 1$ and $8x - 2y = c$ have infinitely many solutions?',
      steps: ['Rewrite the second equation: $-2y = -8x + c$, so $y = 4x - \\tfrac{c}{2}$.', 'Same slope already. For the same line, the intercepts must match: $-\\tfrac{c}{2} = 1$.', '$c = -2$.'],
      answer: '$c = -2$',
    },
  ],
  traps: [
    'Matching slopes alone does not mean infinitely many solutions; check the intercepts too.',
    'Write both equations in the same form before comparing ratios.',
  ],
  quickCheck: [
    {
      question: 'In the system $ax + 5y = 3$ and $2x + 10y = 6$, $a$ is a constant. If the system has infinitely many solutions, what is $a$?',
      answer: '$1$',
      why: 'The second equation is $2$ times the first, since $10 = 2 \\times 5$ and $6 = 2 \\times 3$. So $2 = 2a$.',
    },
    {
      question: 'How many solutions does the system $y = -x + 4$ and $2x + 2y = 3$ have?',
      choices: ['None', 'Exactly one', 'Exactly two', 'Infinitely many'],
      answer: 'None',
      why: 'The second line is $y = -x + 1.5$: same slope as the first, different intercept.',
    },
  ],
};
