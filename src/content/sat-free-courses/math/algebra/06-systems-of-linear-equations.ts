import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'systems-of-linear-equations',
  title: 'Systems of linear equations',
  summary: 'Solve two equations together by substitution or elimination, and find combinations like $x + y$ in one step.',
  minutes: 14,
  goals: [
    'Choose between substitution and elimination in a few seconds',
    'Solve a system and check the answer in both equations',
    'Find $x + y$ or $x - y$ directly by adding or subtracting the equations',
  ],
  sections: [
    {
      heading: 'What a solution means',
      blocks: [
        { type: 'text', text: 'A solution to a system is a pair $(x, y)$ that makes **both** equations true. On a graph, it is the point where the two lines cross.' },
        {
          type: 'graph',
          x: [-1, 8],
          y: [-2, 10],
          labelEvery: 2,
          plots: [
            { kind: 'fn', fn: (x) => 2 * x - 1, label: 'y = 2x − 1', labelAt: 4.6 },
            { kind: 'fn', fn: (x) => (19 - 3 * x) / 2, ink: 'ink', label: '3x + 2y = 19', labelAt: 5.6 },
            { kind: 'point', x: 3, y: 5, ink: 'accent', label: '(3, 5)', labelPos: 'nw' },
          ],
          caption: 'The system in Example 1. The only point on both lines is $(3, 5)$, which is the solution.',
        },
        {
          type: 'callout',
          tone: 'desmos',
          title: 'Desmos check',
          text: 'Type both equations exactly as given and click the crossing point; Desmos shows its coordinates. It is the fastest way to confirm a system, especially with messy numbers.',
        },
      ],
    },
    {
      heading: 'Pick the method',
      blocks: [
        {
          type: 'table',
          head: ['Use', 'When'],
          rows: [
            ['Substitution', 'One equation already reads $y = \\dots$ or $x = \\dots$'],
            ['Elimination', 'Both equations are in $Ax + By = C$ form, especially if a variable has equal or opposite coefficients'],
          ],
        },
        { type: 'rule', title: 'Elimination in one line', text: 'Multiply one or both equations so a variable has opposite coefficients, then add the equations to cancel it.' },
      ],
    },
    {
      heading: 'The shortcut: asked for a combination',
      blocks: [
        { type: 'text', text: 'If the question asks for $x + y$, $x - y$ or $2x + 2y$, try adding or subtracting the two equations as they stand before solving for each variable. It often lands on the answer immediately.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Solve: $y = 2x - 1$ and $3x + 2y = 19$.',
      steps: ['Substitute: $3x + 2(2x - 1) = 19$, so $7x - 2 = 19$.', '$x = 3$, then $y = 2(3) - 1 = 5$.', 'Check in the second equation: $9 + 10 = 19$.'],
      answer: '$(3, 5)$',
    },
    {
      prompt: 'Solve: $4x + 3y = 18$ and $2x - 3y = 0$.',
      steps: ['The $y$ terms are opposites, so add: $6x = 18$, giving $x = 3$.', 'Substitute: $2(3) - 3y = 0$, so $y = 2$.', 'Check: $12 + 6 = 18$.'],
      answer: '$(3, 2)$',
    },
    {
      prompt: 'If $3x + 5y = 23$ and $5x + 3y = 17$, what is the value of $x + y$?',
      choices: ['$3$', '$4$', '$5$', '$40$'],
      steps: ['Add the equations: $8x + 8y = 40$.', 'Divide by $8$: $x + y = 5$.'],
      answer: '$5$',
    },
  ],
  traps: [
    'Finding $x$ is only half the answer. If the question asks for $y$ or for the point, keep going.',
    'When you multiply an equation to line up coefficients, multiply every term, including the constant on the right.',
    'Subtracting an equation flips the sign of every term in it. Adding the opposite is safer.',
  ],
  quickCheck: [
    {
      question: 'If $x + y = 14$ and $x - y = 4$, what is the value of $x$?',
      answer: '$9$',
      why: 'Add the equations: $2x = 18$.',
    },
    {
      question: 'A concert sold $120$ tickets. Floor tickets cost $30$ dollars and balcony tickets cost $18$ dollars, for a total of $2{,}880$ dollars. How many floor tickets were sold?',
      answer: '$60$',
      why: '$f + b = 120$ and $30f + 18b = 2880$. Substitute $b = 120 - f$: $12f + 2160 = 2880$, so $f = 60$.',
    },
  ],
};
