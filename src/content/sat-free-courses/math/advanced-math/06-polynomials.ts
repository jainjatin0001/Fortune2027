import type { Lesson } from '../../types';

const cubic = (x: number) => (x + 2) * (x - 1) * (x - 3);
const touch = (x: number) => (x - 1) ** 2 * (x + 2);

export const lesson: Lesson = {
  slug: 'polynomials',
  title: 'Polynomials: zeros, factors and remainders',
  summary: 'Link zeros, factors and $x$-intercepts, use the remainder theorem, and sketch a polynomial from its factors.',
  minutes: 16,
  goals: [
    'Move freely between a zero, a factor and an $x$-intercept',
    'Use the remainder theorem: the remainder of $p(x) \\div (x - a)$ is $p(a)$',
    'Read multiplicity and end behaviour from a factored polynomial',
  ],
  sections: [
    {
      heading: 'Zero, factor, x-intercept: one fact, three names',
      blocks: [
        { type: 'rule', title: 'Factor theorem', text: 'For a polynomial $p$: $p(a) = 0$ $\\iff$ $(x - a)$ is a factor $\\iff$ the graph crosses or touches the $x$-axis at $x = a$.' },
        {
          type: 'graph',
          x: [-3, 4],
          y: [-10, 12],
          step: [1, 2],
          labelEvery: [1, 2],
          plots: [
            { kind: 'fn', fn: cubic, label: 'p(x) = (x + 2)(x − 1)(x − 3)', labelAt: 3.55 },
            { kind: 'point', x: -2, y: 0, ink: 'accent' },
            { kind: 'point', x: 1, y: 0, ink: 'accent' },
            { kind: 'point', x: 3, y: 0, ink: 'accent' },
            { kind: 'point', x: 0, y: 6, label: '(0, 6)', labelPos: 'ne' },
          ],
          caption: 'Each factor gives a zero: $(x + 2) \\to -2$, $(x - 1) \\to 1$, $(x - 3) \\to 3$. The $y$-intercept is $p(0) = (2)(-1)(-3) = 6$.',
        },
      ],
    },
    {
      heading: 'The remainder theorem',
      blocks: [
        { type: 'text', text: 'When $p(x)$ is divided by $(x - a)$, the remainder equals $p(a)$. You never need to do the long division: just substitute. If the remainder is $0$, then $(x - a)$ is a factor.' },
      ],
    },
    {
      heading: 'Multiplicity and end behaviour',
      blocks: [
        {
          type: 'list',
          items: [
            'A factor that appears an **odd** number of times, like $(x + 2)$, makes the graph **cross** the axis there.',
            'A factor that appears an **even** number of times, like $(x - 1)^2$, makes the graph **touch** the axis and turn back.',
            'For large $|x|$, the graph follows its leading term. A positive cubic falls on the left and rises on the right.',
          ],
        },
        {
          type: 'graph',
          x: [-3, 3],
          y: [-4, 8],
          plots: [
            { kind: 'fn', fn: touch, label: 'y = (x − 1)²(x + 2)', labelAt: -1.1 },
            { kind: 'point', x: -2, y: 0, ink: 'accent', label: 'crosses', labelPos: 'nw' },
            { kind: 'point', x: 1, y: 0, ink: 'accent', label: 'touches', labelPos: 'se' },
          ],
          caption: 'The squared factor $(x - 1)^2$ makes the graph bounce off the axis at $x = 1$; the single factor $(x + 2)$ makes it cross at $x = -2$.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Let $p(x) = x^3 - 4x^2 + x + 6$. Show that $(x - 2)$ is a factor, then factor $p$ completely.',
      steps: [
        '$p(2) = 8 - 16 + 2 + 6 = 0$, so $(x - 2)$ is a factor.',
        'Divide (or match coefficients): $p(x) = (x - 2)(x^2 - 2x - 3)$.',
        'Factor the quadratic: $x^2 - 2x - 3 = (x - 3)(x + 1)$.',
      ],
      answer: '$p(x) = (x - 2)(x - 3)(x + 1)$',
    },
    {
      prompt: 'What is the remainder when $p(x) = 2x^3 + x - 5$ is divided by $x + 1$?',
      steps: ['$x + 1 = x - (-1)$, so substitute $x = -1$.', '$p(-1) = 2(-1) + (-1) - 5 = -8$.'],
      answer: '$-8$',
    },
    {
      prompt: 'A polynomial with leading coefficient $1$ has degree $3$ and zeros $-3$, $0$ and $4$. Write it in factored form.',
      steps: ['Each zero $a$ gives a factor $(x - a)$: $(x + 3)$, $x$ and $(x - 4)$.'],
      answer: '$p(x) = x(x + 3)(x - 4)$',
    },
  ],
  traps: [
    'A zero at $x = -4$ gives the factor $(x + 4)$, not $(x - 4)$.',
    'The remainder theorem gives the remainder, not the quotient.',
    'For $x - a$ substitute $a$; for $x + a$ substitute $-a$.',
  ],
  quickCheck: [
    {
      question: 'How many distinct $x$-intercepts does the graph of $f(x) = (x - 5)(x + 2)^2$ have?',
      answer: '$2$',
      why: 'The zeros are $5$ and $-2$. The repeated factor still gives only one intercept, where the graph touches.',
    },
    {
      question: 'When $p(x)$ is divided by $x - 3$, the remainder is $7$. What is $p(3)$?',
      answer: '$7$',
      why: 'By the remainder theorem, the remainder is $p(3)$.',
    },
    {
      question: 'Which of the following is a factor of $x^3 - 9x$?',
      choices: ['$x - 9$', '$x + 3$', '$x^2 + 9$', '$x + 9$'],
      answer: '$x + 3$',
      why: '$x^3 - 9x = x(x^2 - 9) = x(x - 3)(x + 3)$.',
    },
  ],
};
