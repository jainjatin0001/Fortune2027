import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'systems-and-intersections',
  title: 'Systems and intersection points',
  summary: 'Graph both equations of a system as given, click where they cross, and read the number of solutions from the picture.',
  minutes: 13,
  goals: [
    'Enter equations in any form (no need to solve for $y$)',
    'Read the solution of a system from an intersection point',
    'Recognise no solution (parallel) and infinitely many solutions (same line) on a graph',
  ],
  sections: [
    {
      heading: 'Type the system exactly as given',
      blocks: [
        { type: 'text', text: 'Desmos accepts equations in any form, including $2x + 3y = 12$. There is no need to rearrange into $y = mx + b$. Type each equation on its own line, then click where the graphs cross.' },
        {
          type: 'graph',
          x: [-1, 7],
          y: [-2, 5],
          plots: [
            { kind: 'fn', fn: (x) => (12 - 2 * x) / 3, label: '2x + 3y = 12', labelAt: 0.9 },
            { kind: 'fn', fn: (x) => x - 1, ink: 'ink', label: 'x − y = 1', labelAt: 5.4 },
            { kind: 'point', x: 3, y: 2, ink: 'accent', label: '(3, 2)', labelPos: 'se' },
          ],
          caption: 'The system $2x + 3y = 12$, $x - y = 1$: the lines cross at $(3, 2)$, so $x = 3$ and $y = 2$.',
        },
        { type: 'rule', title: 'Both coordinates count here', text: 'For a system, the solution is the whole point $(x, y)$. Read the question: it may ask for $x$, for $y$, or for a combination such as $x + y$ or $xy$.' },
      ],
    },
    {
      heading: 'How many solutions?',
      blocks: [
        {
          type: 'table',
          head: ['What you see', 'Number of solutions', 'Algebra reason'],
          rows: [
            ['Lines cross once', 'Exactly one', 'Different slopes'],
            ['Lines never meet (parallel)', 'None', 'Same slope, different intercepts'],
            ['Only one line visible', 'Infinitely many', 'Same slope and same intercept: one equation is a multiple of the other'],
          ],
        },
        {
          type: 'graph',
          x: [-3, 4],
          y: [-5, 7],
          labelEvery: [1, 2],
          plots: [
            { kind: 'fn', fn: (x) => 2 * x + 1, label: 'y = 2x + 1', labelAt: 2.2 },
            { kind: 'fn', fn: (x) => 2 * x - 3, ink: 'ink', label: 'y = 2x − 3', labelAt: 3.2 },
          ],
          caption: 'Parallel lines never meet, so this system has no solution.',
        },
        { type: 'callout', tone: 'desmos', title: 'Spotting "infinitely many"', text: 'If you type two equations and see only one line, the second is lying exactly on the first. Toggle one off (click its coloured circle) and the line stays: that confirms they are the same line.' },
      ],
    },
    {
      heading: 'Systems with a curve',
      blocks: [
        { type: 'text', text: 'The same method works when one equation is a parabola, a circle or any curve. Desmos marks every crossing, so you can count solutions and read each one. This is where graphing is most valuable: the algebra for a line meeting a parabola takes much longer.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'If $(x, y)$ is the solution to the system $4x - y = 10$ and $x + 2y = 7$, what is $x + y$?',
      steps: [
        'Type both equations as given.',
        'Click the crossing: $(3, 2)$.',
        'The question asks for $x + y = 3 + 2 = 5$.',
      ],
      answer: '$5$',
    },
    {
      prompt: 'How many solutions does the system $y = x^2 - 2x$ and $y = x + 4$ have?',
      choices: ['$0$', '$1$', '$2$', '$3$'],
      steps: [
        'Graph both: the line crosses the parabola twice, at $(-1, 3)$ and $(4, 8)$.',
        'By hand: $x^2 - 3x - 4 = 0$, so $(x - 4)(x + 1) = 0$.',
      ],
      answer: '$2$',
    },
    {
      prompt: 'Which system has no solution?',
      choices: [
        '$y = 3x + 2$ and $y = -3x + 2$',
        '$y = 3x + 2$ and $6x - 2y = 8$',
        '$y = 3x + 2$ and $6x - 2y = -4$',
        '$y = 3x + 2$ and $y = 2x + 3$',
      ],
      steps: [
        'Graph each pair. B: $6x - 2y = 8$ is $y = 3x - 4$, parallel to $y = 3x + 2$, so the lines never meet.',
        'C draws on top of the first line (infinitely many). A and D cross once.',
      ],
      answer: '$y = 3x + 2$ and $6x - 2y = 8$',
    },
  ],
  traps: [
    'Answering with $x$ when the question asks for $y$ or for $x + y$.',
    'Thinking a second line is "missing" when it is actually on top of the first (infinitely many solutions).',
    'Mistyping a minus sign; check each line against the question before clicking.',
  ],
  quickCheck: [
    {
      question: 'The system $3x + 2y = 16$ and $x - 2y = 0$ has solution $(x, y)$. What is $y$?',
      answer: '$2$',
      why: 'The lines cross at $(4, 2)$. Adding the equations gives $4x = 16$ by hand, so $x = 4$ and $y = 2$.',
    },
    {
      question: 'The line $y = 5$ and the circle $x^2 + y^2 = 25$ meet at how many points?',
      choices: ['$0$', '$1$', '$2$', '$4$'],
      answer: '$1$',
      why: 'Graph both: the line touches the top of the circle only at $(0, 5)$.',
    },
  ],
};
