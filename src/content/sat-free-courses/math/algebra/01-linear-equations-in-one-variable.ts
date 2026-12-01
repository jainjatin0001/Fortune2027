import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'linear-equations-in-one-variable',
  title: 'Linear equations in one variable',
  summary: 'Solve any one-variable linear equation in a fixed order, and spot when the SAT only wants an expression.',
  minutes: 12,
  goals: [
    'Recognise a linear equation and solve it in four steady steps',
    'Clear fractions and brackets without dropping a sign',
    'Find the value of an expression like $10x + 3$ without solving for $x$ first',
  ],
  sections: [
    {
      heading: 'What makes an equation linear',
      blocks: [
        {
          type: 'text',
          text: 'An equation is **linear in one variable** when the variable appears only to the first power: no $x^2$, no $\\sqrt{x}$, no $x$ in a denominator. Every such equation can be simplified to the form $ax + b = c$, and then it has exactly one answer unless something special happens (that case has its own lesson).',
        },
      ],
    },
    {
      heading: 'The four-step routine',
      blocks: [
        {
          type: 'text',
          text: 'Whatever you do to one side, do to the other. Doing the steps in the same order every time keeps you fast and stops sign slips.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Clear fractions.** Multiply every term on both sides by the lowest common denominator.',
            '**Expand brackets.** Distribute, paying attention to a minus sign in front of a bracket.',
            '**Collect.** Move all $x$ terms to one side and all numbers to the other.',
            '**Divide** by the coefficient of $x$, then check by substituting back.',
          ],
        },
        { type: 'rule', title: 'Check before you move on', text: 'Substitute your answer into the original equation. If both sides match, you are done; it takes ten seconds and catches most mistakes.' },
        {
          type: 'callout',
          tone: 'desmos',
          title: 'Desmos check',
          text: 'Type the whole equation into Desmos, for example $4(x-3)+5=2x+9$. It draws a vertical line at the solution, $x = 8$. Use this to confirm an answer, not as a replacement for the four steps.',
        },
      ],
    },
    {
      heading: 'When the question asks for an expression',
      blocks: [
        {
          type: 'text',
          text: 'The SAT often asks for something like $2x - 1$ or $6x + 4$ rather than $x$. Look for a quick link between what you are given and what you are asked for (doubling, halving, adding a constant). Solving for $x$ always works too; it is just slower.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Solve $4(x - 3) + 5 = 2x + 9$.',
      steps: ['Expand: $4x - 12 + 5 = 2x + 9$, so $4x - 7 = 2x + 9$.', 'Collect: $4x - 2x = 9 + 7$, so $2x = 16$.', 'Divide: $x = 8$.', 'Check: $4(5) + 5 = 25$ and $2(8) + 9 = 25$.'],
      answer: '$x = 8$',
    },
    {
      prompt: 'Solve $\\dfrac{x}{3} + \\dfrac{x - 1}{4} = 5$.',
      steps: [
        'The lowest common denominator is $12$. Multiply every term by $12$: $4x + 3(x - 1) = 60$.',
        'Expand and collect: $4x + 3x - 3 = 60$, so $7x = 63$.',
        'Divide: $x = 9$. Check: $3 + 2 = 5$.',
      ],
      answer: '$x = 9$',
    },
    {
      prompt: 'If $5x + 7 = 22$, what is the value of $10x + 3$?',
      choices: ['$15$', '$30$', '$33$', '$47$'],
      steps: ['Double both sides of the given equation: $10x + 14 = 44$.', 'Subtract $11$ from both sides to reach the target: $10x + 3 = 33$.'],
      answer: '$33$',
    },
  ],
  traps: [
    'A minus in front of a bracket changes every sign inside it: $-(x - 4) = -x + 4$, not $-x - 4$.',
    'When clearing fractions, multiply **every** term, including whole numbers like the $5$ in Example 2.',
    'Read the last line of the question. If it asks for $10x + 3$, the value of $x$ is not the answer.',
  ],
  quickCheck: [
    {
      question: 'Solve $7 - 2(x + 1) = x - 4$.',
      answer: '$x = 3$',
      why: 'Expand to $5 - 2x = x - 4$, then $9 = 3x$. Check: $7 - 2(4) = -1$ and $3 - 4 = -1$.',
    },
    {
      question: 'If $3(2y - 1) = 21$, what is the value of $2y - 1$?',
      choices: ['$4$', '$7$', '$11$', '$21$'],
      answer: '$7$',
      why: 'Divide both sides by $3$. There is no need to find $y$.',
    },
  ],
};
