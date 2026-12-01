import type { FigureShape, Lesson } from '../../types';

/** Cylinder on the left, rectangular prism (hidden edges dashed) on the right. */
const solids: FigureShape[] = [
  { kind: 'ellipse', c: [120, 180], rx: 70, ry: 18 },
  { kind: 'line', from: [50, 40], to: [50, 180] },
  { kind: 'line', from: [190, 40], to: [190, 180] },
  { kind: 'ellipse', c: [120, 40], rx: 70, ry: 18, fill: true },
  { kind: 'line', from: [120, 40], to: [190, 40], ink: 'accent' },
  { kind: 'dot', at: [120, 40] },
  { kind: 'label', at: [155, 30], text: 'r', size: 'sm' },
  { kind: 'label', at: [206, 110], text: 'h', size: 'sm' },
  { kind: 'label', at: [120, 222], text: 'V = πr²h', size: 'sm', italic: false },
  { kind: 'polygon', points: [[300, 80], [440, 80], [440, 190], [300, 190]], fill: true },
  { kind: 'line', from: [300, 80], to: [350, 40] },
  { kind: 'line', from: [440, 80], to: [490, 40] },
  { kind: 'line', from: [350, 40], to: [490, 40] },
  { kind: 'line', from: [490, 40], to: [490, 150] },
  { kind: 'line', from: [440, 190], to: [490, 150] },
  { kind: 'line', from: [350, 40], to: [350, 150], dashed: true, ink: 'muted' },
  { kind: 'line', from: [350, 150], to: [490, 150], dashed: true, ink: 'muted' },
  { kind: 'line', from: [350, 150], to: [300, 190], dashed: true, ink: 'muted' },
  { kind: 'label', at: [370, 206], text: 'l', size: 'sm' },
  { kind: 'label', at: [480, 182], text: 'w', size: 'sm' },
  { kind: 'label', at: [286, 135], text: 'h', size: 'sm' },
  { kind: 'label', at: [395, 222], text: 'V = lwh', size: 'sm', italic: false },
];

/** Rectangle 10 × 6 with a semicircle of diameter 6 on the right end (scale 20 px per unit). */
const composite: FigureShape[] = [
  { kind: 'polygon', points: [[40, 30], [240, 30], [240, 150], [40, 150]], fill: true },
  { kind: 'arc', c: [240, 90], r: 60, from: -90, to: 90, fill: true, ink: 'accent' },
  { kind: 'line', from: [240, 30], to: [240, 150], dashed: true, ink: 'muted' },
  { kind: 'label', at: [140, 166], text: '10', size: 'sm' },
  { kind: 'label', at: [26, 90], text: '6', size: 'sm' },
];

export const lesson: Lesson = {
  slug: 'area-and-volume',
  title: 'Area and volume',
  summary: 'The formulas for flat shapes and solids, composite figures, surface area, and how area and volume scale.',
  minutes: 16,
  goals: [
    'Use area formulas for triangles, rectangles, trapezoids and circles',
    'Find the volume of prisms, cylinders, cones, pyramids and spheres',
    'Handle composite shapes and scaling ($k^2$ for area, $k^3$ for volume)',
  ],
  sections: [
    {
      heading: 'Area of flat shapes',
      blocks: [
        {
          type: 'table',
          head: ['Shape', 'Area'],
          rows: [
            ['Rectangle', '$lw$'],
            ['Triangle', '$\\tfrac{1}{2}bh$ (height perpendicular to the base)'],
            ['Parallelogram', '$bh$'],
            ['Trapezoid', '$\\tfrac{1}{2}(b_1 + b_2)h$'],
            ['Circle', '$\\pi r^2$'],
          ],
        },
        { type: 'text', text: 'For a **composite** shape, split it into pieces you know, then add (or subtract a cut-out piece).' },
        { type: 'figure', width: 320, height: 180, maxWidth: 360, shapes: composite, caption: 'Example 4: a $10 \\times 6$ rectangle plus a semicircle of diameter $6$.' },
      ],
    },
    {
      heading: 'Volume of solids',
      blocks: [
        { type: 'figure', width: 520, height: 235, maxWidth: 560, shapes: solids, caption: 'Prisms and cylinders: volume $=$ area of the base $\\times$ height. Dashed edges are hidden behind the solid.' },
        {
          type: 'table',
          head: ['Solid', 'Volume'],
          rows: [
            ['Rectangular prism', '$lwh$'],
            ['Cylinder', '$\\pi r^2 h$'],
            ['Pyramid', '$\\tfrac{1}{3}lwh$'],
            ['Cone', '$\\tfrac{1}{3}\\pi r^2 h$'],
            ['Sphere', '$\\tfrac{4}{3}\\pi r^3$'],
          ],
        },
        { type: 'callout', tone: 'note', title: 'The reference sheet', text: 'The SAT gives these formulas on its reference sheet. Knowing them by heart still saves time, and knowing when to use them is the real skill.' },
        { type: 'text', text: '**Surface area** is the total area of all faces. For a box: $2(lw + lh + wh)$.' },
      ],
    },
    {
      heading: 'Scaling',
      blocks: [
        { type: 'rule', title: 'Scale factor k', text: 'If every length is multiplied by $k$, area is multiplied by $k^2$ and volume by $k^3$. Doubling the radius of a sphere multiplies its volume by $8$.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A cylinder has radius $3$ and height $10$. What is its volume?',
      steps: ['$V = \\pi r^2 h = \\pi \\cdot 9 \\cdot 10$.'],
      answer: '$90\\pi$',
    },
    {
      prompt: 'A cone has radius $6$ and height $4$. What is its volume?',
      steps: ['$V = \\tfrac{1}{3}\\pi r^2 h = \\tfrac{1}{3}\\pi \\cdot 36 \\cdot 4 = 48\\pi$.'],
      answer: '$48\\pi$',
    },
    {
      prompt: 'A box measures $4$ by $5$ by $6$. Find its volume and surface area.',
      steps: ['Volume: $4 \\cdot 5 \\cdot 6 = 120$.', 'Surface area: $2(20 + 24 + 30) = 148$.'],
      answer: 'Volume $120$, surface area $148$',
    },
    {
      prompt: 'Find the area of the shape in the figure: a $10 \\times 6$ rectangle with a semicircle of diameter $6$ on one end.',
      steps: ['Rectangle: $60$.', 'Semicircle: radius $3$, area $\\tfrac{1}{2}\\pi(3)^2 = 4.5\\pi$.'],
      answer: '$60 + 4.5\\pi$',
    },
  ],
  traps: [
    'Using a slanted side as the height of a triangle; the height must be perpendicular to the base.',
    'Forgetting the $\\tfrac{1}{3}$ for cones and pyramids.',
    'Using the diameter instead of the radius in $\\pi r^2$ or $\\tfrac{4}{3}\\pi r^3$.',
  ],
  quickCheck: [
    {
      question: 'A cube has volume $64$. What is its surface area?',
      answer: '$96$',
      why: 'Side $4$; six faces of area $16$.',
    },
    {
      question: 'A cylinder has volume $72\\pi$ and radius $3$. What is its height?',
      answer: '$8$',
      why: '$9\\pi h = 72\\pi$, so $h = 8$.',
    },
    {
      question: 'Every side of a triangle is multiplied by $3$. What happens to its area?',
      choices: ['It triples', 'It is multiplied by $6$', 'It is multiplied by $9$', 'It is multiplied by $27$'],
      answer: 'It is multiplied by $9$',
      why: 'Area scales by $k^2 = 3^2$.',
    },
  ],
};
