import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'sliders-for-unknown-constants',
  title: 'Sliders for unknown constants',
  summary: 'When a question has an unknown constant like k or c, turn it into a slider and watch the graph change until the condition in the question is met.',
  minutes: 14,
  goals: [
    'Create a slider for an unknown constant and set its range and step',
    'Find the value of a constant that makes a system have no solution or one solution',
    'Confirm a slider answer with a quick algebra check',
  ],
  sections: [
    {
      heading: 'Making a slider',
      blocks: [
        { type: 'text', text: 'Type an equation with an extra letter, such as $y = kx + 3$. Desmos offers to "add slider" for $k$. Click it and a slider appears; drag it and the graph moves. Each position of the slider is one possible value of the constant.' },
        {
          type: 'list',
          items: [
            '**Range:** click the numbers at each end of the slider to change them, e.g. from $-20$ to $20$.',
            '**Step:** set the step to $1$ if the answer must be a whole number, or $0.5$ for halves.',
            '**Exact value:** you can always type a value directly, e.g. $k = 4$, instead of dragging.',
          ],
        },
        { type: 'rule', title: 'Drag, watch, read', text: 'Decide what the condition looks like on the graph (lines parallel, parabola touching the $x$-axis, curve through a point). Drag the slider until you see it, then read the value.' },
      ],
    },
    {
      heading: 'What each condition looks like',
      blocks: [
        {
          type: 'table',
          head: ['The question says', 'On the graph', 'Algebra check'],
          rows: [
            ['The system has no solution', 'Two lines are parallel', 'Equal slopes, different intercepts'],
            ['The system has infinitely many solutions', 'The two lines merge into one', 'Same slope and same intercept'],
            ['The quadratic has exactly one real solution', 'The parabola just touches the $x$-axis', 'Discriminant $b^2 - 4ac = 0$'],
            ['The equation has no real solutions', 'The parabola stays above (or below) the $x$-axis', 'Discriminant $< 0$'],
            ['The graph passes through $(p, q)$', 'The curve goes through that point (plot it too)', 'Substitute $x = p$, $y = q$'],
          ],
        },
        {
          type: 'graph',
          x: [-1, 9],
          y: [-5, 21],
          step: [1, 2],
          labelEvery: [1, 2],
          plots: [
            { kind: 'fn', fn: (x) => x * x - 8 * x + 12, ink: 'muted', dashed: true, label: 'c = 12', labelAt: 1.4 },
            { kind: 'fn', fn: (x) => x * x - 8 * x + 16, ink: 'accent', label: 'c = 16', labelAt: 6.8 },
            { kind: 'fn', fn: (x) => x * x - 8 * x + 20, ink: 'ink', dashed: true, label: 'c = 20', labelAt: 1.2 },
            { kind: 'point', x: 4, y: 0, ink: 'accent', label: '(4, 0)', labelPos: 'se' },
          ],
          caption: 'Dragging $c$ in $y = x^2 - 8x + c$. At $c = 12$ the parabola crosses the $x$-axis twice, at $c = 20$ not at all, and at $c = 16$ it touches once.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'In the system $y = kx + 3$ and $y = 4x - 1$, $k$ is a constant. For what value of $k$ does the system have no solution?',
      steps: [
        'Type both equations and add a slider for $k$.',
        'Drag until the lines look parallel: at $k = 4$ they never meet.',
        'Algebra check: equal slopes ($4$) and different intercepts ($3$ and $-1$), so no solution.',
      ],
      answer: '$k = 4$',
    },
    {
      prompt: 'The equation $x^2 - 8x + c = 0$ has exactly one real solution. What is the value of $c$?',
      choices: ['$4$', '$8$', '$16$', '$64$'],
      steps: [
        'Graph $y = x^2 - 8x + c$ with a slider for $c$ (range $0$ to $30$, step $1$).',
        'The parabola touches the $x$-axis once at $c = 16$.',
        'Check: $b^2 - 4ac = 64 - 4c = 0$ gives $c = 16$.',
      ],
      answer: '$16$',
    },
    {
      prompt: 'The graph of $y = ax^2 - 5$ passes through the point $(2, 7)$. What is $a$?',
      steps: [
        'Graph $y = ax^2 - 5$ with a slider for $a$, and also type the point $(2, 7)$.',
        'Drag until the curve passes through the point: $a = 3$.',
        'Check: $7 = 4a - 5$, so $a = 3$.',
      ],
      answer: '$a = 3$',
    },
  ],
  traps: [
    'Leaving the slider range too narrow, so the right value is off the end.',
    'Trusting a dragged value like $3.98$ when the answer is $4$: type the exact value to confirm.',
    'Confusing "no solution" (parallel) with "infinitely many" (same line).',
  ],
  quickCheck: [
    {
      question: 'For what value of $c$ does the system $2x + 3y = 6$ and $4x + 6y = c$ have infinitely many solutions?',
      answer: '$12$',
      why: 'With a slider for $c$, the second line lands exactly on the first at $c = 12$: it is the first equation multiplied by $2$.',
    },
    {
      question: 'The equation $x^2 + 6x + k = 0$ has no real solutions. Which could be the value of $k$?',
      choices: ['$0$', '$5$', '$9$', '$10$'],
      answer: '$10$',
      why: 'At $k = 9$ the parabola touches the $x$-axis; above $9$ it lifts off entirely. Discriminant: $36 - 4k < 0$ when $k > 9$.',
    },
  ],
};
