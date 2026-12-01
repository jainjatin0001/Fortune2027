import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'linear-models-from-word-problems',
  title: 'Writing linear models from word problems',
  summary: 'Turn a paragraph into an equation by finding the starting amount and the rate, then answer the question asked.',
  minutes: 13,
  goals: [
    'Pick out the starting amount and the rate in a word problem',
    'Write models of the form $y = mx + b$ and $ax + by = c$',
    'Build a model from two data points',
  ],
  sections: [
    {
      heading: 'Find the two ingredients',
      blocks: [
        { type: 'text', text: 'Most linear word problems are built from a **starting amount** (a fee, a deposit, an initial height) and a **rate** (per hour, per item, each month). The rate multiplies the variable; the starting amount stands alone.' },
        {
          type: 'table',
          head: ['Phrase in the question', 'Usually means'],
          rows: [
            ['"per", "each", "for every"', 'a rate: the coefficient of the variable'],
            ['"fee", "initial", "already has", "flat"', 'a constant term'],
            ['"decreases by", "loses", "spends"', 'a negative rate'],
            ['"at least" / "at most"', 'an inequality, not an equation (see the last lesson)'],
          ],
        },
      ],
    },
    {
      heading: 'Two quantities that share a total',
      blocks: [
        { type: 'text', text: 'When two kinds of item add up to a total cost or total amount, use the form $ax + by = c$: price of the first kind times how many, plus price of the second kind times how many, equals the total.' },
      ],
    },
    {
      heading: 'A model from two data points',
      blocks: [
        { type: 'text', text: 'If you are told the value at two different times, the rate is the change in value divided by the change in time. Then work back to the value at time $0$.' },
        {
          type: 'graph',
          x: [0, 13],
          y: [0, 40],
          step: 2,
          labelEvery: 2,
          axisLabels: ['t (hours)', 'h (cm)'],
          plots: [
            { kind: 'fn', fn: (t) => 36 - 3 * t, domain: [0, 12], label: 'h = 36 − 3t', labelAt: 8 },
            { kind: 'point', x: 2, y: 30, label: '(2, 30)' },
            { kind: 'point', x: 5, y: 21, label: '(5, 21)' },
            { kind: 'point', x: 0, y: 36, ink: 'accent', label: 'start: 36 cm' },
            { kind: 'point', x: 12, y: 0, ink: 'accent' },
          ],
          caption: 'The candle from Example 3. Two data points fix the slope ($-3$ cm per hour); following the line back to $t = 0$ gives the starting height, and it reaches $0$ (burns out) at $t = 12$.',
        },
        { type: 'rule', title: 'Units check', text: 'Rate units times variable units must equal the units of the answer: (dollars per month) $\\times$ (months) $=$ dollars.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A gym charges a $40$-dollar joining fee and $25$ dollars per month. After how many months will a member have paid $315$ dollars in total?',
      steps: ['Model: $T = 25n + 40$, where $n$ is the number of months.', 'Set $25n + 40 = 315$: $25n = 275$.', '$n = 11$. Check: $25(11) + 40 = 315$.'],
      answer: '$11$ months',
    },
    {
      prompt: 'A school play sold adult tickets for $12$ dollars and student tickets for $7$ dollars, collecting $1{,}090$ dollars. If $50$ adult tickets were sold, how many student tickets were sold?',
      steps: ['Model: $12a + 7s = 1090$.', 'Substitute $a = 50$: $600 + 7s = 1090$, so $7s = 490$.', '$s = 70$.'],
      answer: '$70$ student tickets',
    },
    {
      prompt: 'A candle is $30$ cm tall after burning for $2$ hours and $21$ cm tall after $5$ hours. It burns at a constant rate. Write its height $h$ after $t$ hours.',
      steps: ['Rate: $\\dfrac{21 - 30}{5 - 2} = -3$ cm per hour.', 'Starting height: $30 + 2(3) = 36$ cm.', 'Check at $t = 5$: $36 - 15 = 21$.'],
      answer: '$h = 36 - 3t$',
    },
  ],
  traps: [
    'Putting the fee on the variable (e.g. $40n + 25$) is the most common wrong answer choice. Ask: which number repeats every month?',
    'With two data points, the starting value is not the first number you are given unless that point is at time $0$.',
    'Answer in the units asked for: if the question wants minutes and your variable counts hours, convert.',
  ],
  quickCheck: [
    {
      question: 'A taxi charges $3.50$ dollars plus $2.25$ dollars per mile. Which expression gives the cost, in dollars, of an $m$-mile trip?',
      choices: ['$3.50m + 2.25$', '$2.25m + 3.50$', '$5.75m$', '$2.25(m + 3.50)$'],
      answer: '$2.25m + 3.50$',
      why: 'The $2.25$ repeats for every mile; the $3.50$ is charged once.',
    },
    {
      question: 'Max has $480$ dollars and spends $35$ dollars each week. After how many weeks will he have $165$ dollars left?',
      answer: '$9$',
      why: '$480 - 35w = 165$ gives $35w = 315$, so $w = 9$.',
    },
  ],
};
