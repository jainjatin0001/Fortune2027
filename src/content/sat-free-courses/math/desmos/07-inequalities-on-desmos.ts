import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'inequalities-on-desmos',
  title: 'Inequalities and shaded regions',
  summary: 'Graph inequalities to see their solution regions, find where regions overlap, and test which points are solutions.',
  minutes: 13,
  goals: [
    'Enter inequalities with < , > , ≤ and ≥ and read the shaded region',
    'Tell solid boundaries (included) from dashed ones (not included)',
    'Find which point lies in the solution region of a system of inequalities',
  ],
  sections: [
    {
      heading: 'Typing inequalities',
      blocks: [
        { type: 'text', text: 'Type $<$ and $>$ directly; type <= for $\\le$ and >= for $\\ge$. Desmos shades the side of the boundary where the inequality is true.' },
        {
          type: 'table',
          head: ['Symbol', 'Boundary', 'Points on the boundary'],
          rows: [
            ['$<$ or $>$', 'Dashed', 'Not solutions'],
            ['$\\le$ or $\\ge$', 'Solid', 'Solutions'],
          ],
        },
        { type: 'callout', tone: 'note', title: 'One-variable inequalities', text: 'An inequality with only $x$, like $3x - 4 \\ge 2x + 1$, shades a vertical strip: everything to the right of $x = 5$. With only $y$, it shades a horizontal strip.' },
      ],
    },
    {
      heading: 'Systems: look for the overlap',
      blocks: [
        { type: 'text', text: 'Type each inequality on its own line. Each one shades in its own colour, and the solutions to the system are where **all** the shadings overlap.' },
        {
          type: 'graph',
          x: [-2, 7],
          y: [-5, 8],
          labelEvery: [1, 2],
          plots: [
            { kind: 'shade', fn: (x) => Math.min(-x + 6, 8), side: 'below', ink: 'accent' },
            { kind: 'shade', fn: (x) => Math.max(2 * x - 3, -5), side: 'above', ink: 'good' },
            { kind: 'fn', fn: (x) => -x + 6, ink: 'accent', label: 'y ≤ −x + 6', labelAt: 5.3 },
            { kind: 'fn', fn: (x) => 2 * x - 3, ink: 'good', dashed: true, label: 'y > 2x − 3', labelAt: 4.6 },
            { kind: 'point', x: 1, y: 2, ink: 'ink', label: '(1, 2)', labelPos: 'sw' },
            { kind: 'point', x: 5, y: 0, ink: 'bad', label: '(5, 0)', labelPos: 'se' },
          ],
          caption: 'The system $y \\le -x + 6$ and $y > 2x - 3$. The solutions lie where both shadings overlap, to the left of where the lines cross at $(3, 3)$. The point $(1, 2)$ is in the overlap; $(5, 0)$ is not.',
        },
        { type: 'callout', tone: 'desmos', title: 'Test a point', text: 'Type the point from each choice, e.g. $(1, 2)$, on its own line. It appears on the graph and you can see which shading it sits in. A point exactly on a dashed boundary is not a solution.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Which point is a solution to the system $y \\le -x + 6$ and $y > 2x - 3$?',
      choices: ['$(4, 4)$', '$(0, -4)$', '$(1, 2)$', '$(5, 0)$'],
      steps: [
        'Graph both inequalities and plot each choice.',
        'Only $(1, 2)$ sits in the overlap.',
        'Check: $2 \\le 5$ is true and $2 > -1$ is true. For $(5, 0)$: $0 > 7$ is false.',
      ],
      answer: '$(1, 2)$',
    },
    {
      prompt: 'Which inequality is shown by a solid line through $(0, -2)$ and $(1, 1)$, with the region above the line shaded?',
      choices: ['$y > 3x - 2$', '$y \\ge 3x - 2$', '$y \\le 3x - 2$', '$y \\ge -2x + 3$'],
      steps: [
        'The line through $(0, -2)$ and $(1, 1)$ has slope $3$ and intercept $-2$: $y = 3x - 2$.',
        'Solid means the boundary is included ($\\ge$ or $\\le$); shaded above means $\\ge$.',
        'Graph the choices to confirm which matches.',
      ],
      answer: '$y \\ge 3x - 2$',
    },
  ],
  traps: [
    'Counting a point on a dashed boundary as a solution.',
    'Choosing a point inside only one of the shaded regions.',
    'Reversing the shading when the inequality is written with $y$ on the right, like $2x - 3 < y$. Desmos handles it correctly, so trust the graph over your guess.',
  ],
  quickCheck: [
    {
      question: 'Which value of $x$ satisfies $3x - 4 \\ge 2x + 1$?',
      choices: ['$0$', '$3$', '$4$', '$5$'],
      answer: '$5$',
      why: 'The inequality simplifies to $x \\ge 5$, and Desmos shades everything from $x = 5$ to the right, including the solid boundary.',
    },
    {
      question: 'Is the point $(2, 4)$ a solution of $y < x + 2$?',
      choices: ['Yes', 'No'],
      answer: 'No',
      why: '$(2, 4)$ lies exactly on the dashed line $y = x + 2$, and $4 < 4$ is false.',
    },
  ],
};
