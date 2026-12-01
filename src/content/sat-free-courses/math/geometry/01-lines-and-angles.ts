import type { FigureShape, Lesson } from '../../types';

/** Two lines crossing at O = (200, 110): the right and left angles are 53°, top and bottom 127°. */
const crossing: FigureShape[] = [
  { kind: 'line', from: [60, 180], to: [340, 40] },
  { kind: 'line', from: [60, 40], to: [340, 180] },
  { kind: 'arc', c: [200, 110], r: 34, from: -26.6, to: 26.6, fill: true },
  { kind: 'arc', c: [200, 110], r: 34, from: 153.4, to: 206.6, fill: true },
  { kind: 'arc', c: [200, 110], r: 22, from: 26.6, to: 153.4, ink: 'ink' },
  { kind: 'label', at: [262, 110], text: 'x°' },
  { kind: 'label', at: [138, 110], text: 'x°' },
  { kind: 'label', at: [200, 70], text: 'y°' },
  { kind: 'label', at: [200, 152], text: 'y°' },
];

/** Parallel lines y = 60 and y = 150 cut by a transversal; it meets them at x ≈ 252.6 and x ≈ 167.4. */
const transversal: FigureShape[] = [
  { kind: 'line', from: [30, 60], to: [390, 60], arrow: true },
  { kind: 'line', from: [30, 150], to: [390, 150], arrow: true },
  { kind: 'line', from: [110, 210], to: [310, 0] },
  { kind: 'label', at: [278, 46], text: 'a' },
  { kind: 'label', at: [228, 76], text: 'a' },
  { kind: 'label', at: [232, 46], text: 'b' },
  { kind: 'label', at: [276, 76], text: 'b' },
  { kind: 'label', at: [193, 136], text: 'a' },
  { kind: 'label', at: [143, 166], text: 'a' },
  { kind: 'label', at: [147, 136], text: 'b' },
  { kind: 'label', at: [191, 166], text: 'b' },
  { kind: 'label', at: [372, 44], text: 'ℓ', size: 'sm' },
  { kind: 'label', at: [372, 134], text: 'm', size: 'sm' },
];

/** Triangle with an exterior angle at B. */
const exterior: FigureShape[] = [
  { kind: 'polygon', points: [[60, 180], [300, 180], [190, 40]] },
  { kind: 'line', from: [300, 180], to: [390, 180], dashed: true },
  { kind: 'arc', c: [300, 180], r: 26, from: 0, to: 128.2, fill: true },
  { kind: 'label', at: [92, 168], text: '55°', size: 'sm' },
  { kind: 'label', at: [190, 70], text: '70°', size: 'sm' },
  { kind: 'label', at: [318, 150], text: 'x°' },
  { kind: 'label', at: [52, 196], text: 'A', italic: false, size: 'sm' },
  { kind: 'label', at: [300, 198], text: 'B', italic: false, size: 'sm' },
  { kind: 'label', at: [190, 26], text: 'C', italic: false, size: 'sm' },
];

export const lesson: Lesson = {
  slug: 'lines-and-angles',
  title: 'Lines, angles and parallel lines',
  summary: 'Vertical angles, angles on a line, parallel lines cut by a transversal, triangle angle sums and polygon angles.',
  minutes: 15,
  goals: [
    'Use vertical angles and angles on a straight line',
    'Find every angle when parallel lines are cut by a transversal',
    'Use the triangle angle sum, the exterior angle rule and polygon angle sums',
  ],
  sections: [
    {
      heading: 'Angles at a point and on a line',
      blocks: [
        {
          type: 'list',
          items: [
            'Angles on a straight line add up to $180°$.',
            'Angles all the way around a point add up to $360°$.',
            '**Vertical angles**, the opposite angles where two lines cross, are equal.',
          ],
        },
        { type: 'figure', width: 400, height: 220, shapes: crossing, caption: 'Opposite angles match ($x$ with $x$, $y$ with $y$), and neighbours add to $180°$: $x + y = 180$.' },
      ],
    },
    {
      heading: 'Parallel lines and a transversal',
      blocks: [
        { type: 'text', text: 'When a line (the **transversal**) crosses two parallel lines, it makes the same pattern of angles at both crossings.' },
        { type: 'figure', width: 420, height: 210, shapes: transversal, caption: 'With $\\ell \\parallel m$ there are only two angle sizes: every acute angle is $a$, every obtuse angle is $b$, and $a + b = 180°$.' },
        {
          type: 'table',
          head: ['Pair', 'Relationship'],
          rows: [
            ['Corresponding angles (same position at each crossing)', 'Equal'],
            ['Alternate interior angles (between the lines, opposite sides of the transversal)', 'Equal'],
            ['Same-side interior angles (between the lines, same side)', 'Add up to $180°$'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Quick test', text: 'In a parallel-lines diagram, two angles are either **equal** (both acute or both obtuse) or **supplementary** (one of each). You rarely need the names.' },
      ],
    },
    {
      heading: 'Triangles and polygons',
      blocks: [
        { type: 'rule', title: 'Triangle angle sum', text: 'The three angles of any triangle add up to $180°$.' },
        { type: 'rule', title: 'Exterior angle', text: 'An exterior angle of a triangle equals the sum of the two interior angles that are not next to it.' },
        { type: 'figure', width: 400, height: 210, shapes: exterior, caption: 'The exterior angle at $B$ is $x = 55 + 70 = 125$.' },
        { type: 'text', text: 'A polygon with $n$ sides has interior angles adding up to $(n - 2) \\times 180°$. In a **regular** polygon all angles are equal, so each one is that total divided by $n$. The exterior angles of any polygon add up to $360°$.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Two lines intersect. One angle measures $(3x + 10)°$ and the angle vertical to it measures $(5x - 30)°$. What is the measure of the angle?',
      steps: ['Vertical angles are equal: $3x + 10 = 5x - 30$.', '$40 = 2x$, so $x = 20$.', 'Angle: $3(20) + 10 = 70$.'],
      answer: '$70°$',
    },
    {
      prompt: 'Lines $\\ell$ and $m$ are parallel. Two same-side interior angles measure $(2x + 15)°$ and $(4x - 9)°$. Find both angles.',
      steps: ['Same-side interior angles add to $180$: $6x + 6 = 180$.', '$x = 29$.', 'Angles: $2(29) + 15 = 73$ and $4(29) - 9 = 107$; check $73 + 107 = 180$.'],
      answer: '$73°$ and $107°$',
    },
    {
      prompt: 'In triangle $ABC$, angle $A = 55°$ and angle $C = 70°$. Side $AB$ is extended past $B$. What is the exterior angle at $B$?',
      steps: ['Exterior angle $=$ sum of the two remote interior angles.', '$55 + 70 = 125$. (Check: interior $B = 180 - 125 = 55$, and $55 + 55 + 70 = 180$.)'],
      answer: '$125°$',
    },
    {
      prompt: 'What is the measure of each interior angle of a regular hexagon?',
      steps: ['Sum: $(6 - 2) \\times 180 = 720$.', 'Each: $720 \\div 6 = 120$.'],
      answer: '$120°$',
    },
  ],
  traps: [
    'Angles that only look equal in a diagram are not necessarily equal; use only given information and the rules.',
    'The transversal rules work only when the lines are stated (or marked) parallel.',
    'Polygon angle sum uses $n - 2$, not $n$.',
  ],
  quickCheck: [
    {
      question: 'Two angles on a straight line measure $(x + 40)°$ and $(2x + 20)°$. What is $x$?',
      answer: '$40$',
      why: '$3x + 60 = 180$, so $x = 40$.',
    },
    {
      question: 'The angles of a triangle are in the ratio $2 : 3 : 4$. What is the largest angle?',
      choices: ['$40°$', '$60°$', '$80°$', '$100°$'],
      answer: '$80°$',
      why: '$2x + 3x + 4x = 180$ gives $x = 20$, and $4x = 80$.',
    },
    {
      question: 'What is each interior angle of a regular pentagon, in degrees?',
      answer: '$108$',
      why: '$(5 - 2) \\times 180 = 540$, and $540 \\div 5 = 108$.',
    },
  ],
};
