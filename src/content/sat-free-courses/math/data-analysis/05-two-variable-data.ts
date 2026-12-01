import type { Lesson, Plot } from '../../types';

const study: [number, number][] = [
  [1, 43],
  [2, 47],
  [3, 48],
  [4, 52],
  [5, 53],
  [6, 57],
  [7, 58],
  [8, 62],
];
const fit = (x: number) => 2.5 * x + 41.5;

export const lesson: Lesson = {
  slug: 'two-variable-data',
  title: 'Scatterplots and lines of best fit',
  summary: 'Describe associations, use a line of best fit to predict, interpret its slope and intercept, and find residuals.',
  minutes: 15,
  goals: [
    'Describe the direction and strength of an association in a scatterplot',
    'Make predictions with a line of best fit and know when they are unreliable',
    'Interpret slope, intercept and residuals in context',
  ],
  sections: [
    {
      heading: 'Reading a scatterplot',
      blocks: [
        { type: 'text', text: 'Each dot is one individual, with one variable on each axis. Look at the overall pattern, not single dots.' },
        {
          type: 'table',
          head: ['Pattern', 'Name'],
          rows: [
            ['As $x$ increases, $y$ tends to increase', 'Positive association'],
            ['As $x$ increases, $y$ tends to decrease', 'Negative association'],
            ['No clear trend', 'No association'],
            ['Dots lie close to a line', 'Strong (linear) association'],
          ],
        },
        {
          type: 'graph',
          x: [0, 9],
          y: [35, 65],
          step: [1, 5],
          axisLabels: ['hours studied', 'score'],
          plots: [
            { kind: 'fn', fn: fit, label: 'ŷ = 2.5x + 41.5', labelAt: 7.2 },
            ...study.map(([x, y]): Plot => ({ kind: 'point', x, y, ink: 'ink' })),
            { kind: 'segment', from: [3, 48], to: [3, fit(3)], ink: 'bad', label: 'residual −1' },
          ],
          caption: 'Eight students: a strong positive association. The red segment is the residual for the student who studied $3$ hours: actual $48$, predicted $49$.',
        },
      ],
    },
    {
      heading: 'Using the line of best fit',
      blocks: [
        {
          type: 'list',
          items: [
            '**Predict** by substituting $x$ into the equation of the line.',
            '**Slope**: the predicted change in $y$ for each one-unit increase in $x$. Use the words "predicted" or "on average".',
            '**Intercept**: the predicted $y$ when $x = 0$; it may not make sense if $x = 0$ is far outside the data.',
          ],
        },
        { type: 'rule', title: 'Residual', text: 'residual $=$ actual $-$ predicted. Positive: the point is above the line. Negative: below it.' },
        { type: 'callout', tone: 'tip', title: 'Do not extrapolate far', text: 'Predictions inside the range of the data (here $1$ to $8$ hours) are reasonable. Predicting for $30$ hours of study would be unreliable: the pattern may not continue.' },
      ],
    },
    {
      heading: 'Linear or exponential model?',
      blocks: [
        { type: 'text', text: 'If the dots curve upward more and more steeply, an exponential model fits better than a line. On the SAT, compare a few points: equal **differences** suggest linear, equal **ratios** suggest exponential.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Using $\\hat{y} = 2.5x + 41.5$, predict the score of a student who studies $5.5$ hours.',
      steps: ['$2.5 \\times 5.5 = 13.75$.', '$13.75 + 41.5 = 55.25$.'],
      answer: 'About $55$',
    },
    {
      prompt: 'What do the slope $2.5$ and the intercept $41.5$ mean here?',
      steps: ['Slope: each additional hour of study is associated with a predicted increase of $2.5$ points.', 'Intercept: the predicted score for a student who studies $0$ hours is $41.5$.'],
      answer: '$+2.5$ points per hour; $41.5$ points at $0$ hours',
    },
    {
      prompt: 'The student who studied $3$ hours scored $48$. What is the residual?',
      steps: ['Predicted: $2.5(3) + 41.5 = 49$.', 'Residual: $48 - 49 = -1$, so the point lies $1$ point below the line.'],
      answer: '$-1$',
    },
  ],
  traps: [
    'An association does not prove that one variable causes the other (see "Evaluating studies").',
    'Residual is actual minus predicted, not the other way round.',
    'Reading a value off the graph when the question asks for the value predicted by the equation (or the reverse).',
  ],
  quickCheck: [
    {
      question: 'A café models daily hot drink sales $y$ against the outdoor temperature $x$ (°C) with $\\hat{y} = -0.8x + 95$. What does $-0.8$ mean?',
      choices: [
        'Sales fall by $0.8$ for each $1$°C warmer, on average',
        'Sales are $0.8$ when the temperature is $0$°C',
        'Temperature falls $0.8$°C per sale',
        'Sales fall by $80\\%$ each degree',
      ],
      answer: 'Sales fall by $0.8$ for each $1$°C warmer, on average',
      why: 'The slope is the predicted change in $y$ per one-unit increase in $x$.',
    },
    {
      question: 'A model predicts $\\hat{y} = 1.2x + 3$. A data point is $(5, 10)$. What is its residual?',
      answer: '$1$',
      why: 'Predicted $1.2(5) + 3 = 9$; residual $= 10 - 9 = 1$.',
    },
    {
      question: 'In a scatterplot, as $x$ increases, $y$ tends to decrease, and the points lie close to a line. How is the association described?',
      choices: ['Strong positive', 'Strong negative', 'Weak positive', 'None'],
      answer: 'Strong negative',
      why: 'Decreasing means negative; close to a line means strong.',
    },
  ],
};
