import type { FigureShape, Lesson } from '../../types';

/** Circle O(150,120) r 90; sector from 30° to 120°. */
const sector: FigureShape[] = [
  { kind: 'circle', c: [150, 120], r: 90 },
  { kind: 'arc', c: [150, 120], r: 90, from: 30, to: 120, fill: true },
  { kind: 'line', from: [150, 120], to: [227.9, 75] },
  { kind: 'line', from: [150, 120], to: [105, 42.1] },
  { kind: 'arc', c: [150, 120], r: 20, from: 30, to: 120, ink: 'ink' },
  { kind: 'dot', at: [150, 120] },
  { kind: 'label', at: [142, 136], text: 'O', italic: false, size: 'sm' },
  { kind: 'label', at: [158, 92], text: 'θ' },
  { kind: 'label', at: [196, 106], text: 'r', size: 'sm' },
  { kind: 'label', at: [186, 22], text: 'arc', size: 'sm' },
];

/** Same circle; A at 30°, B at 100°, P at 240°: central angle AOB = 70°, inscribed angle APB = 35°. */
const inscribed: FigureShape[] = [
  { kind: 'circle', c: [150, 120], r: 90 },
  { kind: 'line', from: [150, 120], to: [227.9, 75], ink: 'accent' },
  { kind: 'line', from: [150, 120], to: [134.4, 31.4], ink: 'accent' },
  { kind: 'line', from: [105, 197.9], to: [227.9, 75] },
  { kind: 'line', from: [105, 197.9], to: [134.4, 31.4] },
  { kind: 'dot', at: [150, 120] },
  { kind: 'dot', at: [105, 197.9] },
  { kind: 'dot', at: [227.9, 75] },
  { kind: 'dot', at: [134.4, 31.4] },
  { kind: 'label', at: [136, 110], text: 'O', italic: false, size: 'sm' },
  { kind: 'label', at: [174, 100], text: '70°', size: 'sm', italic: false },
  { kind: 'label', at: [124, 168], text: '35°', size: 'sm', italic: false },
  { kind: 'label', at: [96, 214], text: 'P', italic: false, size: 'sm' },
  { kind: 'label', at: [240, 70], text: 'A', italic: false, size: 'sm' },
  { kind: 'label', at: [132, 18], text: 'B', italic: false, size: 'sm' },
];

export const lesson: Lesson = {
  slug: 'circles-arcs-and-sectors',
  title: 'Circles: arcs, sectors and radians',
  summary: 'Circumference and area, arc length and sector area as fractions of the circle, radians, and central vs inscribed angles.',
  minutes: 16,
  goals: [
    'Find arc lengths and sector areas as a fraction of the whole circle',
    'Convert between degrees and radians, and use $s = r\\theta$',
    'Use the central and inscribed angle rules and tangent lines',
  ],
  sections: [
    {
      heading: 'The whole circle',
      blocks: [
        {
          type: 'table',
          head: ['Measure', 'Formula'],
          rows: [
            ['Circumference', '$C = 2\\pi r = \\pi d$'],
            ['Area', '$A = \\pi r^2$'],
            ['Angle all the way around', '$360°$, or $2\\pi$ radians'],
          ],
        },
      ],
    },
    {
      heading: 'Arcs and sectors: take a fraction',
      blocks: [
        { type: 'figure', width: 300, height: 230, maxWidth: 340, shapes: sector, caption: 'A central angle $\\theta$ cuts off an arc and a sector. They are the same fraction of the circle as $\\theta$ is of $360°$.' },
        { type: 'math', tex: '\\text{arc length} = \\frac{\\theta}{360} \\cdot 2\\pi r \\qquad \\text{sector area} = \\frac{\\theta}{360} \\cdot \\pi r^2' },
      ],
    },
    {
      heading: 'Radians',
      blocks: [
        { type: 'rule', title: 'Conversion', text: '$180° = \\pi$ radians. Degrees to radians: multiply by $\\tfrac{\\pi}{180}$. Radians to degrees: multiply by $\\tfrac{180}{\\pi}$.' },
        {
          type: 'table',
          head: ['Degrees', '$30°$', '$45°$', '$60°$', '$90°$', '$180°$', '$360°$'],
          rows: [['Radians', '$\\tfrac{\\pi}{6}$', '$\\tfrac{\\pi}{4}$', '$\\tfrac{\\pi}{3}$', '$\\tfrac{\\pi}{2}$', '$\\pi$', '$2\\pi$']],
        },
        { type: 'text', text: 'With the angle in radians, arc length is simply $s = r\\theta$. That is the definition of a radian: the angle whose arc equals the radius.' },
      ],
    },
    {
      heading: 'Angles in a circle',
      blocks: [
        { type: 'figure', width: 300, height: 230, maxWidth: 340, shapes: inscribed, caption: 'An inscribed angle (vertex on the circle) is half the central angle on the same arc: $\\tfrac{70}{2} = 35$.' },
        {
          type: 'list',
          items: [
            'A **central angle** (vertex at the centre) equals its arc.',
            'An **inscribed angle** is half of its arc. An angle inscribed in a semicircle is $90°$.',
            'A **tangent** line touches the circle once and is perpendicular to the radius at that point.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A circle has radius $6$. A central angle of $60°$ cuts off an arc and a sector. Find both.',
      steps: ['$60°$ is $\\tfrac{60}{360} = \\tfrac{1}{6}$ of the circle.', 'Arc: $\\tfrac{1}{6} \\cdot 12\\pi = 2\\pi$.', 'Sector: $\\tfrac{1}{6} \\cdot 36\\pi = 6\\pi$.'],
      answer: 'Arc $2\\pi$, sector area $6\\pi$',
    },
    {
      prompt: 'Convert $135°$ to radians and $\\tfrac{5\\pi}{6}$ radians to degrees.',
      steps: ['$135 \\cdot \\tfrac{\\pi}{180} = \\tfrac{3\\pi}{4}$.', '$\\tfrac{5\\pi}{6} \\cdot \\tfrac{180}{\\pi} = 150$.'],
      answer: '$\\tfrac{3\\pi}{4}$ and $150°$',
    },
    {
      prompt: 'An arc of length $4\\pi$ lies on a circle of radius $8$. What is the central angle in degrees?',
      steps: ['$\\theta = \\tfrac{s}{r} = \\tfrac{4\\pi}{8} = \\tfrac{\\pi}{2}$ radians.', '$\\tfrac{\\pi}{2}$ radians $= 90°$.'],
      answer: '$90°$',
    },
  ],
  traps: [
    'Using the diameter in $\\pi r^2$: halve it first.',
    'Using $s = r\\theta$ with $\\theta$ in degrees; it needs radians.',
    'Confusing the inscribed angle with the central angle: inscribed is half.',
  ],
  quickCheck: [
    {
      question: 'A circle has area $49\\pi$. What is its circumference?',
      choices: ['$7\\pi$', '$14\\pi$', '$49\\pi$', '$98\\pi$'],
      answer: '$14\\pi$',
      why: '$r^2 = 49$ gives $r = 7$, and $2\\pi r = 14\\pi$.',
    },
    {
      question: 'What is the area of a sector with central angle $120°$ in a circle of radius $3$?',
      answer: '$3\\pi$',
      why: '$\\tfrac{120}{360} = \\tfrac{1}{3}$ of $9\\pi$.',
    },
    {
      question: 'How many degrees is $\\tfrac{2\\pi}{3}$ radians?',
      answer: '$120$',
      why: '$\\tfrac{2\\pi}{3} \\cdot \\tfrac{180}{\\pi} = 120$.',
    },
  ],
};
