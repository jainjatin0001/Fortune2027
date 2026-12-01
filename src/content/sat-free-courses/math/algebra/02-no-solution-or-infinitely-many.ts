import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'no-solution-or-infinitely-many-solutions',
  title: 'No solution or infinitely many solutions',
  summary: 'Tell in seconds whether a linear equation has one, none or infinitely many solutions, and find the missing constant.',
  minutes: 10,
  goals: [
    'Decide how many solutions a linear equation has by comparing both sides',
    'Find the value of a constant that makes an equation have no solution or infinitely many',
  ],
  sections: [
    {
      heading: 'Compare the two sides',
      blocks: [
        { type: 'text', text: 'Simplify each side separately until the equation looks like $ax + b = cx + d$. Then compare the $x$ coefficients first and the constants second.' },
        {
          type: 'table',
          head: ['What you see', 'Number of solutions', 'Example'],
          rows: [
            ['$a \\neq c$', 'Exactly one', '$3x + 1 = x + 7$'],
            ['$a = c$ and $b \\neq d$', 'None', '$2x + 5 = 2x - 1$'],
            ['$a = c$ and $b = d$', 'Infinitely many', '$2x + 5 = 2x + 5$'],
          ],
        },
        {
          type: 'graph',
          x: [-4, 4],
          y: [-4, 8],
          step: 1,
          labelEvery: 2,
          plots: [
            { kind: 'fn', fn: (x) => 2 * x + 5, label: 'y = 2x + 5', labelAt: -0.6 },
            { kind: 'fn', fn: (x) => 2 * x - 1, ink: 'ink', dashed: true, label: 'y = 2x − 1', labelAt: 1.6 },
          ],
          caption: 'Treat each side of $2x + 5 = 2x - 1$ as a line. Same slope, different intercepts: they never meet, so there is **no solution**.',
        },
        { type: 'rule', title: 'What the end of your working means', text: 'If solving leaves a false statement like $0 = 9$, there is **no solution**. If it leaves a true statement like $0 = 0$, **every** value of $x$ works.' },
      ],
    },
    {
      heading: 'Questions with a missing constant',
      blocks: [
        { type: 'text', text: 'A question like "for what value of $k$ does the equation have no solution?" is asking you to make the $x$ coefficients equal while keeping the constants different. For infinitely many solutions, make both match.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'How many solutions does $3(2x + 4) = 6x + 12$ have?',
      steps: ['Expand the left side: $6x + 12 = 6x + 12$.', 'Both sides are identical, so every $x$ makes it true.'],
      answer: 'Infinitely many',
    },
    {
      prompt: 'How many solutions does $2(5x - 1) = 10x + 7$ have?',
      steps: ['Expand: $10x - 2 = 10x + 7$.', 'Subtract $10x$: $-2 = 7$, which is false.'],
      answer: 'No solution',
    },
    {
      prompt: 'In the equation $kx + 6 = 4(x + 2)$, $k$ is a constant. For what value of $k$ does the equation have no solution?',
      steps: ['Expand the right side: $kx + 6 = 4x + 8$.', 'No solution needs equal $x$ coefficients and different constants. The constants $6$ and $8$ already differ, so $k = 4$.'],
      answer: '$k = 4$',
    },
  ],
  traps: [
    '"No solution" is not the same as $x = 0$. If $x = 0$ makes the equation true, then $0$ is a solution.',
    'Simplify both sides completely before comparing; a bracket you did not expand can hide a matching coefficient.',
    'Getting $0 = 0$ is not a mistake. It means infinitely many solutions.',
  ],
  quickCheck: [
    {
      question: 'In the equation $\\tfrac{1}{2}(8x - 6) = 4x + c$, $c$ is a constant. If the equation has infinitely many solutions, what is $c$?',
      answer: '$c = -3$',
      why: 'The left side simplifies to $4x - 3$. For the sides to be identical, $c$ must be $-3$.',
    },
    {
      question: 'Which equation has no solution?',
      choices: ['$3x + 1 = 3x + 1$', '$2x + 5 = 5x + 2$', '$4(x - 1) = 4x - 1$', '$x + x = 2x$'],
      answer: '$4(x - 1) = 4x - 1$',
      why: 'It becomes $4x - 4 = 4x - 1$: same coefficient, different constants. The first and last are true for every $x$; the second has one solution, $x = 1$.',
    },
  ],
};
