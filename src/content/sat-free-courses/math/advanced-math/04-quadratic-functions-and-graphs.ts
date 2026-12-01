import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'quadratic-functions-and-graphs',
  title: 'Quadratic functions and their graphs',
  summary: 'Read the vertex, intercepts and direction of a parabola from each of its three forms, and solve maximum and minimum problems.',
  minutes: 17,
  goals: [
    'Read key features from standard, vertex and factored form',
    'Find the vertex with $x = -\\tfrac{b}{2a}$ or by completing the square',
    'Answer maximum and minimum questions in context',
  ],
  sections: [
    {
      heading: 'Anatomy of a parabola',
      blocks: [
        {
          type: 'graph',
          x: [-3, 7],
          y: [-4, 11],
          plots: [
            { kind: 'vline', x: 2, ink: 'muted', dashed: true, label: 'axis x = 2' },
            { kind: 'fn', fn: (x) => -((x - 2) ** 2) + 9, label: 'y = −(x − 2)² + 9', labelAt: 4.6 },
            { kind: 'point', x: 2, y: 9, ink: 'accent', label: 'vertex (2, 9)' },
            { kind: 'point', x: -1, y: 0, label: '(−1, 0)', labelPos: 'nw' },
            { kind: 'point', x: 5, y: 0, label: '(5, 0)', labelPos: 'se' },
            { kind: 'point', x: 0, y: 5, label: 'y-intercept (0, 5)', labelPos: 'nw' },
          ],
          caption: 'One parabola, three ways to write it: $y = -x^2 + 4x + 5 = -(x - 2)^2 + 9 = -(x + 1)(x - 5)$.',
        },
        {
          type: 'list',
          items: [
            'If $a > 0$ the parabola opens **up** and the vertex is a **minimum**; if $a < 0$ it opens **down** and the vertex is a **maximum**.',
            'The larger $|a|$, the narrower the parabola.',
            'The graph is symmetric about the vertical line through the vertex (the **axis of symmetry**). The $x$-intercepts sit at equal distances on either side of it.',
          ],
        },
      ],
    },
    {
      heading: 'Three forms, three things you can read off',
      blocks: [
        {
          type: 'table',
          head: ['Form', 'Equation', 'Read off directly'],
          rows: [
            ['Standard', '$y = ax^2 + bx + c$', '$y$-intercept $(0, c)$; vertex at $x = -\\tfrac{b}{2a}$'],
            ['Vertex', '$y = a(x - h)^2 + k$', 'Vertex $(h, k)$; maximum or minimum value $k$'],
            ['Factored', '$y = a(x - r)(x - s)$', '$x$-intercepts $r$ and $s$; axis at $x = \\tfrac{r + s}{2}$'],
          ],
        },
        { type: 'rule', title: 'Watch the sign in vertex form', text: '$y = (x + 3)^2 - 4$ is $y = (x - (-3))^2 + (-4)$, so the vertex is $(-3, -4)$, not $(3, -4)$.' },
      ],
    },
    {
      heading: 'Completing the square to get vertex form',
      blocks: [
        { type: 'text', text: 'Take half of the $x$ coefficient, square it, add and subtract it. For $y = x^2 + 6x + 5$: half of $6$ is $3$ and $3^2 = 9$.' },
        { type: 'math', tex: 'y = (x^2 + 6x + 9) - 9 + 5 = (x + 3)^2 - 4' },
        { type: 'callout', tone: 'desmos', title: 'Desmos shortcut', text: 'Graph the function and click the vertex: Desmos labels it with its coordinates. It also labels the intercepts, which is a fast way to check factoring.' },
      ],
    },
    {
      heading: 'Maximum and minimum in context',
      blocks: [
        { type: 'text', text: 'Questions about the **highest point** of a thrown ball, the **greatest profit** or the **least cost** are asking for a vertex. The $x$-coordinate answers "when" or "how many", the $y$-coordinate answers "how much".' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Find the vertex of $y = 2x^2 - 12x + 7$. Is it a maximum or a minimum?',
      steps: ['$x = -\\dfrac{b}{2a} = -\\dfrac{-12}{4} = 3$.', '$y = 2(9) - 36 + 7 = -11$.', '$a = 2 > 0$, so the parabola opens up.'],
      answer: '$(3, -11)$, a minimum',
    },
    {
      prompt: 'Write $y = x^2 + 6x + 5$ in vertex form and give the vertex.',
      steps: ['Half of $6$ is $3$; $3^2 = 9$.', '$y = (x^2 + 6x + 9) - 9 + 5 = (x + 3)^2 - 4$.'],
      answer: '$y = (x + 3)^2 - 4$; vertex $(-3, -4)$',
    },
    {
      prompt: 'A ball is thrown upward. Its height in feet after $t$ seconds is $h(t) = -16t^2 + 64t + 5$. What is its maximum height?',
      steps: ['Time of the maximum: $t = -\\dfrac{64}{2(-16)} = 2$ seconds.', '$h(2) = -16(4) + 64(2) + 5 = -64 + 128 + 5 = 69$.'],
      answer: '$69$ feet, after $2$ seconds',
    },
    {
      prompt: 'A parabola has $x$-intercepts $-1$ and $5$ and passes through $(0, 5)$. What is its equation?',
      steps: ['Factored form: $y = a(x + 1)(x - 5)$.', 'Use $(0, 5)$: $5 = a(1)(-5)$, so $a = -1$.', 'This is the parabola in the graph above.'],
      answer: '$y = -(x + 1)(x - 5)$',
    },
  ],
  traps: [
    'The $c$ in standard form is the $y$-intercept; it is **not** the minimum or maximum unless the vertex is on the $y$-axis.',
    'In vertex form the sign inside the bracket is the opposite of $h$.',
    'For "when is the height greatest", the answer is the $x$- (or $t$-) coordinate of the vertex, not the height.',
  ],
  quickCheck: [
    {
      question: 'What is the vertex of $y = -3(x - 4)^2 + 7$, and is it a maximum or a minimum?',
      choices: ['$(4, 7)$, maximum', '$(-4, 7)$, maximum', '$(4, 7)$, minimum', '$(7, 4)$, maximum'],
      answer: '$(4, 7)$, maximum',
      why: 'Vertex form gives $(h, k) = (4, 7)$, and $a = -3 < 0$ opens down.',
    },
    {
      question: 'For $f(x) = x^2 - 8x + 12$, what is the $x$-coordinate of the vertex?',
      answer: '$4$',
      why: '$-\\tfrac{b}{2a} = \\tfrac{8}{2} = 4$. Or: the zeros are $2$ and $6$, and the vertex sits halfway.',
    },
    {
      question: 'Which function has a graph with vertex $(-2, 5)$?',
      choices: ['$y = (x - 2)^2 + 5$', '$y = (x + 2)^2 + 5$', '$y = (x + 5)^2 - 2$', '$y = (x - 5)^2 + 2$'],
      answer: '$y = (x + 2)^2 + 5$',
      why: '$(x + 2)$ is $(x - (-2))$, so $h = -2$ and $k = 5$.',
    },
  ],
};
