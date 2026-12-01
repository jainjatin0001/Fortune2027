import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'quadratic-equations',
  title: 'Solving quadratic equations',
  summary: 'Four ways to solve a quadratic, how to choose between them, and the discriminant shortcut for counting solutions.',
  minutes: 18,
  goals: [
    'Solve quadratics by factoring, square roots, completing the square and the quadratic formula',
    'Use the discriminant to count real solutions without solving',
    'Find the sum and product of the solutions straight from the coefficients',
  ],
  sections: [
    {
      heading: 'Solutions are x-intercepts',
      blocks: [
        {
          type: 'text',
          text: 'A quadratic equation can be written $ax^2 + bx + c = 0$ with $a \\neq 0$. Its solutions (also called **roots** or **zeros**) are the $x$-values where the parabola $y = ax^2 + bx + c$ crosses the $x$-axis.',
        },
        {
          type: 'graph',
          x: [-3, 5],
          y: [-5, 6],
          plots: [
            { kind: 'fn', fn: (x) => x * x - 2 * x - 3, label: 'y = x² − 2x − 3', labelAt: 3.3 },
            { kind: 'point', x: -1, y: 0, ink: 'accent', label: 'x = −1', labelPos: 'nw' },
            { kind: 'point', x: 3, y: 0, ink: 'accent', label: 'x = 3', labelPos: 'se' },
          ],
          caption: '$x^2 - 2x - 3 = (x + 1)(x - 3) = 0$ has solutions $x = -1$ and $x = 3$: exactly where the graph meets the $x$-axis.',
        },
      ],
    },
    {
      heading: 'Choosing a method',
      blocks: [
        {
          type: 'table',
          head: ['Method', 'Use it when', 'Example'],
          rows: [
            ['Factoring', 'The numbers are small and it factors nicely', '$x^2 + x - 12 = 0 \\Rightarrow (x + 4)(x - 3) = 0$'],
            ['Square root', 'There is no middle $x$ term, or it is already $(x - h)^2 = k$', '$(x - 1)^2 = 16 \\Rightarrow x - 1 = \\pm 4$'],
            ['Completing the square', 'You need vertex form, or $a = 1$ and $b$ is even', '$x^2 + 6x = 7 \\Rightarrow (x + 3)^2 = 16$'],
            ['Quadratic formula', 'Always works, especially with ugly numbers', 'see below'],
          ],
        },
        { type: 'rule', title: 'The quadratic formula', text: 'For $ax^2 + bx + c = 0$: $\\; x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$' },
        { type: 'rule', title: 'Zero product property', text: 'If $A \\cdot B = 0$, then $A = 0$ or $B = 0$. That is why the equation must equal **zero** before you factor.' },
      ],
    },
    {
      heading: 'The discriminant: how many solutions?',
      blocks: [
        { type: 'text', text: 'The expression under the root, $D = b^2 - 4ac$, tells you the number of real solutions before you solve anything.' },
        {
          type: 'table',
          head: ['$D = b^2 - 4ac$', 'Real solutions', 'Graph'],
          rows: [
            ['$D > 0$', 'Two', 'Crosses the $x$-axis twice'],
            ['$D = 0$', 'One (a double root)', 'Touches the $x$-axis at its vertex'],
            ['$D < 0$', 'None', 'Never reaches the $x$-axis'],
          ],
        },
        {
          type: 'graph',
          x: [-4, 4],
          y: [-5, 7],
          plots: [
            { kind: 'fn', fn: (x) => x * x - 4, label: 'D > 0', labelAt: 2.6 },
            { kind: 'fn', fn: (x) => x * x, ink: 'ink', label: 'D = 0', labelAt: -2.5 },
            { kind: 'fn', fn: (x) => x * x + 2, ink: 'muted', dashed: true, label: 'D < 0', labelAt: 1.4 },
          ],
          caption: '$y = x^2 - 4$ crosses twice, $y = x^2$ touches once, $y = x^2 + 2$ never meets the axis.',
        },
      ],
    },
    {
      heading: 'Sum and product of the solutions',
      blocks: [
        { type: 'text', text: 'For $ax^2 + bx + c = 0$, the two solutions always add up to $-\\dfrac{b}{a}$ and multiply to $\\dfrac{c}{a}$. When a question asks only for the sum or product, you never need the solutions themselves.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Solve $x^2 - 2x - 15 = 0$.',
      steps: ['Two numbers that multiply to $-15$ and add to $-2$: $-5$ and $3$.', '$(x - 5)(x + 3) = 0$, so $x = 5$ or $x = -3$.'],
      answer: '$x = 5$ or $x = -3$',
    },
    {
      prompt: 'Solve $2x^2 - 4x - 3 = 0$.',
      steps: [
        'It does not factor nicely, so use the formula with $a = 2$, $b = -4$, $c = -3$.',
        '$D = (-4)^2 - 4(2)(-3) = 16 + 24 = 40$.',
        '$x = \\dfrac{4 \\pm \\sqrt{40}}{4} = \\dfrac{4 \\pm 2\\sqrt{10}}{4} = \\dfrac{2 \\pm \\sqrt{10}}{2}$.',
      ],
      answer: '$x = \\dfrac{2 \\pm \\sqrt{10}}{2}$',
    },
    {
      prompt: 'Solve $(x - 3)^2 = 49$.',
      steps: ['Take square roots, keeping both signs: $x - 3 = 7$ or $x - 3 = -7$.', 'So $x = 10$ or $x = -4$.'],
      answer: '$x = 10$ or $x = -4$',
    },
    {
      prompt: 'In $x^2 + 6x + k = 0$, $k$ is a constant. For what value of $k$ does the equation have exactly one real solution?',
      steps: ['Exactly one solution means $D = 0$.', '$6^2 - 4(1)(k) = 0$, so $36 = 4k$.', '$k = 9$ (and then the equation is $(x + 3)^2 = 0$).'],
      answer: '$k = 9$',
    },
  ],
  traps: [
    'Dividing both sides by $x$ throws away the solution $x = 0$. For $x^2 = 5x$, move everything to one side: $x(x - 5) = 0$.',
    'Taking a square root gives **two** values: $x^2 = 16$ means $x = 4$ or $x = -4$.',
    'In the formula, $-b$ flips the sign of $b$: if $b = -4$, then $-b = 4$.',
    'Factor only after the equation equals $0$. $x^2 + x = 6$ must become $x^2 + x - 6 = 0$ first.',
  ],
  quickCheck: [
    {
      question: 'What are the solutions of $x^2 = 5x$?',
      choices: ['$5$ only', '$0$ and $5$', '$-5$ and $5$', '$0$ only'],
      answer: '$0$ and $5$',
      why: '$x^2 - 5x = 0$ factors as $x(x - 5) = 0$.',
    },
    {
      question: 'How many real solutions does $3x^2 - 2x + 4 = 0$ have?',
      choices: ['None', 'One', 'Two', 'Infinitely many'],
      answer: 'None',
      why: '$D = (-2)^2 - 4(3)(4) = 4 - 48 = -44$, which is negative.',
    },
    {
      question: 'What is the sum of the solutions of $2x^2 - 14x + 9 = 0$?',
      answer: '$7$',
      why: 'Sum $= -\\dfrac{b}{a} = -\\dfrac{-14}{2} = 7$.',
    },
  ],
};
