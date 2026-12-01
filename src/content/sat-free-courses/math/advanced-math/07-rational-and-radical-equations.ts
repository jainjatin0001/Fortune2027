import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'rational-and-radical-equations',
  title: 'Rational and radical equations',
  summary: 'Clear denominators and square roots safely, and catch the extraneous solutions the SAT plants in the answer choices.',
  minutes: 15,
  goals: [
    'Simplify rational expressions by cancelling factors, not terms',
    'Solve equations with variables in denominators or under a square root',
    'Spot and reject extraneous solutions',
  ],
  sections: [
    {
      heading: 'Rational expressions',
      blocks: [
        { type: 'text', text: 'A rational expression is a fraction with a polynomial on top and bottom. To simplify, **factor both**, then cancel **factors** that appear in both. Note the values that make the original denominator zero: they stay excluded even after cancelling.' },
        { type: 'math', tex: '\\frac{x^2 - 9}{x^2 + 5x + 6} = \\frac{(x - 3)(x + 3)}{(x + 2)(x + 3)} = \\frac{x - 3}{x + 2}, \\quad x \\neq -3, -2' },
        { type: 'rule', title: 'Cancel factors, never terms', text: '$\\dfrac{x + 3}{x + 5}$ does not simplify to $\\dfrac{3}{5}$. Only something multiplied by the whole top and the whole bottom can cancel.' },
      ],
    },
    {
      heading: 'Solving rational equations',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Write down the excluded values (anything that makes a denominator $0$).',
            'Multiply every term by the lowest common denominator, or cross-multiply if it is one fraction equal to another.',
            'Solve the resulting equation.',
            'Throw out any answer that is an excluded value.',
          ],
        },
      ],
    },
    {
      heading: 'Solving radical equations',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: ['Isolate the square root on one side.', 'Square both sides.', 'Solve the equation you get (often a quadratic).', '**Check every answer in the original equation.**'],
        },
        { type: 'text', text: 'Squaring can create **extraneous** solutions: values that solve the squared equation but not the original, because a square root is never negative.' },
        {
          type: 'graph',
          x: [-8, 12],
          y: [-6, 6],
          labelEvery: 2,
          plots: [
            { kind: 'fn', fn: (x) => Math.sqrt(x + 7), domain: [-7, 12], label: 'y = √(x + 7)', labelAt: -1 },
            { kind: 'fn', fn: (x) => x - 5, ink: 'ink', label: 'y = x − 5', labelAt: 6.8 },
            { kind: 'point', x: 9, y: 4, ink: 'accent', label: '(9, 4) real solution', labelPos: 'nw' },
            { kind: 'point', x: 2, y: -3, ink: 'bad', open: true, label: 'x = 2 is extraneous', labelPos: 'se' },
          ],
          caption: 'Example 3 as a picture. Squaring produced $x = 9$ and $x = 2$, but the curves only meet at $x = 9$. At $x = 2$ the line is at $-3$ while the square root is $+3$.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Solve $\\dfrac{3}{x - 2} = \\dfrac{6}{x + 1}$.',
      steps: ['Excluded: $x \\neq 2$, $x \\neq -1$.', 'Cross-multiply: $3(x + 1) = 6(x - 2)$, so $3x + 3 = 6x - 12$.', '$15 = 3x$, so $x = 5$. It is not excluded. Check: $\\tfrac{3}{3} = \\tfrac{6}{6}$.'],
      answer: '$x = 5$',
    },
    {
      prompt: 'Solve $\\dfrac{x}{x - 3} + 2 = \\dfrac{3}{x - 3}$.',
      steps: ['Excluded: $x \\neq 3$.', 'Multiply every term by $(x - 3)$: $x + 2(x - 3) = 3$.', '$3x - 6 = 3$, so $x = 3$. But $x = 3$ is excluded.'],
      answer: 'No solution',
    },
    {
      prompt: 'Solve $\\sqrt{x + 7} = x - 5$.',
      steps: [
        'Square both sides: $x + 7 = x^2 - 10x + 25$.',
        'Rearrange: $x^2 - 11x + 18 = 0$, so $(x - 9)(x - 2) = 0$.',
        'Check $x = 9$: $\\sqrt{16} = 4$ and $9 - 5 = 4$. Works.',
        'Check $x = 2$: $\\sqrt{9} = 3$ but $2 - 5 = -3$. Fails.',
      ],
      answer: '$x = 9$',
    },
  ],
  traps: [
    'Forgetting to check: on the SAT the extraneous value is usually one of the answer choices.',
    '$(x - 5)^2 = x^2 - 10x + 25$; squaring a binomial needs the middle term.',
    'Cancelling terms instead of factors in a fraction.',
  ],
  quickCheck: [
    {
      question: 'Solve $\\sqrt{2x + 3} = 5$.',
      answer: '$x = 11$',
      why: 'Square: $2x + 3 = 25$, so $x = 11$. Check: $\\sqrt{25} = 5$.',
    },
    {
      question: 'Solve $\\dfrac{4}{x + 1} = 2$.',
      answer: '$x = 1$',
      why: 'Multiply by $(x + 1)$: $4 = 2x + 2$, so $x = 1$, which is allowed.',
    },
    {
      question: 'For which values of $x$ is $\\dfrac{x + 4}{x^2 - 16}$ undefined?',
      choices: ['$x = 4$ only', '$x = -4$ only', '$x = 4$ and $x = -4$', '$x = 16$'],
      answer: '$x = 4$ and $x = -4$',
      why: '$x^2 - 16 = 0$ when $x = \\pm 4$. Even though $x + 4$ cancels, the original expression is still undefined at $x = -4$.',
    },
  ],
};
