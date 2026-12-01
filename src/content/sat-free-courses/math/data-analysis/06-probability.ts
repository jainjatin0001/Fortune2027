import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'probability',
  title: 'Probability and two-way tables',
  summary: 'Basic probability, complements, and the conditional probability questions built on two-way tables.',
  minutes: 15,
  goals: [
    'Find probabilities as favourable outcomes over total outcomes',
    'Use the complement rule $P(\\text{not } A) = 1 - P(A)$',
    'Read conditional probabilities from a two-way table by picking the right row or column',
  ],
  sections: [
    {
      heading: 'The basics',
      blocks: [
        { type: 'math', tex: 'P(\\text{event}) = \\frac{\\text{number of favourable outcomes}}{\\text{total number of outcomes}}' },
        {
          type: 'list',
          items: [
            'Probabilities run from $0$ (impossible) to $1$ (certain).',
            '**Complement:** $P(\\text{not } A) = 1 - P(A)$. Often easier for "at least one" questions.',
            'For **independent** events (one does not affect the other), multiply: $P(A \\text{ and } B) = P(A) \\times P(B)$.',
          ],
        },
      ],
    },
    {
      heading: 'Two-way tables',
      blocks: [
        { type: 'text', text: 'A two-way table sorts one group by two categories at once. This one shows $200$ students by grade and whether they are in a club.' },
        {
          type: 'table',
          head: ['', 'In a club', 'Not in a club', 'Total'],
          rows: [
            ['Grade 10', '$30$', '$60$', '$90$'],
            ['Grade 11', '$50$', '$60$', '$110$'],
            ['Total', '$80$', '$120$', '$200$'],
          ],
        },
        { type: 'rule', title: 'Conditional probability: "given" shrinks the total', text: '$P(A \\mid B)$, "the probability of $A$ **given** $B$", uses only the row or column for $B$ as the total. $P(\\text{club} \\mid \\text{grade 11}) = \\tfrac{50}{110}$, but $P(\\text{grade 11} \\mid \\text{club}) = \\tfrac{50}{80}$.' },
        { type: 'callout', tone: 'tip', title: 'Find the denominator first', text: 'Before reading any number, ask: "out of which group?" Words like **given**, **of those who**, **among** and **if** name the group, which is the denominator.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'A student is chosen at random from the table. What is the probability the student is in a club?',
      steps: ['Favourable: $80$ club members. Total: $200$ students.', '$\\tfrac{80}{200} = 0.4$.'],
      answer: '$0.4$',
    },
    {
      prompt: 'A grade 11 student is chosen at random. What is the probability they are in a club?',
      steps: ['"Grade 11" is the group: total $110$.', 'Club members in that row: $50$.', '$\\tfrac{50}{110} = \\tfrac{5}{11}$.'],
      answer: '$\\tfrac{5}{11}$',
    },
    {
      prompt: 'A club member is chosen at random. What is the probability they are in grade 11?',
      steps: ['The group is club members: total $80$.', 'Grade 11 in that column: $50$.', '$\\tfrac{50}{80} = \\tfrac{5}{8}$.'],
      answer: '$\\tfrac{5}{8}$',
    },
    {
      prompt: 'A fair coin is flipped $3$ times. What is the probability of getting at least one head?',
      steps: ['Complement: no heads means $3$ tails, with probability $\\left(\\tfrac{1}{2}\\right)^3 = \\tfrac{1}{8}$.', '$1 - \\tfrac{1}{8} = \\tfrac{7}{8}$.'],
      answer: '$\\tfrac{7}{8}$',
    },
  ],
  traps: [
    'Using the grand total when the question says "given" or "of those".',
    'Mixing up $P(A \\mid B)$ and $P(B \\mid A)$: they have the same numerator but different denominators.',
    'Adding probabilities of events that can happen together without subtracting the overlap.',
  ],
  quickCheck: [
    {
      question: 'Using the table, what is the probability that a student who is not in a club is in grade 10?',
      answer: '$\\tfrac{1}{2}$',
      why: 'Group: not in a club, $120$ students. Grade 10 among them: $60$. $\\tfrac{60}{120}$.',
    },
    {
      question: 'A bag has $4$ red, $6$ blue and $10$ green counters. One is drawn at random. What is the probability it is not green?',
      choices: ['$\\tfrac{1}{4}$', '$\\tfrac{1}{2}$', '$\\tfrac{3}{5}$', '$\\tfrac{3}{10}$'],
      answer: '$\\tfrac{1}{2}$',
      why: '$10$ of the $20$ counters are not green.',
    },
    {
      question: 'Two fair coins are flipped. What is the probability that both land heads?',
      answer: '$\\tfrac{1}{4}$',
      why: 'Independent events: $\\tfrac{1}{2} \\times \\tfrac{1}{2}$.',
    },
  ],
};
