import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'equivalent-expressions',
  title: 'Equivalent expressions and factoring',
  summary: 'Expand, factor and match coefficients: the toolkit behind every "which expression is equivalent" question.',
  minutes: 16,
  goals: [
    'Expand products, including the three special products, without slips',
    'Factor using a fixed order: common factor, special pattern, then trinomial',
    'Find unknown constants by matching coefficients',
  ],
  sections: [
    {
      heading: 'What "equivalent" means',
      blocks: [
        {
          type: 'text',
          text: 'Two expressions are **equivalent** when they give the same value for every value of the variable. $2(x + 3)$ and $2x + 6$ are equivalent; $(x + 3)^2$ and $x^2 + 9$ are not (try $x = 1$: $16$ versus $10$). Plugging in a simple number is a quick way to rule out wrong answer choices.',
        },
      ],
    },
    {
      heading: 'Expanding',
      blocks: [
        { type: 'text', text: 'To multiply two brackets, multiply every term in the first by every term in the second, then combine like terms.' },
        { type: 'math', tex: '(2x + 3)(x - 4) = 2x^2 - 8x + 3x - 12 = 2x^2 - 5x - 12' },
        {
          type: 'table',
          head: ['Special product', 'Expanded form'],
          rows: [
            ['$(a + b)^2$', '$a^2 + 2ab + b^2$'],
            ['$(a - b)^2$', '$a^2 - 2ab + b^2$'],
            ['$(a + b)(a - b)$', '$a^2 - b^2$'],
          ],
        },
        { type: 'rule', title: 'Squaring a sum', text: '$(a + b)^2$ is **never** just $a^2 + b^2$. The middle term $2ab$ is where most points are lost.' },
      ],
    },
    {
      heading: 'Factoring in a fixed order',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Common factor first.** $6x^2 + 9x = 3x(2x + 3)$.',
            '**Difference of squares.** $a^2 - b^2 = (a - b)(a + b)$, e.g. $49x^2 - 1 = (7x - 1)(7x + 1)$.',
            '**Simple trinomial** $x^2 + bx + c$: find two numbers that multiply to $c$ and add to $b$. $x^2 + 7x + 10 = (x + 2)(x + 5)$.',
            '**Trinomial with a leading coefficient** $ax^2 + bx + c$: find two numbers that multiply to $ac$ and add to $b$, split the middle term, then group.',
            '**Perfect square trinomial.** $x^2 - 10x + 25 = (x - 5)^2$.',
          ],
        },
        { type: 'callout', tone: 'desmos', title: 'Desmos check', text: 'Graph the original expression and your answer as $y = \\dots$ on the same axes. If they are equivalent, the second graph lies exactly on top of the first.' },
      ],
    },
    {
      heading: 'Matching coefficients',
      blocks: [
        {
          type: 'text',
          text: 'If two polynomials are equal **for all** $x$, the coefficients of each power of $x$ must match. This turns a question with unknown constants into a few small equations: expand one side, then line up the $x^2$ terms, the $x$ terms and the constants.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Factor completely: $3x^2 - 12$.',
      steps: ['Common factor $3$: $3(x^2 - 4)$.', 'Difference of squares: $x^2 - 4 = (x - 2)(x + 2)$.'],
      answer: '$3(x - 2)(x + 2)$',
    },
    {
      prompt: 'Factor $2x^2 + 7x + 3$.',
      steps: [
        '$ac = 2 \\times 3 = 6$. Two numbers that multiply to $6$ and add to $7$: $6$ and $1$.',
        'Split the middle: $2x^2 + 6x + x + 3$.',
        'Group: $2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)$.',
      ],
      answer: '$(2x + 1)(x + 3)$',
    },
    {
      prompt: 'If $(ax + 3)(2x - 5) = 8x^2 + bx - 15$ for all values of $x$, where $a$ and $b$ are constants, what is $b$?',
      steps: ['Match the $x^2$ terms: $2a = 8$, so $a = 4$.', 'Match the $x$ terms: $b = a(-5) + 3(2) = -20 + 6$.', 'Constants check: $3 \\times (-5) = -15$.'],
      answer: '$b = -14$',
    },
    {
      prompt: 'Which expression is equivalent to $(x + 4)^2 - (x - 4)^2$?',
      choices: ['$0$', '$16x$', '$2x^2 + 32$', '$32$'],
      steps: ['$(x + 4)^2 = x^2 + 8x + 16$ and $(x - 4)^2 = x^2 - 8x + 16$.', 'Subtract: the $x^2$ and the $16$ cancel, leaving $8x - (-8x) = 16x$.'],
      answer: '$16x$',
    },
  ],
  traps: [
    '$(x + 5)^2 = x^2 + 10x + 25$, not $x^2 + 25$.',
    'When subtracting a whole bracket, change the sign of **every** term inside it.',
    'Always take out a common factor first; otherwise you may stop at a "factored" form that still has a factor of $2$ or $3$ hiding inside.',
    'A sum of squares like $x^2 + 9$ does not factor over the real numbers.',
  ],
  quickCheck: [
    {
      question: 'Which expression is equivalent to $9x^2 - 25$?',
      choices: ['$(3x - 5)^2$', '$(3x - 5)(3x + 5)$', '$(9x - 5)(x + 5)$', '$(3x - 25)(3x + 1)$'],
      answer: '$(3x - 5)(3x + 5)$',
      why: 'It is a difference of squares: $(3x)^2 - 5^2$.',
    },
    {
      question: 'Factor $x^2 - 5x - 14$.',
      answer: '$(x - 7)(x + 2)$',
      why: 'You need two numbers that multiply to $-14$ and add to $-5$: $-7$ and $2$.',
    },
    {
      question: 'If $4x^2 + 12x + 9 = (2x + k)^2$ for all $x$, what is $k$?',
      answer: '$3$',
      why: '$(2x + k)^2 = 4x^2 + 4kx + k^2$. Matching: $4k = 12$ and $k^2 = 9$, so $k = 3$.',
    },
  ],
};
