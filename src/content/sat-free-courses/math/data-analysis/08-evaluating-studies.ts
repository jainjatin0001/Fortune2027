import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'evaluating-studies',
  title: 'Evaluating studies and claims',
  summary: 'Know what a study can conclude: random selection lets you generalise, random assignment lets you claim cause and effect.',
  minutes: 13,
  goals: [
    'Tell an observational study from an experiment',
    'Decide whether a study supports cause and effect, generalisation, both or neither',
    'Recognise a confounding variable',
  ],
  sections: [
    {
      heading: 'Two kinds of study',
      blocks: [
        {
          type: 'list',
          items: [
            'In an **observational study**, researchers only record what happens. It can show an **association**.',
            'In an **experiment**, researchers **assign** a treatment. If the assignment is random, differences between the groups can be attributed to the treatment: **cause and effect**.',
          ],
        },
      ],
    },
    {
      heading: 'The two questions that decide every answer',
      blocks: [
        {
          type: 'table',
          head: ['', 'Randomly assigned to groups', 'Not randomly assigned'],
          rows: [
            ['**Randomly selected** from a population', 'Cause and effect, and it generalises to that population', 'Association only, and it generalises to that population'],
            ['**Not randomly selected**', 'Cause and effect, but only for people like those studied', 'Association only, for the people studied'],
          ],
        },
        { type: 'rule', title: 'Selection vs assignment', text: 'Random **selection** answers "who can the result be applied to?" Random **assignment** answers "can we say the treatment caused it?"' },
      ],
    },
    {
      heading: 'Correlation is not causation',
      blocks: [
        { type: 'text', text: 'Two variables can move together because a third variable drives both. Ice cream sales and sunburns rise together, but hot, sunny weather causes both. A variable like that is a **confounding variable**. Random assignment is what protects an experiment from confounders.' },
      ],
    },
  ],
  examples: [
    {
      prompt: 'Researchers randomly assign $300$ volunteers to drink either tea or water daily for $8$ weeks. The tea group ends with lower average blood pressure. What can be concluded?',
      steps: ['Random assignment: the tea is likely the cause of the difference.', 'The volunteers were not randomly selected from a population, so the result applies to people like these volunteers, not to all adults.'],
      answer: 'Tea likely lowered blood pressure for people similar to the volunteers',
    },
    {
      prompt: 'A survey finds that students who eat breakfast have higher grades on average. Does breakfast cause higher grades?',
      steps: ['It is observational: no one was assigned to eat breakfast.', 'Other factors, such as sleep or family routines, could explain both.'],
      answer: 'No: it shows an association only',
    },
    {
      prompt: 'A random sample of $500$ voters is taken from a state\'s voter list. Each is randomly assigned to read one of two campaign flyers, and then asked about their opinion. What can be concluded?',
      steps: ['Random selection: results generalise to the state\'s voters.', 'Random assignment: differences in opinion can be attributed to the flyer.'],
      answer: 'Cause and effect, for all voters in the state',
    },
  ],
  traps: [
    'Claiming cause and effect from an observational study, however large.',
    'Generalising an experiment on volunteers to everyone.',
    'Confusing random selection (who is in the study) with random assignment (who gets which treatment).',
  ],
  quickCheck: [
    {
      question: 'Which design allows a conclusion that a new fertiliser causes taller plants?',
      choices: [
        'Measuring plants in gardens where owners chose the fertiliser',
        'Randomly assigning plants to get the new fertiliser or not',
        'Surveying farmers about their favourite fertiliser',
        'Measuring only the tallest plants in a field',
      ],
      answer: 'Randomly assigning plants to get the new fertiliser or not',
      why: 'Only random assignment supports a cause-and-effect conclusion.',
    },
    {
      question: 'A study uses a random sample of patients from one hospital. To which group can the results be generalised?',
      choices: ['All patients in the country', 'All patients at that hospital', 'All hospitals', 'No one'],
      answer: 'All patients at that hospital',
      why: 'Results generalise only to the population the random sample was drawn from.',
    },
    {
      question: 'Towns with more fire stations report more fires. What is the most likely explanation?',
      choices: ['Fire stations cause fires', 'Larger towns have both more fire stations and more fires', 'Fires cause fewer stations', 'The data must be wrong'],
      answer: 'Larger towns have both more fire stations and more fires',
      why: 'Town size is a confounding variable that drives both.',
    },
  ],
};
