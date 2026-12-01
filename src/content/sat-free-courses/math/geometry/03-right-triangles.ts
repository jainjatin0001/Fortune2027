import type { FigureShape, Lesson } from '../../types';

const pythagoras: FigureShape[] = [
  { kind: 'polygon', points: [[60, 180], [60, 40], [300, 180]], fill: true },
  { kind: 'rightAngle', at: [60, 180], a: [60, 40], b: [300, 180] },
  { kind: 'label', at: [42, 110], text: 'a' },
  { kind: 'label', at: [180, 198], text: 'b' },
  { kind: 'label', at: [192, 98], text: 'c' },
];

/** Left: 45-45-90 with legs x. Right: 30-60-90 with short leg x (80 px), long leg x√3, hypotenuse 2x. */
const special: FigureShape[] = [
  { kind: 'polygon', points: [[40, 190], [190, 190], [40, 40]], fill: true },
  { kind: 'rightAngle', at: [40, 190], a: [40, 40], b: [190, 190] },
  { kind: 'label', at: [24, 115], text: 'x' },
  { kind: 'label', at: [115, 208], text: 'x' },
  { kind: 'label', at: [135, 104], text: 'x√2' },
  { kind: 'label', at: [154, 178], text: '45°', size: 'sm', italic: false },
  { kind: 'label', at: [54, 74], text: '45°', size: 'sm', italic: false },
  { kind: 'polygon', points: [[300, 190], [438.6, 190], [300, 110]], fill: true, ink: 'ink' },
  { kind: 'rightAngle', at: [300, 190], a: [300, 110], b: [438.6, 190] },
  { kind: 'label', at: [286, 150], text: 'x' },
  { kind: 'label', at: [370, 208], text: 'x√3' },
  { kind: 'label', at: [382, 138], text: '2x' },
  { kind: 'label', at: [404, 180], text: '30°', size: 'sm', italic: false },
  { kind: 'label', at: [314, 132], text: '60°', size: 'sm', italic: false },
];

export const lesson: Lesson = {
  slug: 'right-triangles',
  title: 'Right triangles and special right triangles',
  summary: 'The Pythagorean theorem, the triples worth memorising, and the side ratios of 45-45-90 and 30-60-90 triangles.',
  minutes: 15,
  goals: [
    'Find a missing side with $a^2 + b^2 = c^2$, and recognise Pythagorean triples',
    'Use the side ratios of $45°$-$45°$-$90°$ and $30°$-$60°$-$90°$ triangles',
    'Find the distance between two points',
  ],
  sections: [
    {
      heading: 'The Pythagorean theorem',
      blocks: [
        { type: 'figure', width: 340, height: 215, shapes: pythagoras, caption: 'In a right triangle with legs $a$ and $b$ and hypotenuse $c$ (opposite the right angle): $a^2 + b^2 = c^2$.' },
        { type: 'text', text: 'It works the other way too: if $a^2 + b^2 = c^2$ for the three sides, the triangle has a right angle.' },
        {
          type: 'table',
          head: ['Pythagorean triple', 'Common multiples'],
          rows: [
            ['$3, 4, 5$', '$6, 8, 10$ · $9, 12, 15$ · $15, 20, 25$'],
            ['$5, 12, 13$', '$10, 24, 26$'],
            ['$8, 15, 17$', '$16, 30, 34$'],
            ['$7, 24, 25$', ''],
          ],
        },
      ],
    },
    {
      heading: 'Special right triangles',
      blocks: [
        { type: 'figure', width: 470, height: 220, maxWidth: 520, shapes: special, caption: 'Side ratios: $45°$-$45°$-$90°$ is $x : x : x\\sqrt{2}$, and $30°$-$60°$-$90°$ is $x : x\\sqrt{3} : 2x$ (shortest side opposite $30°$).' },
        { type: 'callout', tone: 'note', title: 'Where they come from', text: 'A square cut along its diagonal gives two $45°$-$45°$-$90°$ triangles. An equilateral triangle cut in half gives two $30°$-$60°$-$90°$ triangles, which is why the hypotenuse is twice the short side.' },
      ],
    },
    {
      heading: 'Distance between two points',
      blocks: [
        { type: 'text', text: 'The horizontal and vertical gaps between two points are the legs of a right triangle, so the distance is the hypotenuse.' },
        { type: 'math', tex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}' },
        {
          type: 'graph',
          x: [-1, 9],
          y: [-1, 11],
          plots: [
            { kind: 'segment', from: [1, 2], to: [7, 10], ink: 'accent', label: 'd = 10' },
            { kind: 'segment', from: [1, 2], to: [7, 2], dashed: true, label: '6' },
            { kind: 'segment', from: [7, 2], to: [7, 10], dashed: true, label: '8' },
            { kind: 'point', x: 1, y: 2, label: '(1, 2)', labelPos: 'sw' },
            { kind: 'point', x: 7, y: 10, label: '(7, 10)', labelPos: 'nw' },
          ],
          caption: 'From $(1, 2)$ to $(7, 10)$: legs $6$ and $8$, so $d = \\sqrt{36 + 64} = 10$.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A right triangle has legs $9$ and $12$. How long is the hypotenuse?',
      steps: ['$9, 12$ is $3, 4$ times $3$, so the hypotenuse is $5 \\times 3$.', 'Check: $81 + 144 = 225 = 15^2$.'],
      answer: '$15$',
    },
    {
      prompt: 'A right triangle has hypotenuse $26$ and one leg $10$. Find the other leg.',
      steps: ['$10, ?, 26$ is $5, 12, 13$ times $2$.', 'Or: $\\sqrt{26^2 - 10^2} = \\sqrt{676 - 100} = \\sqrt{576} = 24$.'],
      answer: '$24$',
    },
    {
      prompt: 'A $45°$-$45°$-$90°$ triangle has a hypotenuse of $10$. How long is each leg?',
      steps: ['$x\\sqrt{2} = 10$, so $x = \\dfrac{10}{\\sqrt{2}}$.', 'Rationalise: $\\dfrac{10\\sqrt{2}}{2} = 5\\sqrt{2}$.'],
      answer: '$5\\sqrt{2}$',
    },
    {
      prompt: 'In a $30°$-$60°$-$90°$ triangle, the side opposite the $30°$ angle is $7$. Find the other two sides.',
      steps: ['Short side $x = 7$.', 'Hypotenuse $2x = 14$; long leg $x\\sqrt{3} = 7\\sqrt{3}$.'],
      answer: '$14$ and $7\\sqrt{3}$',
    },
  ],
  traps: [
    'The hypotenuse is always opposite the right angle and is the longest side; make sure $c$ is that side.',
    'In a $30°$-$60°$-$90°$ triangle, $x\\sqrt{3}$ is opposite $60°$ and $2x$ is the hypotenuse; mixing them up is the common error.',
    'For a missing leg, subtract: $b^2 = c^2 - a^2$.',
  ],
  quickCheck: [
    {
      question: 'A $13$-foot ladder leans against a wall and reaches $12$ feet up. How far is its base from the wall?',
      answer: '$5$ feet',
      why: '$\\sqrt{13^2 - 12^2} = \\sqrt{25} = 5$.',
    },
    {
      question: 'What is the height of an equilateral triangle with side length $8$?',
      choices: ['$4$', '$4\\sqrt{2}$', '$4\\sqrt{3}$', '$8\\sqrt{3}$'],
      answer: '$4\\sqrt{3}$',
      why: 'The height splits it into two $30°$-$60°$-$90°$ triangles with short side $4$, so the height is $4\\sqrt{3}$.',
    },
    {
      question: 'Is a triangle with sides $7$, $24$ and $25$ a right triangle?',
      choices: ['Yes', 'No'],
      answer: 'Yes',
      why: '$49 + 576 = 625 = 25^2$.',
    },
  ],
};
