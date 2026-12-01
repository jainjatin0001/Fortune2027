import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'sampling-and-margin-of-error',
  title: 'Samples, inference and margin of error',
  summary: 'When a sample can speak for a population, how to scale up a sample result, and what a margin of error does and does not tell you.',
  minutes: 14,
  goals: [
    'Decide which population a sample can represent',
    'Spot biased sampling methods',
    'Use a margin of error to give a range of plausible values',
  ],
  sections: [
    {
      heading: 'Population and sample',
      blocks: [
        { type: 'text', text: 'The **population** is everyone you want to know about; a **sample** is the part you actually measure. A sample result (a **statistic**) estimates the population value (a **parameter**).' },
        {
          type: 'list',
          items: [
            'Results generalise only to the population the sample was **randomly** drawn from. A random sample of a school\'s seniors says nothing reliable about all teenagers in the country.',
            '**Biased** methods make a sample unrepresentative: asking only people who volunteer to respond (voluntary response), or only people who are easy to reach (convenience).',
          ],
        },
        { type: 'rule', title: 'Scaling up a sample', text: 'If a random sample is representative, the population proportion is estimated by the sample proportion: population estimate $=$ sample fraction $\\times$ population size.' },
      ],
    },
    {
      heading: 'Margin of error',
      blocks: [
        { type: 'text', text: 'A survey estimate is usually reported with a **margin of error** (MOE). The plausible values for the population are the estimate plus or minus the MOE.' },
        {
          type: 'numberLine',
          min: 45,
          max: 60,
          points: [{ x: 49, label: '49%' }, { x: 52, label: '52%' }, { x: 55, label: '55%' }],
          shade: [{ from: 49, to: 55 }],
          caption: 'An estimate of $52\\%$ with a margin of error of $3$ percentage points: plausible values run from $49\\%$ to $55\\%$.',
        },
        {
          type: 'list',
          items: [
            'A **larger** random sample gives a **smaller** margin of error.',
            'The margin of error covers random sampling variation only. It does **not** fix a biased sample.',
            'A value outside the interval is not plausible; inside the interval, you cannot tell which value is the true one.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      prompt: 'In a random sample of $400$ residents of a city, $62\\%$ support a new park, with a margin of error of $4\\%$. Which conclusion is supported?',
      choices: [
        'Exactly $62\\%$ of the city\'s residents support the park',
        'Between $58\\%$ and $66\\%$ of the city\'s residents plausibly support the park',
        'Between $58\\%$ and $66\\%$ of all people in the country support the park',
        'At least $66\\%$ of residents support the park',
      ],
      steps: ['$62 \\pm 4$ gives $58\\%$ to $66\\%$.', 'The sample came from the city, so the conclusion applies to the city only.'],
      answer: 'Between $58\\%$ and $66\\%$ of the city\'s residents plausibly support the park',
    },
    {
      prompt: 'A school of $2{,}400$ students takes a random sample of $150$; $36$ of them walk to school. Estimate how many students in the school walk.',
      steps: ['Sample proportion: $\\tfrac{36}{150} = 0.24$.', 'Scale up: $0.24 \\times 2400 = 576$.'],
      answer: 'About $576$ students',
    },
    {
      prompt: 'A researcher surveys $200$ people leaving a gym about how often adults in the city exercise. Why is the result unreliable?',
      steps: ['The sample is not random: people at a gym exercise more than typical adults.', 'This convenience sample is biased, so it cannot represent all adults in the city.'],
      answer: 'It is a biased (convenience) sample',
    },
  ],
  traps: [
    'Generalising beyond the population that was sampled.',
    'Thinking a bigger sample fixes bias; it only shrinks random error.',
    'Treating the estimate as exact instead of using the full interval.',
  ],
  quickCheck: [
    {
      question: 'A website asks readers to vote online on a new law. Why can\'t the result be generalised to all citizens?',
      choices: ['The sample is too large', 'Readers chose whether to respond, so the sample is biased', 'The margin of error is zero', 'Online votes are always accurate'],
      answer: 'Readers chose whether to respond, so the sample is biased',
      why: 'Voluntary response samples over-represent people with strong opinions.',
    },
    {
      question: 'In a random sample of $120$ bulbs from a shipment of $5{,}000$, $18$ are defective. About how many defective bulbs are in the shipment?',
      answer: '$750$',
      why: '$\\tfrac{18}{120} = 0.15$, and $0.15 \\times 5000 = 750$.',
    },
    {
      question: 'A study estimates a mean height of $165$ cm with a margin of error of $2.5$ cm. Is $168$ cm a plausible value for the population mean?',
      choices: ['Yes', 'No'],
      answer: 'No',
      why: 'The plausible interval is $162.5$ to $167.5$ cm, and $168$ is outside it.',
    },
  ],
};
