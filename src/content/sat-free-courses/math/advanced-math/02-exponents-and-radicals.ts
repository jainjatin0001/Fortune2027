import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'exponents-and-radicals',
  title: 'Exponent rules and radicals',
  summary: 'Every exponent rule in one table, fractional exponents as roots, simplifying radicals, and solving equations with a common base.',
  minutes: 15,
  goals: [
    'Apply the exponent rules, including zero and negative exponents',
    'Switch between fractional exponents and roots',
    'Simplify radicals and solve equations like $4^x = 8^{x-1}$',
  ],
  sections: [
    {
      heading: 'The exponent rules',
      blocks: [
        {
          type: 'table',
          head: ['Rule', 'Example'],
          rows: [
            ['$a^m \\cdot a^n = a^{m+n}$', '$x^3 \\cdot x^4 = x^7$'],
            ['$\\dfrac{a^m}{a^n} = a^{m-n}$', '$\\dfrac{x^9}{x^2} = x^7$'],
            ['$(a^m)^n = a^{mn}$', '$(x^3)^4 = x^{12}$'],
            ['$(ab)^n = a^n b^n$', '$(2x)^3 = 8x^3$'],
            ['$a^0 = 1$ (for $a \\neq 0$)', '$7^0 = 1$'],
            ['$a^{-n} = \\dfrac{1}{a^n}$', '$x^{-2} = \\dfrac{1}{x^2}$'],
          ],
        },
        { type: 'rule', title: 'Only for multiplying', text: 'The rules work on **products** and **quotients** of powers. $x^2 + x^3$ cannot be combined into one power.' },
      ],
    },
    {
      heading: 'Fractional exponents are roots',
      blocks: [
        { type: 'math', tex: 'a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m' },
        { type: 'text', text: 'The bottom of the fraction is the root, the top is the power. So $x^{1/2} = \\sqrt{x}$, $8^{2/3} = (\\sqrt[3]{8})^2 = 4$ and $x^{3/4} = \\sqrt[4]{x^3}$. Writing roots as fractional exponents lets you use the table above on them.' },
      ],
    },
    {
      heading: 'Simplifying radicals',
      blocks: [
        { type: 'text', text: 'Pull out the largest perfect square factor: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$. Radicals with the same root and the same inside combine like terms: $3\\sqrt{5} + 4\\sqrt{5} = 7\\sqrt{5}$.' },
        { type: 'rule', title: 'Roots do not split over addition', text: '$\\sqrt{a \\cdot b} = \\sqrt{a}\\sqrt{b}$, but $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$. Check: $\\sqrt{9 + 16} = 5$, not $7$.' },
      ],
    },
    {
      heading: 'Equations with the variable in the exponent',
      blocks: [
        { type: 'text', text: 'Rewrite both sides as powers of the **same base**, then set the exponents equal. Common bases on the SAT: $2$ ($4, 8, 16, 32$), $3$ ($9, 27, 81$) and $5$ ($25, 125$).' },
        { type: 'math', tex: '9^x = 27 \\;\\Rightarrow\\; 3^{2x} = 3^3 \\;\\Rightarrow\\; 2x = 3 \\;\\Rightarrow\\; x = \\tfrac{3}{2}' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Simplify $\\dfrac{(2x^3y^{-2})^3}{4x^5y}$ for $x, y \\neq 0$. Write the answer with positive exponents.',
      steps: ['Numerator: $2^3 x^9 y^{-6} = 8x^9y^{-6}$.', 'Divide: $\\dfrac{8}{4}x^{9-5}y^{-6-1} = 2x^4y^{-7}$.', 'Positive exponents: $\\dfrac{2x^4}{y^7}$.'],
      answer: '$\\dfrac{2x^4}{y^7}$',
    },
    {
      prompt: 'Write $\\sqrt[3]{x^2} \\cdot \\sqrt{x}$ as a single power of $x$, for $x > 0$.',
      steps: ['As exponents: $x^{2/3} \\cdot x^{1/2}$.', 'Add the exponents: $\\tfrac{2}{3} + \\tfrac{1}{2} = \\tfrac{4}{6} + \\tfrac{3}{6} = \\tfrac{7}{6}$.'],
      answer: '$x^{7/6}$',
    },
    {
      prompt: 'Solve $4^x = 8^{x - 1}$.',
      steps: ['Base $2$: $(2^2)^x = (2^3)^{x-1}$, so $2^{2x} = 2^{3x - 3}$.', 'Exponents equal: $2x = 3x - 3$, so $x = 3$.', 'Check: $4^3 = 64$ and $8^2 = 64$.'],
      answer: '$x = 3$',
    },
    {
      prompt: 'Simplify $\\sqrt{50} + \\sqrt{18}$.',
      steps: ['$\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$ and $\\sqrt{18} = \\sqrt{9 \\cdot 2} = 3\\sqrt{2}$.', 'Like terms: $5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$.'],
      answer: '$8\\sqrt{2}$',
    },
  ],
  traps: [
    '$x^2 \\cdot x^3 = x^5$, not $x^6$: multiplying powers adds the exponents.',
    'A negative exponent makes a reciprocal, not a negative number: $2^{-3} = \\tfrac{1}{8}$.',
    '$-3^2 = -9$ but $(-3)^2 = 9$. The exponent applies only to what it touches.',
    'In $a^{m/n}$ the denominator is the root. $x^{2/3}$ is a cube root, not a square root.',
  ],
  quickCheck: [
    {
      question: 'For $x > 0$, which expression is equivalent to $x^{3/4}$?',
      choices: ['$\\sqrt[3]{x^4}$', '$\\sqrt[4]{x^3}$', '$\\dfrac{x^3}{4}$', '$\\dfrac{3}{4}x$'],
      answer: '$\\sqrt[4]{x^3}$',
      why: 'The denominator $4$ is the root and the numerator $3$ is the power.',
    },
    {
      question: 'If $3^{2x} = 81$, what is the value of $x$?',
      answer: '$2$',
      why: '$81 = 3^4$, so $2x = 4$.',
    },
    {
      question: 'For $x \\neq 0$, which is equivalent to $\\dfrac{(x^5)^2}{x^4}$?',
      choices: ['$x^3$', '$x^6$', '$x^{10}$', '$x^{21}$'],
      answer: '$x^6$',
      why: '$(x^5)^2 = x^{10}$, and $x^{10} \\div x^4 = x^6$.',
    },
  ],
};
