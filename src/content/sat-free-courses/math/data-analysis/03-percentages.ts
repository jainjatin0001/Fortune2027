import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'percentages',
  title: 'Percentages and percent change',
  summary: 'Find a percent of a number, percent increase and decrease, original prices, and why +20% then −20% is not zero.',
  minutes: 15,
  goals: [
    'Solve the three basic percent questions with one equation',
    'Calculate percent change and use multipliers like $1.15$ and $0.85$',
    'Work backwards to an original value and combine successive changes',
  ],
  sections: [
    {
      heading: 'One equation for every basic percent question',
      blocks: [
        { type: 'rule', title: 'Part = percent × whole', text: 'Write the percent as a decimal: $35\\%$ of $240$ is $0.35 \\times 240 = 84$. "What percent of $50$ is $18$?" is $p \\times 50 = 18$, so $p = 0.36 = 36\\%$.' },
      ],
    },
    {
      heading: 'Percent change',
      blocks: [
        { type: 'math', tex: '\\text{percent change} = \\frac{\\text{new} - \\text{original}}{\\text{original}} \\times 100\\%' },
        { type: 'text', text: 'Always divide by the **original** value. A positive result is an increase, a negative one a decrease.' },
        {
          type: 'table',
          head: ['Change', 'Multiply by'],
          rows: [
            ['Increase by $15\\%$', '$1.15$'],
            ['Decrease by $15\\%$', '$0.85$'],
            ['Increase by $100\\%$ (doubles)', '$2$'],
            ['Decrease by $8\\%$', '$0.92$'],
          ],
        },
      ],
    },
    {
      heading: 'Successive changes multiply',
      blocks: [
        { type: 'text', text: 'Two changes in a row multiply their factors; they do not add. A $20\\%$ rise followed by a $20\\%$ fall gives $1.2 \\times 0.8 = 0.96$: an overall **$4\\%$ decrease**, because the second change is a percent of a bigger number.' },
        {
          type: 'bars',
          categories: ['start', 'after +20%', 'after −20%'],
          values: [100, 120, 96],
          yMax: 140,
          yStep: 20,
          highlight: [2],
          yLabel: 'price ($)',
          caption: 'A $100$-dollar item: up $20\\%$ to $120$, then down $20\\%$ of $120$ (that is, $24$) to $96$.',
        },
      ],
    },
    {
      heading: 'Working backwards',
      blocks: [
        { type: 'text', text: 'If you know the value **after** a change, divide by the multiplier to get the original. A jacket costing $68$ dollars after a $15\\%$ discount was originally $68 \\div 0.85 = 80$ dollars.' },
        { type: 'callout', tone: 'tip', title: 'Percent vs percentage points', text: 'A rate that moves from $20\\%$ to $25\\%$ rose by $5$ **percentage points**, but by $25\\%$ in **percent** terms ($\\tfrac{5}{20}$).' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'What is $35\\%$ of $240$?',
      steps: ['$0.35 \\times 240 = 84$.'],
      answer: '$84$',
    },
    {
      prompt: 'A price rises from $80$ dollars to $92$ dollars. What is the percent increase?',
      steps: ['Change: $92 - 80 = 12$.', 'Divide by the original: $\\tfrac{12}{80} = 0.15$.'],
      answer: '$15\\%$',
    },
    {
      prompt: 'After a $15\\%$ discount, a jacket costs $68$ dollars. What was the original price?',
      steps: ['Sale price $= 0.85 \\times$ original.', 'Original $= 68 \\div 0.85 = 80$.'],
      answer: '$80$ dollars',
    },
    {
      prompt: 'A stock rises $20\\%$ one month and falls $20\\%$ the next. What is the overall percent change?',
      steps: ['Combined factor: $1.20 \\times 0.80 = 0.96$.', '$0.96$ means $96\\%$ of the start: a $4\\%$ decrease.'],
      answer: 'A $4\\%$ decrease',
    },
  ],
  traps: [
    'Dividing by the new value instead of the original when finding percent change.',
    'Finding the original price by adding the discount back: $68 + 15\\%$ of $68$ is not $80$.',
    'Adding successive percents: $+20\\%$ then $-20\\%$ is not $0\\%$.',
  ],
  quickCheck: [
    {
      question: '$18$ is what percent of $72$?',
      answer: '$25\\%$',
      why: '$\\tfrac{18}{72} = 0.25$.',
    },
    {
      question: 'A town\'s population falls from $2{,}500$ to $2{,}000$. What is the percent decrease?',
      choices: ['$20\\%$', '$25\\%$', '$50\\%$', '$80\\%$'],
      answer: '$20\\%$',
      why: 'The drop is $500$, and $\\tfrac{500}{2500} = 0.2$. Dividing by $2000$ would give the wrong answer, $25\\%$.',
    },
    {
      question: 'With $8\\%$ sales tax, a total bill is $54$ dollars. What was the price before tax?',
      answer: '$50$ dollars',
      why: 'Total $= 1.08 \\times$ price, so price $= 54 \\div 1.08 = 50$.',
    },
  ],
};
