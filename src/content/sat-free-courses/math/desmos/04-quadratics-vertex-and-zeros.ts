import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'quadratics-vertex-and-zeros',
  title: 'Quadratics: vertex and zeros',
  summary: 'Graph a quadratic once and read its zeros, vertex, y-intercept and maximum or minimum straight from the picture.',
  minutes: 14,
  goals: [
    'Read the zeros, vertex and $y$-intercept of a parabola from its graph',
    'Answer maximum and minimum word problems from the vertex',
    'Use the graph to find sums and products of solutions quickly',
  ],
  sections: [
    {
      heading: 'One graph, four answers',
      blocks: [
        {
          type: 'graph',
          x: [-1, 7],
          y: [-5, 7],
          plots: [
            { kind: 'fn', fn: (x) => x * x - 6 * x + 5, label: 'f(x) = x² − 6x + 5', labelAt: 6.2 },
            { kind: 'point', x: 1, y: 0, ink: 'ink', label: '(1, 0)', labelPos: 'nw' },
            { kind: 'point', x: 5, y: 0, ink: 'ink', label: '(5, 0)', labelPos: 'ne' },
            { kind: 'point', x: 3, y: -4, ink: 'accent', label: 'vertex (3, −4)', labelPos: 'se' },
            { kind: 'point', x: 0, y: 5, ink: 'ink', label: '(0, 5)', labelPos: 'ne' },
            { kind: 'vline', x: 3, ink: 'muted', dashed: true },
          ],
          caption: 'Click the curve and Desmos marks the zeros $(1, 0)$ and $(5, 0)$, the vertex $(3, -4)$ and the $y$-intercept $(0, 5)$. The dashed line $x = 3$ is the axis of symmetry.',
        },
        {
          type: 'table',
          head: ['Question asks for', 'Where to look'],
          rows: [
            ['Zeros, roots, solutions of $f(x) = 0$, $x$-intercepts', 'Grey dots on the $x$-axis'],
            ['Maximum or minimum value', 'The $y$-coordinate of the vertex'],
            ['Where (at what $x$) the max or min happens', 'The $x$-coordinate of the vertex'],
            ['Initial value, value when $x = 0$', 'The $y$-intercept'],
            ['Axis of symmetry', '$x = $ the vertex\'s $x$-coordinate (halfway between the zeros)'],
          ],
        },
      ],
    },
    {
      heading: 'Word problems: max and min',
      blocks: [
        { type: 'text', text: 'Height, profit and area problems often give a quadratic and ask for the greatest or least value. Graph it and click the vertex. Use the wrench to set a window that fits the numbers, for example $0 \\le x \\le 10$ and $0 \\le y \\le 100$, if the graph runs off the screen.' },
        { type: 'callout', tone: 'desmos', title: 'Rename the variables', text: 'Desmos graphs in $x$ and $y$. If the question uses $h(t) = -5t^2 + 20t + 1$, type $y = -5x^2 + 20x + 1$. The vertex\'s $x$-value is the time and its $y$-value is the height.' },
      ],
    },
    {
      heading: 'Sum and product of solutions',
      blocks: [
        { type: 'text', text: 'Some questions ask for the sum or product of the solutions. Read both zeros off the graph and add or multiply. As a check, for $ax^2 + bx + c = 0$ the sum is $-\\frac{b}{a}$ and the product is $\\frac{c}{a}$.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A ball\'s height, in metres, $t$ seconds after it is thrown is $h(t) = -5t^2 + 20t + 1$. What is the maximum height of the ball?',
      choices: ['$2$ m', '$16$ m', '$21$ m', '$25$ m'],
      steps: [
        'Type $y = -5x^2 + 20x + 1$ and zoom out until the top of the curve shows.',
        'Click the vertex: $(2, 21)$.',
        'The maximum height is the $y$-value, $21$ m. (The $2$ is the time it is reached, a trap choice.)',
      ],
      answer: '$21$ m',
    },
    {
      prompt: 'What is the sum of the solutions to $2x^2 - 7x + 3 = 0$?',
      steps: [
        'Graph $y = 2x^2 - 7x + 3$. Zeros: $x = 0.5$ and $x = 3$.',
        'Sum: $3.5$, which is $\\frac{7}{2}$.',
        'Check: $-\\frac{b}{a} = \\frac{7}{2}$.',
      ],
      answer: '$\\frac{7}{2}$',
    },
    {
      prompt: 'The function $g(x) = (x - 4)^2 - 9$ has a minimum value at $x = a$. What is $a$?',
      steps: ['Graph it and click the vertex: $(4, -9)$.', 'The minimum occurs at $x = 4$. The minimum value itself is $-9$.'],
      answer: '$a = 4$',
    },
  ],
  traps: [
    'Mixing up "the maximum value" ($y$ of the vertex) with "when it is reached" ($x$ of the vertex).',
    'Reading a zero from a window that cuts off part of the curve; zoom out first.',
    'Typing $t$ or $h$ instead of $x$ and $y$, so Desmos makes sliders instead of a graph.',
  ],
  quickCheck: [
    {
      question: 'A company\'s profit, in thousands of dollars, is $P(x) = -2x^2 + 24x - 40$, where $x$ is the price in dollars. At what price is profit greatest?',
      choices: ['$\\$6$', '$\\$12$', '$\\$32$', '$\\$40$'],
      answer: '$\\$6$',
      why: 'The vertex of $y = -2x^2 + 24x - 40$ is $(6, 32)$. The price is the $x$-value; $32$ is the profit.',
    },
    {
      question: 'What is the product of the solutions to $x^2 + 3x - 10 = 0$?',
      answer: '$-10$',
      why: 'The graph crosses the $x$-axis at $-5$ and $2$; $(-5)(2) = -10$, which matches $\\frac{c}{a}$.',
    },
  ],
};
