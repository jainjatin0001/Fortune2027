import type { FigureShape, Lesson } from '../../types';

/** Angle θ at A(60,190); right angle at C(320,190); B(320,40). */
const sohcahtoa: FigureShape[] = [
  { kind: 'polygon', points: [[60, 190], [320, 190], [320, 40]], fill: true },
  { kind: 'rightAngle', at: [320, 190], a: [60, 190], b: [320, 40] },
  { kind: 'arc', c: [60, 190], r: 40, from: 0, to: 30, ink: 'ink' },
  { kind: 'label', at: [112, 178], text: 'θ' },
  { kind: 'label', at: [190, 208], text: 'adjacent', size: 'sm' },
  { kind: 'label', at: [362, 115], text: 'opposite', size: 'sm' },
  { kind: 'label', at: [168, 100], text: 'hypotenuse', size: 'sm' },
  { kind: 'label', at: [48, 202], text: 'A', italic: false, size: 'sm' },
  { kind: 'label', at: [332, 202], text: 'C', italic: false, size: 'sm' },
  { kind: 'label', at: [332, 30], text: 'B', italic: false, size: 'sm' },
];

export const lesson: Lesson = {
  slug: 'trigonometric-ratios',
  title: 'Sine, cosine and tangent',
  summary: 'SOH-CAH-TOA, the complementary-angle rule $\\sin x = \\cos(90° - x)$, and the exact values you should know.',
  minutes: 14,
  goals: [
    'Write sine, cosine and tangent of an angle from a right triangle',
    'Use $\\sin x° = \\cos(90 - x)°$',
    'Find missing sides using trig and the special-angle values',
  ],
  sections: [
    {
      heading: 'SOH-CAH-TOA',
      blocks: [
        { type: 'text', text: 'In a right triangle, label the sides relative to the angle $\\theta$ you care about: the **hypotenuse** is opposite the right angle, the **opposite** side faces $\\theta$, and the **adjacent** side touches $\\theta$ (and is not the hypotenuse).' },
        { type: 'figure', width: 400, height: 220, shapes: sohcahtoa, caption: 'Sides named from the point of view of angle $\\theta$ at $A$. From angle $B$, "opposite" and "adjacent" swap.' },
        {
          type: 'table',
          head: ['Ratio', 'Definition', 'Memory'],
          rows: [
            ['$\\sin\\theta$', '$\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$', 'SOH'],
            ['$\\cos\\theta$', '$\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$', 'CAH'],
            ['$\\tan\\theta$', '$\\dfrac{\\text{opposite}}{\\text{adjacent}}$', 'TOA'],
          ],
        },
        { type: 'text', text: 'These ratios depend only on the angle, not on the size of the triangle: similar triangles have equal ratios.' },
      ],
    },
    {
      heading: 'Complementary angles',
      blocks: [
        { type: 'rule', title: 'Sine of one is cosine of the other', text: 'The two acute angles of a right triangle add to $90°$, and the side opposite one is adjacent to the other. So $\\sin x° = \\cos(90 - x)°$, e.g. $\\sin 25° = \\cos 65°$.' },
      ],
    },
    {
      heading: 'Values worth knowing',
      blocks: [
        {
          type: 'table',
          head: ['Angle', '$\\sin$', '$\\cos$', '$\\tan$'],
          rows: [
            ['$30°$', '$\\tfrac{1}{2}$', '$\\tfrac{\\sqrt{3}}{2}$', '$\\tfrac{\\sqrt{3}}{3}$'],
            ['$45°$', '$\\tfrac{\\sqrt{2}}{2}$', '$\\tfrac{\\sqrt{2}}{2}$', '$1$'],
            ['$60°$', '$\\tfrac{\\sqrt{3}}{2}$', '$\\tfrac{1}{2}$', '$\\sqrt{3}$'],
          ],
        },
        { type: 'callout', tone: 'desmos', title: 'Calculator check', text: 'Desmos works in radians by default. Switch to degrees in the settings (wrench icon) before typing something like $\\sin(30)$.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A right triangle has legs $8$ (opposite angle $\\theta$) and $15$ (adjacent to $\\theta$), and hypotenuse $17$. Find $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.',
      steps: ['$\\sin\\theta = \\tfrac{8}{17}$ (opposite over hypotenuse).', '$\\cos\\theta = \\tfrac{15}{17}$ (adjacent over hypotenuse).', '$\\tan\\theta = \\tfrac{8}{15}$ (opposite over adjacent).'],
      answer: '$\\tfrac{8}{17}$, $\\tfrac{15}{17}$, $\\tfrac{8}{15}$',
    },
    {
      prompt: 'If $\\sin x° = 0.6$, what is $\\cos(90 - x)°$?',
      steps: ['$\\cos(90 - x)° = \\sin x°$.'],
      answer: '$0.6$',
    },
    {
      prompt: 'A right triangle has a $30°$ angle and a hypotenuse of $20$. How long is the side opposite the $30°$ angle?',
      steps: ['$\\sin 30° = \\dfrac{\\text{opposite}}{20}$.', 'Opposite $= 20 \\times \\tfrac{1}{2} = 10$.'],
      answer: '$10$',
    },
    {
      prompt: 'In right triangle $ABC$, angle $C$ is the right angle and $\\cos B = \\tfrac{5}{13}$. What is $\\tan B$?',
      steps: ['Adjacent to $B$ is $5$ and the hypotenuse is $13$, so the opposite side is $\\sqrt{169 - 25} = 12$.', '$\\tan B = \\tfrac{12}{5}$.'],
      answer: '$\\tfrac{12}{5}$',
    },
  ],
  traps: [
    'Naming sides from the wrong angle: opposite and adjacent depend on which angle you are using.',
    'Using the hypotenuse in tan: $\\tan$ is opposite over **adjacent**.',
    'A calculator set to radians gives a "wrong" decimal for degrees.',
  ],
  quickCheck: [
    {
      question: '$\\sin 40° = \\cos k°$, where $0 < k < 90$. What is $k$?',
      answer: '$50$',
      why: 'Complementary angles: $90 - 40 = 50$.',
    },
    {
      question: 'In right triangle $ABC$ with the right angle at $C$, $AC = 9$, $BC = 12$ and $AB = 15$. What is $\\sin A$?',
      choices: ['$\\tfrac{3}{5}$', '$\\tfrac{4}{5}$', '$\\tfrac{3}{4}$', '$\\tfrac{4}{3}$'],
      answer: '$\\tfrac{4}{5}$',
      why: 'The side opposite $A$ is $BC = 12$; $\\tfrac{12}{15} = \\tfrac{4}{5}$.',
    },
    {
      question: 'What is $\\tan 45°$?',
      answer: '$1$',
      why: 'In a $45°$-$45°$-$90°$ triangle the opposite and adjacent sides are equal.',
    },
  ],
};
