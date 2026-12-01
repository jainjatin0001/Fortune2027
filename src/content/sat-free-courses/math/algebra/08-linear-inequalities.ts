import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'linear-inequalities',
  title: 'Linear inequalities',
  summary: 'Solve and graph inequalities, flip the sign at the right moment, and handle "at least" and "at most" word problems.',
  minutes: 13,
  goals: [
    'Solve one-variable and compound inequalities',
    'Test whether a point satisfies a system of inequalities',
    'Model "at least" and "at most" situations and round the answer correctly',
  ],
  sections: [
    {
      heading: 'Solve it like an equation, with one extra rule',
      blocks: [
        { type: 'text', text: 'Add, subtract, multiply and divide as you would for an equation. The only new rule is about negative numbers.' },
        { type: 'rule', title: 'Flip the sign', text: 'When you multiply or divide both sides by a **negative** number, reverse the inequality: $-2x > 6$ becomes $x < -3$.' },
        { type: 'text', text: 'A **compound** inequality such as $-2 < 3x + 4 \\le 13$ is solved by doing each step to all three parts at once.' },
        {
          type: 'numberLine',
          min: -4,
          max: 5,
          points: [{ x: -2, open: true }, { x: 3 }],
          shade: [{ from: -2, to: 3 }],
          caption: '$-2 < x \\le 3$: an **open** circle at $-2$ (not included) and a **filled** circle at $3$ (included).',
        },
      ],
    },
    {
      heading: 'Inequalities in two variables',
      blocks: [
        {
          type: 'list',
          items: [
            'The boundary line is **solid** for $\\le$ or $\\ge$ (points on the line count) and **dashed** for $<$ or $>$.',
            'For $y > mx + b$, shade above the line; for $y < mx + b$, shade below.',
            'To check a point, substitute it into every inequality. It is a solution only if all of them are true.',
          ],
        },
        {
          type: 'graph',
          x: [-3, 6],
          y: [-4, 6],
          plots: [
            { kind: 'shade', fn: (x) => -x + 4, side: 'below' },
            { kind: 'shade', fn: (x) => 2 * x - 5, side: 'above', ink: 'ink' },
            { kind: 'fn', fn: (x) => -x + 4, dashed: true, label: 'y < −x + 4', labelAt: 4.9 },
            { kind: 'fn', fn: (x) => 2 * x - 5, ink: 'ink', label: 'y ≥ 2x − 5', labelAt: 3.6 },
            { kind: 'point', x: 2, y: 1, ink: 'accent', label: '(2, 1)', labelPos: 'sw' },
          ],
          caption: 'Example 3. The dashed line is not included, the solid one is. The darker region, where both shadings overlap, is the solution set, and $(2, 1)$ lies inside it.',
        },
      ],
    },
    {
      heading: 'Word problems',
      blocks: [
        {
          type: 'table',
          head: ['Words', 'Symbol'],
          rows: [
            ['at least, no fewer than, minimum', '$\\ge$'],
            ['at most, no more than, maximum, cannot exceed', '$\\le$'],
          ],
        },
        { type: 'text', text: 'Counts of people or objects must be whole numbers. Round in the direction that keeps the inequality true, which is not always the usual rounding.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Solve $5 - 3x \\le 17$.',
      visual: { type: 'numberLine', min: -8, max: 2, points: [{ x: -4 }], shade: [{ from: -4, to: 'right' }], caption: '$x \\ge -4$' },
      steps: ['Subtract $5$: $-3x \\le 12$.', 'Divide by $-3$ and flip the sign: $x \\ge -4$.'],
      answer: '$x \\ge -4$',
    },
    {
      prompt: 'A van can carry at most $1{,}200$ kg. The driver weighs $80$ kg and each box weighs $35$ kg. What is the greatest number of boxes the van can carry with the driver?',
      steps: ['Model: $80 + 35b \\le 1200$.', '$35b \\le 1120$, so $b \\le 32$.', '$32$ boxes is allowed exactly, so the answer is $32$.'],
      answer: '$32$',
    },
    {
      prompt: 'Is the point $(2, 1)$ a solution of the system $y < -x + 4$ and $y \\ge 2x - 5$?',
      steps: ['First: $1 < -2 + 4 = 2$. True.', 'Second: $1 \\ge 4 - 5 = -1$. True.', 'Both hold, so it is a solution.'],
      answer: 'Yes',
    },
  ],
  traps: [
    'Forgetting to flip the sign after dividing by a negative is the classic error; the wrong answer choice is always there.',
    'Rounding: "at least $14.5$ tasks" means $15$, but "at most $32.8$ boxes" means $32$.',
    'A point must satisfy **every** inequality in a system, not just one.',
  ],
  quickCheck: [
    {
      question: 'Which value of $x$ satisfies $-2 < 3x + 4 \\le 13$?',
      choices: ['$-3$', '$-2$', '$3$', '$4$'],
      answer: '$3$',
      why: 'Subtract $4$ and divide by $3$: $-2 < x \\le 3$. $-2$ is excluded (strict) and $3$ is included.',
    },
    {
      question: 'Ana needs at least $300$ points. She has $184$ and earns $8$ points per task. What is the least number of tasks she must complete?',
      answer: '$15$',
      why: '$184 + 8t \\ge 300$ gives $t \\ge 14.5$. Tasks are whole, so round up to $15$.',
    },
  ],
};
