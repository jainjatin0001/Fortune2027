import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'when-not-to-use-desmos',
  title: 'When not to use Desmos',
  summary: 'Know which questions are faster by hand, which need setting up before Desmos can help, and how to use the calculator as a check rather than a crutch.',
  minutes: 12,
  goals: [
    'Decide in a few seconds whether to graph, calculate or solve by hand',
    'Recognise question types where Desmos does not help at all',
    'Use Desmos to check an answer found by hand',
  ],
  sections: [
    {
      heading: 'The 20-second rule',
      blocks: [
        { type: 'rule', title: 'Ask before you open it', text: 'Can I type this question into Desmos, exactly as given, in under 20 seconds, and then read the answer from the screen? If yes, Desmos is a good choice. If the question needs setting up first, or the answer is not something you can read off a graph, solve it by hand.' },
        {
          type: 'table',
          head: ['Desmos is usually faster', 'Hand work is usually faster'],
          rows: [
            ['Solving a messy equation or system', 'One-step equations like $3x = 21$'],
            ['Counting solutions of a nonlinear system', 'Questions asking for an expression, e.g. "$x + 2$" when $3x + 6 = 21$'],
            ['Vertex, zeros, max and min of a quadratic', 'Word problems that first need an equation built from words'],
            ['Finding a function from a table (regression)', 'Geometry: angles, similar triangles, area and volume'],
            ['Finding a constant with a slider', 'Statistics concepts: mean versus median, sampling, margin of error'],
            ['Checking two expressions are equivalent', 'Percent and ratio problems that are a single multiplication'],
          ],
        },
      ],
    },
    {
      heading: 'Look for the shortcut first',
      blocks: [
        { type: 'text', text: 'The SAT often asks for an expression rather than $x$ itself. "If $3x + 6 = 21$, what is $x + 2$?" Dividing by $3$ gives $x + 2 = 7$ in one step. Desmos would find $x = 5$, then you still need to add $2$. Both work, but spotting the structure is faster and is the skill the question rewards.' },
        { type: 'callout', tone: 'tip', title: 'Read what is asked', text: 'Before any calculation, underline the exact quantity the question asks for. Many wrong answers come from solving correctly for the wrong thing.' },
      ],
    },
    {
      heading: 'Desmos as a checker',
      blocks: [
        { type: 'text', text: 'Even when you solve by hand, Desmos is a quick safety net:' },
        {
          type: 'list',
          items: [
            '**Equivalent expressions:** graph the original and your answer; if they are the same, one graph sits exactly on top of the other.',
            '**Factoring:** graph the quadratic; its zeros should match the factors you found.',
            '**Arithmetic:** retype a long calculation as a line in Desmos to confirm it.',
          ],
        },
        { type: 'callout', tone: 'note', title: 'Watch the clock', text: 'Each Math module gives roughly a minute and a half per question. If you have spent a minute fighting with the calculator, switch to algebra or make your best guess, flag the question, and move on.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'If $3x + 6 = 21$, what is the value of $x + 2$?',
      steps: ['Notice $3x + 6 = 3(x + 2)$.', 'So $3(x + 2) = 21$ and $x + 2 = 7$, with no need to find $x$.'],
      answer: '$7$',
    },
    {
      prompt: 'A jacket costs $\\$80$. It is discounted by $25\\%$, and then a $10\\%$ tax is added to the discounted price. What is the final price?',
      choices: ['$\\$62$', '$\\$66$', '$\\$68$', '$\\$72$'],
      steps: [
        'Graphing does not help: this needs a set-up, not a graph.',
        'Discounted price: $80 \\times 0.75 = 60$. With tax: $60 \\times 1.10 = 66$.',
        'Desmos is useful only as a plain calculator for $80 \\cdot 0.75 \\cdot 1.1$.',
      ],
      answer: '$\\$66$',
    },
    {
      prompt: 'Which expression is equivalent to $(x + 3)^2 - (x - 3)^2$?',
      choices: ['$0$', '$18$', '$6x$', '$12x$'],
      steps: [
        'By hand: $(x^2 + 6x + 9) - (x^2 - 6x + 9) = 12x$.',
        'Desmos check: graph $y = (x + 3)^2 - (x - 3)^2$ and $y = 12x$; they are the same line.',
      ],
      answer: '$12x$',
    },
  ],
  traps: [
    'Opening Desmos for every question, and losing time on ones that take seconds by hand.',
    'Solving for $x$ when the question asks for an expression like $2x - 1$.',
    'Trying to graph a word problem before writing its equation.',
    'Spending too long on a calculator approach that is not working instead of switching methods.',
  ],
  quickCheck: [
    {
      question: 'If $\\frac{x}{4} = 5$, what is $\\frac{x}{2}$? Should you use Desmos?',
      answer: '$10$, and no',
      why: '$\\frac{x}{2}$ is twice $\\frac{x}{4}$, so it is $10$. This takes seconds by hand.',
    },
    {
      question: 'Which of these is the best question to solve with Desmos?',
      choices: [
        'Finding the number of solutions to $x^3 - 3x = 1$',
        'Finding the median of a list of numbers',
        'Finding the measure of an angle in a triangle',
        'Finding $25\\%$ of $40$',
      ],
      answer: 'Finding the number of solutions to $x^3 - 3x = 1$',
      why: 'Graph $y = x^3 - 3x$ and $y = 1$ and count the crossings: $3$. The others are statistics, geometry or one-step arithmetic.',
    },
  ],
};
