import type { Lesson } from '../../types';

const glassFrogs = `Glass frogs get their name from their translucent skin, through which their hearts and other organs can be seen. Biologists long assumed that this transparency simply helped the frogs blend into the leaves where they rest. **A 2022 study complicated that view: when a resting frog goes still, it moves most of its red blood cells into its liver, which hides them and makes the frog up to three times more transparent.** The finding suggests that camouflage in these frogs is an active process, not just a fixed feature of their skin.`;

export const lesson: Lesson = {
  slug: 'text-structure-and-purpose',
  title: 'Text structure and purpose',
  summary: 'Describe why an author wrote a text, how it is organised, and what job one sentence does within it.',
  minutes: 15,
  goals: [
    'Label each sentence of a short text with its job in two or three words',
    'Describe a text\'s main purpose with a verb that is neither too strong nor too weak',
    'Identify the function of a single sentence in the text as a whole',
  ],
  sections: [
    {
      heading: 'Three question types',
      blocks: [
        {
          type: 'list',
          items: [
            '**Main purpose:** "Which choice best states the main purpose of the text?"',
            '**Overall structure:** "Which choice best describes the overall structure of the text?"',
            '**Function of a sentence:** "Which choice best describes the function of the bold sentence in the text as a whole?" (On the test the sentence is underlined.)',
          ],
        },
        { type: 'text', text: 'All three ask about **what the author is doing**, not what the text says. "The text says frogs are transparent" is content; "the text describes a trait and then challenges an old explanation for it" is structure.' },
      ],
    },
    {
      heading: 'Label every sentence',
      blocks: [
        { type: 'rule', title: 'Two or three words per sentence', text: 'As you read, give each sentence a job label: *background*, *old view*, *new finding*, *example*, *conclusion*. Put the labels in order and you have the structure. The last one or two labels usually reveal the purpose.' },
        {
          type: 'table',
          head: ['Common structure', 'What it looks like', 'Turn words'],
          rows: [
            ['Old view, then new view', 'People believed X. New evidence shows Y.', 'however, but, recently, in fact'],
            ['Claim, then support', 'A statement, followed by evidence or an example', 'for example, for instance, this is shown by'],
            ['Problem, then solution', 'Something goes wrong; someone fixes it', 'to address this, in response'],
            ['Observation, then explanation', 'A puzzle is described; a reason is offered', 'because, one explanation is'],
            ['Narrative', 'Events in time order, often with a change in a character', 'at first, then, finally'],
          ],
        },
      ],
    },
    {
      heading: 'Choosing the right verb',
      blocks: [
        { type: 'text', text: 'Answer choices begin with verbs, and the verb is often what makes a choice wrong. Match the verb to how forcefully the author writes.' },
        {
          type: 'table',
          head: ['If the author ...', 'Fitting verbs', 'Usually too strong'],
          rows: [
            ['reports facts or findings', 'describe, explain, present', 'prove, argue'],
            ['questions an earlier idea', 'challenge, complicate, qualify', 'disprove, dismiss, ridicule'],
            ['takes a side', 'argue, advocate, recommend', 'demand, condemn'],
            ['gives a case of a general point', 'illustrate, exemplify', 'establish'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Check every word of the choice', text: 'A purpose choice can start with the right verb and still be wrong because the rest of it describes the wrong topic, or a part the text never covers. Read it to the end.' },
      ],
    },
    {
      heading: 'Function of one sentence',
      blocks: [
        { type: 'text', text: 'Ask how the sentence connects to what comes **before** it and **after** it. Does it give evidence for the sentence before? Introduce the contrast? Offer the example that the last sentence draws a conclusion from? The answer describes that relationship.' },
      ],
    },
  ],
  examples: [
    {
      passage: glassFrogs,
      prompt: 'Which choice best describes the function of the bold sentence in the text as a whole?',
      choices: [
        'It introduces the trait that gives glass frogs their name.',
        'It presents a finding that challenges an earlier explanation of the frogs\' transparency.',
        'It explains why biologists stopped studying glass frogs.',
        'It provides a conclusion that the rest of the text supports.',
      ],
      steps: [
        'Labels: name and trait / old assumption / **new finding** / what it means.',
        'The bold sentence opens with "complicated that view", so it pushes against the old assumption.',
        'A describes the first sentence. C is never stated. D is wrong because the conclusion comes after it, in the last sentence.',
      ],
      answer: 'It presents a finding that challenges an earlier explanation of the frogs\' transparency.',
    },
    {
      passage: glassFrogs,
      prompt: 'Which choice best states the main purpose of the text?',
      choices: [
        'To argue that glass frogs should be protected',
        'To describe a discovery showing that glass frogs actively increase their own transparency',
        'To prove that all transparent animals hide their blood cells',
        'To compare glass frogs with other species of frog',
      ],
      steps: [
        'The labels end on the new finding and what it shows: camouflage is active.',
        'A takes a side the author never takes. C is too broad and too strong ("prove", "all"). D never happens.',
        'B matches the text with a neutral verb.',
      ],
      answer: 'To describe a discovery showing that glass frogs actively increase their own transparency',
    },
    {
      passage: `When the Okafor family first opened their print shop, they printed only wedding invitations. Business was steady but slow. Then a neighbouring school asked them to print a newsletter, and other schools soon followed. Within five years, school printing made up most of their income, and the shop had moved to a building three times its original size.`,
      prompt: 'Which choice best describes the overall structure of the text?',
      choices: [
        'It describes a business\'s starting point and then traces how one opportunity transformed it.',
        'It presents a problem in a business and explains why it could not be solved.',
        'It compares two different print shops.',
        'It argues that schools should support local businesses.',
      ],
      steps: ['Labels: the start / slow business / turning point / result.', 'Time order with a change: a narrative of growth. B, C and D describe things the text does not do.'],
      answer: 'It describes a business\'s starting point and then traces how one opportunity transformed it.',
    },
  ],
  traps: [
    'Describing the content ("frogs are transparent") instead of what the author is doing.',
    'Choosing a verb that is too strong, such as "prove" or "dismiss", for a text that only reports or questions.',
    'Choosing a purpose that fits one sentence instead of the whole text.',
    'For function questions, describing the sentence\'s content without saying how it relates to the rest.',
  ],
  quickCheck: [
    {
      passage: `Many people assume that octopuses, being solitary, have no need to recognise individuals. **Yet in one aquarium, an octopus repeatedly sprayed water at a single staff member while leaving other workers alone.** Researchers now think octopuses may be able to tell individual humans apart.`,
      question: 'Which choice best describes the function of the bold sentence in the text as a whole?',
      choices: [
        'It states the assumption that the text later supports.',
        'It gives an example that casts doubt on a common assumption.',
        'It explains why octopuses live alone.',
        'It summarises the researchers\' final conclusion.',
      ],
      answer: 'It gives an example that casts doubt on a common assumption.',
      why: '"Yet" signals a turn: the octopus singling out one person goes against the idea that octopuses do not recognise individuals. The conclusion comes in the next sentence.',
    },
    {
      passage: `Rural clinics in the region often run short of vaccines because the roads to them flood each spring. To address this, a health agency began delivering supplies by drone. In the first year, the number of days clinics went without vaccines fell by more than half.`,
      question: 'Which choice best describes the overall structure of the text?',
      choices: [
        'It describes a problem, a response to it and the result of that response.',
        'It presents two competing explanations for a problem.',
        'It argues that drones should replace roads.',
        'It describes the history of the region\'s clinics.',
      ],
      answer: 'It describes a problem, a response to it and the result of that response.',
      why: 'Labels: problem (shortages) / solution (drones, signalled by "to address this") / result (shortages fell). C is too strong; B and D do not happen.',
    },
  ],
};
