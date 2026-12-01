import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'nonlinear-systems',
  title: 'Systems with a line and a curve',
  summary: 'Solve a line-and-parabola system by substitution, and use the discriminant to count intersection points.',
  minutes: 14,
  goals: [
    'Solve a system of a linear and a quadratic equation',
    'Find both coordinates of every intersection point',
    'Decide whether a line misses, touches or cuts a parabola',
  ],
  sections: [
    {
      heading: 'Substitute and get a quadratic',
      blocks: [
        { type: 'text', text: 'When both equations are solved for $y$, set the right sides equal. You get a quadratic in $x$; each solution is the $x$-coordinate of an intersection point. Put each $x$ back into the **linear** equation (it is easier) to find $y$.' },
        {
          type: 'graph',
          x: [-1, 6],
          y: [-2, 7],
          plots: [
            { kind: 'fn', fn: (x) => x * x - 4 * x + 3, label: 'y = x² − 4x + 3', labelAt: 4.9 },
            { kind: 'fn', fn: (x) => x - 1, ink: 'ink', label: 'y = x − 1', labelAt: 5.2 },
            { kind: 'point', x: 1, y: 0, ink: 'accent', label: '(1, 0)', labelPos: 'se' },
            { kind: 'point', x: 4, y: 3, ink: 'accent', label: '(4, 3)', labelPos: 'nw' },
          ],
          caption: 'Example 1: the line cuts the parabola twice, so the system has two solutions.',
        },
      ],
    },
    {
      heading: 'How many intersection points?',
      blocks: [
        { type: 'text', text: 'After substituting, look at the discriminant $D = b^2 - 4ac$ of the quadratic you got: $D > 0$ means two intersection points, $D = 0$ means the line just **touches** the curve (one point), and $D < 0$ means they never meet.' },
        {
          type: 'graph',
          x: [-3, 4],
          y: [-3, 7],
          plots: [
            { kind: 'fn', fn: (x) => x * x, label: 'y = x²', labelAt: -2.4 },
            { kind: 'fn', fn: (x) => 2 * x - 1, ink: 'ink', label: 'y = 2x − 1', labelAt: 3.2 },
            { kind: 'point', x: 1, y: 1, ink: 'accent', label: '(1, 1)', labelPos: 'se' },
          ],
          caption: 'Example 3: with $k = -1$ the line is tangent to the parabola, giving exactly one solution.',
        },
        { type: 'callout', tone: 'desmos', title: 'Desmos shortcut', text: 'Enter both equations; Desmos marks every intersection point, so you can count them and read their coordinates. For a question with an unknown constant, add a slider for it and watch the number of intersections change.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Solve the system $y = x^2 - 4x + 3$ and $y = x - 1$.',
      steps: ['Set equal: $x^2 - 4x + 3 = x - 1$, so $x^2 - 5x + 4 = 0$.', '$(x - 1)(x - 4) = 0$: $x = 1$ or $x = 4$.', 'Linear equation for $y$: $x = 1 \\to y = 0$; $x = 4 \\to y = 3$.'],
      answer: '$(1, 0)$ and $(4, 3)$',
    },
    {
      prompt: 'Solve $y = x^2 + 1$ and $y = -x + 7$.',
      steps: ['$x^2 + 1 = -x + 7$, so $x^2 + x - 6 = 0$.', '$(x + 3)(x - 2) = 0$: $x = -3$ or $x = 2$.', '$y = -x + 7$: $(-3, 10)$ and $(2, 5)$.'],
      answer: '$(-3, 10)$ and $(2, 5)$',
    },
    {
      prompt: 'In the system $y = x^2$ and $y = 2x + k$, $k$ is a constant. For what value of $k$ does the system have exactly one solution?',
      steps: ['$x^2 = 2x + k$, so $x^2 - 2x - k = 0$.', 'One solution means $D = 0$: $(-2)^2 - 4(1)(-k) = 4 + 4k = 0$.', '$k = -1$.'],
      answer: '$k = -1$',
    },
  ],
  traps: [
    'Stopping after finding $x$: a solution to a system is a point, so you usually need $y$ too.',
    'Keeping only one root of the quadratic: two roots mean two intersection points.',
    'Sign errors when moving terms: rewrite the quadratic as $\\dots = 0$ carefully before factoring.',
  ],
  quickCheck: [
    {
      question: 'How many solutions does the system $y = x^2 + 4$ and $y = 2$ have?',
      choices: ['None', 'One', 'Two', 'Infinitely many'],
      answer: 'None',
      why: '$x^2 + 4 = 2$ gives $x^2 = -2$, which has no real solution. The line lies below the lowest point of the parabola.',
    },
    {
      question: 'The system $y = x^2 - 6x + 12$ and $y = 3$ has exactly one solution $(a, b)$. What is $a$?',
      answer: '$3$',
      why: '$x^2 - 6x + 9 = 0$ is $(x - 3)^2 = 0$, so $x = 3$. The line touches the vertex $(3, 3)$.',
    },
    {
      question: 'The point $(a, b)$ is a solution to $y = 2x$ and $y = x^2 - 3$, and $a > 0$. What is $b$?',
      answer: '$6$',
      why: '$x^2 - 2x - 3 = 0$ gives $x = 3$ or $x = -1$. With $a > 0$, $a = 3$ and $b = 2(3) = 6$.',
    },
  ],
};
