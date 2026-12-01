import type { Lesson } from '../../types';

const top = (x: number) => -1 + Math.sqrt(Math.max(0, 9 - (x - 2) ** 2));
const bottom = (x: number) => -1 - Math.sqrt(Math.max(0, 9 - (x - 2) ** 2));

export const lesson: Lesson = {
  slug: 'circle-equations',
  title: 'Equations of circles',
  summary: 'Read the centre and radius from $(x - h)^2 + (y - k)^2 = r^2$, complete the square to get there, and test points.',
  minutes: 14,
  goals: [
    'Read the centre and radius from standard form, and write the equation from them',
    'Complete the square to turn an expanded equation into standard form',
    'Decide whether a point lies inside, on or outside a circle',
  ],
  sections: [
    {
      heading: 'Standard form',
      blocks: [
        { type: 'math', tex: '(x - h)^2 + (y - k)^2 = r^2' },
        { type: 'text', text: 'The centre is $(h, k)$ and the radius is $r$. It is the distance formula in disguise: every point $(x, y)$ on the circle is exactly $r$ from the centre.' },
        {
          type: 'graph',
          x: [-3, 7],
          y: [-5.6, 3.6],
          plots: [
            { kind: 'fn', fn: top, domain: [-1, 5] },
            { kind: 'fn', fn: bottom, domain: [-1, 5] },
            { kind: 'segment', from: [2, -1], to: [5, -1], ink: 'ink', dashed: true, label: 'r = 3' },
            { kind: 'point', x: 2, y: -1, ink: 'accent', label: 'centre (2, −1)', labelPos: 'sw' },
            { kind: 'point', x: 5, y: 2, ink: 'bad', open: true, label: '(5, 2) outside', labelPos: 'ne' },
          ],
          caption: '$(x - 2)^2 + (y + 1)^2 = 9$: centre $(2, -1)$, radius $3$. Note the signs: $y + 1$ means $k = -1$.',
        },
        { type: 'rule', title: 'Signs flip, and r is squared', text: 'In $(x + 3)^2 + (y - 4)^2 = 25$ the centre is $(-3, 4)$ and the radius is $\\sqrt{25} = 5$, not $25$.' },
      ],
    },
    {
      heading: 'From expanded form: complete the square',
      blocks: [
        { type: 'text', text: 'If the equation looks like $x^2 + y^2 + ax + by = c$, group the $x$ terms and the $y$ terms, complete the square for each, and add the same amounts to the right side.' },
        { type: 'math', tex: 'x^2 - 6x + y^2 + 8y = 11 \\;\\Rightarrow\\; (x - 3)^2 - 9 + (y + 4)^2 - 16 = 11 \\;\\Rightarrow\\; (x - 3)^2 + (y + 4)^2 = 36' },
      ],
    },
    {
      heading: 'Inside, on or outside?',
      blocks: [
        { type: 'text', text: 'Substitute the point into the left side and compare with $r^2$: less means **inside**, equal means **on** the circle, greater means **outside**.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Find the centre and radius of $(x + 3)^2 + (y - 4)^2 = 25$.',
      steps: ['$x + 3 = x - (-3)$, so $h = -3$; $k = 4$.', '$r = \\sqrt{25} = 5$.'],
      answer: 'Centre $(-3, 4)$, radius $5$',
    },
    {
      prompt: 'Write the equation of the circle with centre $(2, -1)$ and radius $3$.',
      steps: ['$(x - 2)^2 + (y - (-1))^2 = 3^2$.'],
      answer: '$(x - 2)^2 + (y + 1)^2 = 9$',
    },
    {
      prompt: 'Find the centre and radius of $x^2 + y^2 - 6x + 8y = 11$.',
      steps: ['$x^2 - 6x$: half of $-6$ is $-3$; add $9$. $y^2 + 8y$: half of $8$ is $4$; add $16$.', '$(x - 3)^2 + (y + 4)^2 = 11 + 9 + 16 = 36$.'],
      answer: 'Centre $(3, -4)$, radius $6$',
    },
    {
      prompt: 'Is the point $(5, 2)$ inside, on or outside the circle $(x - 2)^2 + (y + 1)^2 = 9$?',
      steps: ['$(5 - 2)^2 + (2 + 1)^2 = 9 + 9 = 18$.', '$18 > 9$.'],
      answer: 'Outside',
    },
  ],
  traps: [
    'Reading the centre with the wrong signs.',
    'Giving $r^2$ as the radius.',
    'When completing the square, forgetting to add the same numbers to the right-hand side.',
  ],
  quickCheck: [
    {
      question: 'What is the radius of the circle $x^2 + y^2 = 50$?',
      choices: ['$25$', '$50$', '$5\\sqrt{2}$', '$10\\sqrt{5}$'],
      answer: '$5\\sqrt{2}$',
      why: '$r = \\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$.',
    },
    {
      question: 'A circle centred at the origin passes through $(6, 8)$. What is its equation?',
      answer: '$x^2 + y^2 = 100$',
      why: '$r^2 = 6^2 + 8^2 = 100$.',
    },
    {
      question: 'What is the radius of the circle $x^2 + 4x + y^2 - 2y = 4$?',
      answer: '$3$',
      why: '$(x + 2)^2 + (y - 1)^2 = 4 + 4 + 1 = 9$, so $r = 3$.',
    },
  ],
};
