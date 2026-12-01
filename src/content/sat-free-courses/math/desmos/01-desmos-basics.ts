import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'desmos-basics',
  title: 'Desmos basics for test day',
  summary: 'Type expressions correctly, read points of interest, set a useful window, and use the calculator for numbers as well as graphs.',
  minutes: 14,
  goals: [
    'Enter fractions, powers, roots and functions so Desmos reads them the way you mean',
    'Click a graph to read intercepts, turning points and intersections',
    'Use Desmos as a plain calculator, and define a function once to evaluate it many times',
  ],
  sections: [
    {
      heading: 'Where Desmos fits on the digital SAT',
      blocks: [
        { type: 'text', text: 'Every Math question in the digital SAT testing app has a built-in graphing calculator (Desmos) available. You may also bring an approved handheld calculator, but the built-in one can **graph**, which turns many algebra questions into a "look and click" task. The free version at desmos.com works the same way, so practise there before test day.' },
        { type: 'rule', title: 'A tool, not a habit', text: 'Use it when graphing or calculating is faster or safer than algebra. For one-step questions, solving by hand is quicker. The last lesson in this course is about telling the two apart.' },
      ],
    },
    {
      heading: 'Typing it right',
      blocks: [
        { type: 'text', text: 'Most Desmos mistakes on the test are typing mistakes. Desmos formats as you type, so watch the expression line and check that it looks like the question.' },
        {
          type: 'table',
          head: ['You want', 'Type', 'Watch out for'],
          rows: [
            ['A fraction $\\frac{3x+1}{2}$', '(3x+1)/2', 'Typing / starts a fraction bar; check the numerator is all above it'],
            ['A power $x^{2n}$', 'x^(2n) or x^2n', 'After ^ the cursor stays up; press the right arrow to come back down'],
            ['A root $\\sqrt{x+5}$', 'sqrt(x+5)', 'Typing "sqrt" turns into the root sign'],
            ['$\\pi$', 'pi', 'Typing "pi" gives the constant'],
            ['Absolute value $|x-3|$', '|x-3| or abs(x-3)', 'Close the second bar'],
            ['A function $f(x) = 2x^2 - 3$', 'f(x)=2x^2-3', 'You can then type f(4) on a new line to get a value'],
          ],
        },
        { type: 'callout', tone: 'note', title: 'Letters Desmos already knows', text: 'Desmos treats $x$ and $y$ as the axes and $e$ as the number $2.718\\ldots$. If a question uses $e$ as a constant, rename it (say, $k$) before typing.' },
      ],
    },
    {
      heading: 'Reading the graph',
      blocks: [
        {
          type: 'graph',
          x: [-4, 4],
          y: [-5, 5],
          plots: [
            { kind: 'fn', fn: (x) => x ** 3 - 4 * x, label: 'y = x³ − 4x', labelAt: 2.35 },
            { kind: 'point', x: -2, y: 0, ink: 'ink', label: '(−2, 0)', labelPos: 'nw' },
            { kind: 'point', x: 0, y: 0, ink: 'ink', label: '(0, 0)', labelPos: 'ne' },
            { kind: 'point', x: 2, y: 0, ink: 'ink', label: '(2, 0)', labelPos: 'se' },
            { kind: 'point', x: -1.155, y: 3.079, ink: 'accent', label: '(−1.155, 3.079)', labelPos: 'nw' },
            { kind: 'point', x: 1.155, y: -3.079, ink: 'accent', label: '(1.155, −3.079)', labelPos: 'se' },
          ],
          caption: 'What you see after clicking the curve $y = x^3 - 4x$: grey dots appear at the intercepts and at the turning points, and clicking a dot shows its coordinates.',
        },
        {
          type: 'list',
          items: [
            '**Points of interest:** click a curve and Desmos marks its $x$- and $y$-intercepts, its highest and lowest turning points, and where it crosses other curves. Click a dot to see the coordinates.',
            '**Zoom:** scroll or pinch, or use the + and − buttons. If the graph disappears, use the home button to return to the default view.',
            '**Set the window:** the wrench (graph settings) lets you type exact $x$ and $y$ ranges, which helps for large values like $y = 5000$.',
            '**Degrees or radians:** also in the wrench menu. Check it before any trigonometry question.',
          ],
        },
      ],
    },
    {
      heading: 'Desmos as a plain calculator',
      blocks: [
        { type: 'text', text: 'Any line without $x$ or $y$ is simply evaluated. Type $\\frac{3.6 \\times 10^4}{1.2 \\times 10^{-2}}$ and the answer appears under the line. This is handy for scientific notation, long decimals and percentages.' },
        { type: 'callout', tone: 'desmos', title: 'Define once, use many times', text: 'Type $f(x) = 2x^2 - 3x$ on one line. Then $f(-4)$, $f(10)$ or $f(2) - f(1)$ on the following lines give their values immediately, with no chance of a sign slip.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'The function $f$ is defined by $f(x) = 2x^2 - 3x$. What is the value of $f(-4)$?',
      steps: [
        'In Desmos type $f(x) = 2x^2 - 3x$, then $f(-4)$ on the next line.',
        'Desmos shows $44$.',
        'By hand: $2(16) - 3(-4) = 32 + 12 = 44$. The calculator removes the risk of losing the negative sign.',
      ],
      answer: '$44$',
    },
    {
      prompt: 'What are the $x$-intercepts of the graph of $y = x^3 - 4x$?',
      choices: ['$0$ only', '$-2$ and $2$ only', '$-2$, $0$ and $2$', '$-4$, $0$ and $4$'],
      steps: [
        'Graph $y = x^3 - 4x$ and click the curve.',
        'Grey dots appear on the $x$-axis at $(-2, 0)$, $(0, 0)$ and $(2, 0)$.',
        'Check by factoring: $x(x - 2)(x + 2) = 0$.',
      ],
      answer: '$-2$, $0$ and $2$',
    },
    {
      prompt: 'What is the value of $\\dfrac{3.6 \\times 10^{4}}{1.2 \\times 10^{-2}}$?',
      choices: ['$3 \\times 10^{2}$', '$3 \\times 10^{6}$', '$4.32 \\times 10^{2}$', '$3 \\times 10^{-6}$'],
      steps: ['Type it as (3.6*10^4)/(1.2*10^(-2)).', 'Desmos shows $3{,}000{,}000$, which is $3 \\times 10^6$.'],
      answer: '$3 \\times 10^{6}$',
    },
  ],
  traps: [
    'Typing a fraction without brackets, so only part of the numerator goes over the bar.',
    'Staying in the exponent after typing ^, so the rest of the expression becomes part of the power.',
    'Using $e$ as an unknown constant; Desmos reads it as $2.718\\ldots$.',
    'Leaving the calculator in radians for a question in degrees.',
  ],
  quickCheck: [
    {
      question: 'If $g(x) = \\dfrac{x^2 + 6}{x - 1}$, what is $g(4)$?',
      answer: '$\\frac{22}{3}$, about $7.333$',
      why: 'Define $g(x)$ in Desmos and type $g(4)$: $\\frac{16 + 6}{3} = \\frac{22}{3}$.',
    },
    {
      question: 'How many times does the graph of $y = x^4 - 5x^2 + 4$ cross the $x$-axis?',
      choices: ['$0$', '$2$', '$3$', '$4$'],
      answer: '$4$',
      why: 'Graph it and count the grey $x$-intercept dots: $x = -2, -1, 1, 2$. (It factors as $(x^2 - 1)(x^2 - 4)$.)',
    },
  ],
};
