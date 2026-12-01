import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'unit-conversion',
  title: 'Units and conversions',
  summary: 'Convert any unit by multiplying by fractions equal to $1$, including rates, areas and volumes.',
  minutes: 12,
  goals: [
    'Convert units by chaining conversion factors',
    'Convert rates such as miles per hour to feet per second',
    'Square or cube the factor when converting area or volume',
  ],
  sections: [
    {
      heading: 'Multiply by 1, in a useful form',
      blocks: [
        { type: 'text', text: 'Since $1$ foot $= 12$ inches, the fraction $\\dfrac{12 \\text{ in}}{1 \\text{ ft}}$ equals $1$. Multiplying by it changes the units without changing the amount. Arrange each fraction so the unit you want to remove is on the opposite side and cancels.' },
        { type: 'math', tex: '2.5 \\text{ h} \\times \\frac{60 \\text{ min}}{1 \\text{ h}} \\times \\frac{60 \\text{ s}}{1 \\text{ min}} = 9000 \\text{ s}' },
        {
          type: 'table',
          head: ['Length', 'Time', 'Metric'],
          rows: [
            ['$1$ ft $= 12$ in', '$1$ min $= 60$ s', '$1$ m $= 100$ cm'],
            ['$1$ yd $= 3$ ft', '$1$ h $= 60$ min', '$1$ km $= 1{,}000$ m'],
            ['$1$ mile $= 5{,}280$ ft', '$1$ day $= 24$ h', '$1$ L $= 1{,}000$ mL'],
          ],
        },
        { type: 'callout', tone: 'note', title: 'On test day', text: 'The SAT gives you any conversion that is not common knowledge. Your job is to set the fractions up so the units cancel.' },
      ],
    },
    {
      heading: 'Area and volume conversions',
      blocks: [
        { type: 'text', text: 'A square foot is $12$ in by $12$ in, so it holds $144$ square inches, not $12$. Square the factor for area and cube it for volume.' },
        { type: 'figure', width: 360, height: 210, maxWidth: 380, caption: '$1$ ft $= 12$ in, so $1 \\text{ ft}^2 = 12 \\times 12 = 144 \\text{ in}^2$.', shapes: [
          { kind: 'polygon', points: [[90, 20], [270, 20], [270, 200], [90, 200]], ink: 'accent', fill: true },
          ...Array.from({ length: 11 }, (_, i) => ({ kind: 'line' as const, from: [90 + (i + 1) * 15, 20] as [number, number], to: [90 + (i + 1) * 15, 200] as [number, number], ink: 'muted' as const })),
          ...Array.from({ length: 11 }, (_, i) => ({ kind: 'line' as const, from: [90, 20 + (i + 1) * 15] as [number, number], to: [270, 20 + (i + 1) * 15] as [number, number], ink: 'muted' as const })),
          { kind: 'label', at: [45, 110], text: '12 in', size: 'sm', italic: false },
          { kind: 'label', at: [315, 110], text: '1 ft', size: 'sm', italic: false },
        ] },
        {
          type: 'table',
          head: ['From', 'To', 'Factor'],
          rows: [
            ['$\\text{ft}^2$', '$\\text{in}^2$', '$12^2 = 144$'],
            ['$\\text{yd}^2$', '$\\text{ft}^2$', '$3^2 = 9$'],
            ['$\\text{ft}^3$', '$\\text{in}^3$', '$12^3 = 1{,}728$'],
            ['$\\text{m}^3$', '$\\text{cm}^3$', '$100^3 = 1{,}000{,}000$'],
          ],
        },
      ],
    },
    {
      heading: 'Rates with two units',
      blocks: [
        { type: 'text', text: 'Convert the top unit and the bottom unit separately. **Density** is mass per unit of volume, $d = \\tfrac{m}{V}$, and is handled the same way.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Convert $2.5$ hours to seconds.',
      steps: ['$2.5 \\times 60 = 150$ minutes.', '$150 \\times 60 = 9000$ seconds.'],
      answer: '$9{,}000$ seconds',
    },
    {
      prompt: 'Convert $60$ miles per hour to feet per second.',
      steps: ['Miles to feet on top: $60 \\times 5280 = 316{,}800$ feet per hour.', 'Hours to seconds on the bottom: $1$ hour $= 3600$ s.', '$316{,}800 \\div 3600 = 88$.'],
      answer: '$88$ feet per second',
    },
    {
      prompt: 'A room is $12$ ft by $15$ ft. What is its area in square yards?',
      steps: ['Area: $12 \\times 15 = 180 \\text{ ft}^2$.', '$1 \\text{ yd}^2 = 9 \\text{ ft}^2$, so $180 \\div 9 = 20$.'],
      answer: '$20$ square yards',
    },
    {
      prompt: 'A metal block has a volume of $250 \\text{ cm}^3$ and a density of $2.7$ grams per $\\text{cm}^3$. What is its mass?',
      steps: ['$m = d \\times V = 2.7 \\times 250$.'],
      answer: '$675$ grams',
    },
  ],
  traps: [
    'Converting area with the length factor: $1 \\text{ ft}^2$ is $144 \\text{ in}^2$, not $12$.',
    'Multiplying when you should divide: check that the units cancel on paper.',
    'In a rate, converting only the top unit and forgetting the bottom one.',
  ],
  quickCheck: [
    {
      question: 'How many meters are in $3.2$ kilometers?',
      answer: '$3{,}200$',
      why: '$1$ km $= 1000$ m, so $3.2 \\times 1000$.',
    },
    {
      question: 'A pump moves $18$ liters of water per minute. How many milliliters does it move per second?',
      answer: '$300$',
      why: '$18$ L $= 18{,}000$ mL per minute; divide by $60$ seconds.',
    },
    {
      question: 'How many cubic inches are in $2$ cubic feet?',
      choices: ['$24$', '$288$', '$1{,}728$', '$3{,}456$'],
      answer: '$3{,}456$',
      why: '$1 \\text{ ft}^3 = 12^3 = 1728 \\text{ in}^3$, so $2 \\times 1728$.',
    },
  ],
};
