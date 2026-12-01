import type { FigureShape, Lesson } from '../../types';

/** A(200,20), B(40,200), C(360,200); D and E are 40% of the way from A, so DE ∥ BC. */
const similar: FigureShape[] = [
  { kind: 'polygon', points: [[200, 20], [40, 200], [360, 200]] },
  { kind: 'polygon', points: [[200, 20], [136, 92], [264, 92]], fill: true },
  { kind: 'line', from: [136, 92], to: [264, 92], ink: 'accent' },
  { kind: 'label', at: [200, 8], text: 'A', italic: false, size: 'sm' },
  { kind: 'label', at: [28, 208], text: 'B', italic: false, size: 'sm' },
  { kind: 'label', at: [372, 208], text: 'C', italic: false, size: 'sm' },
  { kind: 'label', at: [122, 88], text: 'D', italic: false, size: 'sm' },
  { kind: 'label', at: [278, 88], text: 'E', italic: false, size: 'sm' },
  { kind: 'label', at: [154, 50], text: '4', size: 'sm' },
  { kind: 'label', at: [74, 140], text: '6', size: 'sm' },
  { kind: 'label', at: [200, 80], text: '?', size: 'sm' },
  { kind: 'label', at: [200, 216], text: '15', size: 'sm' },
];

export const lesson: Lesson = {
  slug: 'triangles-and-similarity',
  title: 'Triangles and similarity',
  summary: 'Triangle facts, congruence, and similar triangles: matching sides, scale factors and what happens to area.',
  minutes: 15,
  goals: [
    'Use isosceles and equilateral triangle facts and the triangle inequality',
    'Show triangles are similar and set up the side ratio correctly',
    'Use the fact that areas scale by the square of the scale factor',
  ],
  sections: [
    {
      heading: 'Triangle facts',
      blocks: [
        {
          type: 'list',
          items: [
            '**Isosceles:** two equal sides, and the angles opposite them are equal.',
            '**Equilateral:** three equal sides and three $60°$ angles.',
            'The longest side is opposite the largest angle.',
            '**Triangle inequality:** any two sides add up to more than the third. If two sides are $5$ and $9$, the third is between $9 - 5 = 4$ and $9 + 5 = 14$.',
          ],
        },
      ],
    },
    {
      heading: 'Congruent and similar triangles',
      blocks: [
        { type: 'text', text: '**Congruent** triangles have the same shape and size (shown by SSS, SAS, ASA or AAS). **Similar** triangles have the same shape but may differ in size: their angles are equal and their sides are in proportion.' },
        { type: 'rule', title: 'Angle-angle (AA)', text: 'If two angles of one triangle equal two angles of another, the triangles are similar. A line parallel to one side of a triangle cuts off a smaller similar triangle.' },
        { type: 'figure', width: 400, height: 225, shapes: similar, caption: '$DE \\parallel BC$, so triangle $ADE$ is similar to triangle $ABC$. Match $AD$ with $AB$ (the whole side, $4 + 6 = 10$), not with $DB$.' },
        {
          type: 'table',
          head: ['If lengths scale by $k$', 'then'],
          rows: [
            ['Every side and the perimeter', 'multiply by $k$'],
            ['Area', 'multiplies by $k^2$'],
            ['Volume (for solids)', 'multiplies by $k^3$'],
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'In the figure, $DE \\parallel BC$, $AD = 4$, $DB = 6$ and $BC = 15$. Find $DE$.',
      steps: ['The triangles are similar (AA), with $AB = 4 + 6 = 10$.', '$\\dfrac{DE}{BC} = \\dfrac{AD}{AB}$, so $\\dfrac{DE}{15} = \\dfrac{4}{10}$.', '$DE = 6$.'],
      answer: '$DE = 6$',
    },
    {
      prompt: 'Two similar triangles have a scale factor of $3$. The smaller has area $8$. What is the area of the larger?',
      steps: ['Area scales by $3^2 = 9$.', '$8 \\times 9 = 72$.'],
      answer: '$72$',
    },
    {
      prompt: 'An isosceles triangle has a vertex angle of $40°$. What are its base angles?',
      steps: ['The base angles are equal and share $180 - 40 = 140$.', 'Each is $70$.'],
      answer: '$70°$ each',
    },
  ],
  traps: [
    'In a "parallel line inside a triangle" figure, compare the small side with the **whole** side, not the leftover piece.',
    'Areas do not scale by $k$: doubling every side quadruples the area.',
    'Make sure matching sides are opposite equal angles; the side order in the figure can be rotated.',
  ],
  quickCheck: [
    {
      question: 'Two similar triangles have corresponding sides $6$ and $15$. The smaller triangle\'s perimeter is $20$. What is the larger triangle\'s perimeter?',
      answer: '$50$',
      why: 'Scale factor $\\tfrac{15}{6} = 2.5$, and perimeter scales by $k$: $20 \\times 2.5$.',
    },
    {
      question: 'Which set of lengths can be the sides of a triangle?',
      choices: ['$3, 4, 8$', '$5, 7, 10$', '$2, 2, 5$', '$1, 6, 7$'],
      answer: '$5, 7, 10$',
      why: '$5 + 7 > 10$. In the others, the two shorter sides add up to no more than the longest.',
    },
    {
      question: 'The areas of two similar triangles are in the ratio $4 : 9$. What is the ratio of their corresponding sides?',
      choices: ['$4 : 9$', '$2 : 3$', '$16 : 81$', '$8 : 27$'],
      answer: '$2 : 3$',
      why: 'Area ratio $= k^2$, so $k = \\sqrt{\\tfrac{4}{9}} = \\tfrac{2}{3}$.',
    },
  ],
};
