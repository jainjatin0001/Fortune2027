import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'linear-equations-in-two-variables',
  title: 'Lines: slope, intercepts and the three forms',
  summary: 'Find slope from two points, switch between line forms, and use parallel and perpendicular slopes.',
  minutes: 14,
  goals: [
    'Calculate slope from two points, a graph or an equation',
    'Write a line in slope-intercept, point-slope or standard form',
    'Use parallel and perpendicular slopes to build a new line',
  ],
  sections: [
    {
      heading: 'Slope',
      blocks: [
        { type: 'text', text: 'Slope measures how much $y$ changes for each step of $1$ in $x$. Positive slopes rise to the right, negative slopes fall, a horizontal line has slope $0$ and a vertical line has no defined slope.' },
        { type: 'math', tex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}' },
        {
          type: 'graph',
          x: [-1, 9],
          y: [-5, 10],
          labelEvery: 2,
          plots: [
            { kind: 'fn', fn: (x) => -2 * x + 9, label: 'y = −2x + 9', labelAt: 0.4 },
            { kind: 'segment', from: [2, 5], to: [6, 5], dashed: true, label: 'run = 4' },
            { kind: 'segment', from: [6, 5], to: [6, -3], dashed: true, label: 'rise = −8' },
            { kind: 'point', x: 2, y: 5, label: '(2, 5)', labelPos: 'sw' },
            { kind: 'point', x: 6, y: -3, label: '(6, −3)', labelPos: 'sw' },
            { kind: 'point', x: 0, y: 9, ink: 'accent', label: 'y-intercept (0, 9)' },
          ],
          caption: 'Slope $= \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{-8}{4} = -2$. Walking from $(2, 5)$ to $(6, -3)$ you go $4$ right and $8$ down.',
        },
      ],
    },
    {
      heading: 'Three ways to write the same line',
      blocks: [
        {
          type: 'table',
          head: ['Form', 'Looks like', 'Best for'],
          rows: [
            ['Slope-intercept', '$y = mx + b$', 'Reading the slope $m$ and the $y$-intercept $b$ at a glance'],
            ['Point-slope', '$y - y_1 = m(x - x_1)$', 'Writing a line when you know a point and the slope'],
            ['Standard', '$Ax + By = C$', 'Finding both intercepts fast; the slope is $-\\tfrac{A}{B}$'],
          ],
        },
        { type: 'rule', title: 'Intercepts from standard form', text: 'Set $y = 0$ to get the $x$-intercept $\\tfrac{C}{A}$, and set $x = 0$ to get the $y$-intercept $\\tfrac{C}{B}$.' },
      ],
    },
    {
      heading: 'Parallel and perpendicular lines',
      blocks: [
        {
          type: 'list',
          items: ['**Parallel** lines have the **same** slope (and different intercepts).', '**Perpendicular** lines have slopes that are **negative reciprocals**: if one is $\\tfrac{2}{3}$, the other is $-\\tfrac{3}{2}$. Their product is $-1$.'],
        },
        {
          type: 'graph',
          x: [-2, 10],
          y: [-3, 8],
          labelEvery: 2,
          plots: [
            { kind: 'fn', fn: (x) => (2 / 3) * x - 1, ink: 'ink', label: 'slope 2/3', labelAt: 7.5 },
            { kind: 'fn', fn: (x) => -1.5 * x + 7, label: 'slope −3/2', labelAt: 5.4 },
            { kind: 'point', x: 4, y: 1, label: '(4, 1)', labelPos: 'se' },
          ],
          caption: 'The two lines from Example 3 meet at a right angle because $\\tfrac{2}{3} \\times \\left(-\\tfrac{3}{2}\\right) = -1$.',
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A line passes through $(2, 5)$ and $(6, -3)$. What is its equation in slope-intercept form?',
      steps: ['Slope: $m = \\dfrac{-3 - 5}{6 - 2} = \\dfrac{-8}{4} = -2$.', 'Point-slope with $(2, 5)$: $y - 5 = -2(x - 2)$.', 'Simplify: $y = -2x + 9$. Check with $(6, -3)$: $-12 + 9 = -3$.'],
      answer: '$y = -2x + 9$',
    },
    {
      prompt: 'For the line $3x + 4y = 24$, find both intercepts and the slope.',
      steps: ['$y = 0$: $3x = 24$, so the $x$-intercept is $(8, 0)$.', '$x = 0$: $4y = 24$, so the $y$-intercept is $(0, 6)$.', 'Slope: $-\\tfrac{A}{B} = -\\tfrac{3}{4}$.'],
      answer: '$(8, 0)$, $(0, 6)$, slope $-\\tfrac{3}{4}$',
    },
    {
      prompt: 'Line $\\ell$ is perpendicular to $y = \\tfrac{2}{3}x - 1$ and passes through $(4, 1)$. What is the equation of $\\ell$?',
      steps: ['The negative reciprocal of $\\tfrac{2}{3}$ is $-\\tfrac{3}{2}$.', '$y - 1 = -\\tfrac{3}{2}(x - 4)$, so $y = -\\tfrac{3}{2}x + 6 + 1$.', 'Check at $x = 4$: $-6 + 7 = 1$.'],
      answer: '$y = -\\tfrac{3}{2}x + 7$',
    },
  ],
  traps: [
    'Keep the same order in the slope formula: if $y_2$ comes from the second point, so must $x_2$.',
    'The slope of $Ax + By = C$ is $-\\tfrac{A}{B}$, not $\\tfrac{A}{B}$. Rearranging to $y = \\dots$ avoids the mix-up.',
    'Perpendicular means flip **and** change the sign. Flipping alone gives the wrong line.',
  ],
  quickCheck: [
    {
      question: 'What is the slope of the line $5x - 2y = 10$?',
      answer: '$\\tfrac{5}{2}$',
      why: 'Rearrange: $-2y = -5x + 10$, so $y = \\tfrac{5}{2}x - 5$.',
    },
    {
      question: 'A line passes through $(0, -4)$ and $(3, 2)$. Which equation describes it?',
      choices: ['$y = 2x - 4$', '$y = -2x - 4$', '$y = \\tfrac{1}{2}x - 4$', '$y = 2x + 4$'],
      answer: '$y = 2x - 4$',
      why: 'The slope is $\\tfrac{2 - (-4)}{3 - 0} = 2$ and the $y$-intercept is $-4$.',
    },
  ],
};
