import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'function-notation-and-transformations',
  title: 'Function notation and transformations',
  summary: 'Evaluate and compose functions, read values from a graph, and move graphs up, down, left, right and across the axes.',
  minutes: 15,
  goals: [
    'Evaluate expressions like $f(a + 1)$ and compositions like $f(g(x))$',
    'Read function values from a graph',
    'Predict how $f(x) + k$, $f(x - h)$, $-f(x)$ and $af(x)$ move a graph',
  ],
  sections: [
    {
      heading: 'Function notation',
      blocks: [
        {
          type: 'list',
          items: [
            '$f(3)$ is the output when the input is $3$. On a graph, it is the $y$-value of the point with $x = 3$.',
            'To find $f(a + 1)$, replace **every** $x$ with $(a + 1)$, brackets included.',
            '$f(g(x))$ means: work out $g(x)$ first, then feed that result into $f$. Order matters: $f(g(x))$ and $g(f(x))$ are usually different.',
          ],
        },
      ],
    },
    {
      heading: 'Transformations of a graph',
      blocks: [
        {
          type: 'table',
          head: ['New function', 'What happens to the graph of $y = f(x)$'],
          rows: [
            ['$f(x) + k$', 'Shifts **up** $k$ units (down if $k < 0$)'],
            ['$f(x - h)$', 'Shifts **right** $h$ units'],
            ['$f(x + h)$', 'Shifts **left** $h$ units'],
            ['$-f(x)$', 'Reflects across the $x$-axis'],
            ['$f(-x)$', 'Reflects across the $y$-axis'],
            ['$a \\cdot f(x)$', 'Stretches vertically by a factor of $a$ (squashes if $0 < a < 1$)'],
          ],
        },
        { type: 'rule', title: 'Inside the bracket goes the "wrong" way', text: 'Changes inside the bracket act on $x$ and move the graph **opposite** to the sign: $f(x - 3)$ moves right, $f(x + 3)$ moves left. Changes outside act on $y$ and move the way the sign says.' },
        {
          type: 'graph',
          x: [-3, 6],
          y: [-1, 9],
          plots: [
            { kind: 'fn', fn: (x) => x * x, ink: 'ink', dashed: true, label: 'f(x) = x²', labelAt: -2.6 },
            { kind: 'fn', fn: (x) => (x - 3) ** 2 + 1, label: 'g(x) = f(x − 3) + 1', labelAt: 5.3 },
            { kind: 'segment', from: [0, 0], to: [3, 1], arrow: true, label: '3 right, 1 up' },
            { kind: 'point', x: 0, y: 0, label: '(0, 0)', labelPos: 'sw' },
            { kind: 'point', x: 3, y: 1, ink: 'accent', label: '(3, 1)', labelPos: 'se' },
          ],
          caption: 'Example 3: every point of $f$ moves $3$ right and $1$ up, so the vertex goes from $(0, 0)$ to $(3, 1)$.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'For $f(x) = x^2 - 3x$, find $f(-2)$ and $f(a + 1)$.',
      steps: ['$f(-2) = (-2)^2 - 3(-2) = 4 + 6 = 10$.', '$f(a + 1) = (a + 1)^2 - 3(a + 1) = a^2 + 2a + 1 - 3a - 3$.', 'Simplify: $a^2 - a - 2$.'],
      answer: '$f(-2) = 10$; $f(a + 1) = a^2 - a - 2$',
    },
    {
      prompt: 'If $f(x) = 2x + 1$ and $g(x) = x^2$, find $f(g(3))$ and $g(f(3))$.',
      steps: ['$g(3) = 9$, so $f(g(3)) = f(9) = 19$.', '$f(3) = 7$, so $g(f(3)) = g(7) = 49$.'],
      answer: '$f(g(3)) = 19$; $g(f(3)) = 49$',
    },
    {
      prompt: 'Let $f(x) = x^2$ and $g(x) = f(x - 3) + 1$. Where is the vertex of the graph of $g$?',
      steps: ['$f(x - 3)$ moves the graph $3$ right; $+1$ moves it $1$ up.', 'The vertex of $f$ is $(0, 0)$, so the vertex of $g$ is $(3, 1)$.'],
      answer: '$(3, 1)$',
    },
    {
      prompt: 'The graph of $y = f(x)$ passes through $(2, 5)$. Which point must lie on $y = f(x) - 4$, and which on $y = f(x + 3)$?',
      steps: ['$f(x) - 4$ moves every point down $4$: $(2, 5) \\to (2, 1)$.', '$f(x + 3)$ moves every point left $3$: $(2, 5) \\to (-1, 5)$.'],
      answer: '$(2, 1)$ and $(-1, 5)$',
    },
  ],
  traps: [
    '$f(x - 3)$ moves the graph **right**, not left.',
    '$f(2a)$ is not $2f(a)$: for $f(x) = x^2$, $f(2a) = 4a^2$ but $2f(a) = 2a^2$.',
    'In $f(g(x))$, apply $g$ first, even though $f$ is written first.',
  ],
  quickCheck: [
    {
      question: 'If $f(x) = 3x - 4$, what is $f(2) + f(-1)$?',
      answer: '$-5$',
      why: '$f(2) = 2$ and $f(-1) = -7$; $2 + (-7) = -5$.',
    },
    {
      question: 'The graph of $y = f(x)$ is moved $4$ units left and $2$ units down. Which equation describes the new graph?',
      choices: ['$y = f(x - 4) - 2$', '$y = f(x + 4) - 2$', '$y = f(x + 4) + 2$', '$y = f(x - 2) + 4$'],
      answer: '$y = f(x + 4) - 2$',
      why: 'Left $4$ is $x + 4$ inside the bracket; down $2$ is $-2$ outside.',
    },
    {
      question: 'If $h(x) = x^2 + 1$ and $k(x) = x - 5$, what is $h(k(7))$?',
      answer: '$5$',
      why: '$k(7) = 2$, then $h(2) = 4 + 1 = 5$.',
    },
  ],
};
