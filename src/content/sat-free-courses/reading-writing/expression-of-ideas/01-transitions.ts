import type { Lesson } from '../../types';

export const lesson: Lesson = {
  slug: 'transitions',
  title: 'Transitions',
  summary: 'Name the relationship between two sentences first, then pick the transition word that expresses exactly that relationship.',
  minutes: 14,
  goals: [
    'Identify the logical relationship between two ideas before reading the choices',
    'Sort transitions into families: contrast, addition, cause and effect, example, sequence, concession',
    'Eliminate choices that share a family and so cannot both be right',
  ],
  sections: [
    {
      heading: 'What the question looks like',
      blocks: [
        { type: 'text', text: 'A short text has a blank at the start of a sentence (or after a semicolon). The question asks: "Which choice completes the text with the most logical transition?" Every choice is grammatically fine; only one matches the **logic** between the ideas.' },
        { type: 'rule', title: 'Relationship first, word second', text: 'Cover the choices. Read the sentence before the blank and the sentence after it, and ask: does the second one **agree**, **disagree**, **explain a result**, **give an example**, or **come next in time**? Name the relationship in one word, then find the transition that means it.' },
      ],
    },
    {
      heading: 'Transition families',
      blocks: [
        {
          type: 'table',
          head: ['Relationship', 'The second sentence ...', 'Transitions'],
          rows: [
            ['Contrast', 'goes against the first', 'however, by contrast, on the other hand, nevertheless, instead, still'],
            ['Concession', 'admits a point, then pushes back', 'admittedly, granted, of course (followed later by a "but")'],
            ['Addition', 'adds a similar point in the same direction', 'furthermore, moreover, in addition, also, likewise, similarly'],
            ['Cause and effect', 'is the result of the first', 'therefore, thus, as a result, consequently, hence, accordingly'],
            ['Example', 'gives a specific case of the first', 'for example, for instance, specifically'],
            ['Emphasis or clarification', 'restates the first more strongly or precisely', 'in fact, indeed, in other words, that is'],
            ['Sequence', 'happens later in time or in a process', 'next, then, subsequently, afterward, finally, previously'],
            ['Summary', 'sums up what came before', 'in short, overall, ultimately, in sum'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Same family, both wrong', text: 'If two choices mean the same thing (say, *therefore* and *consequently*), neither can be the single right answer. Cross them both out. This trick often leaves you with two choices to compare.' },
      ],
    },
    {
      heading: 'Close relatives that are easy to mix up',
      blocks: [
        {
          type: 'compare',
          rows: [
            { wrong: 'The trail is steep. **For example**, it is the most popular hike in the park.', right: 'The trail is steep. **Nevertheless**, it is the most popular hike in the park.', why: 'Popularity is not an example of steepness; it is surprising given the steepness.' },
            { wrong: 'The bakery ran out of flour. **In addition**, it closed early.', right: 'The bakery ran out of flour. **As a result**, it closed early.', why: 'Closing early was caused by the shortage, not just another fact.' },
            { wrong: 'Few critics liked the film. **Similarly**, it won the top prize.', right: 'Few critics liked the film. **Still**, it won the top prize.', why: 'Winning goes against the poor reviews.' },
            { wrong: 'The plant needs little water. **However**, it can survive weeks of drought.', right: 'The plant needs little water. **In fact**, it can survive weeks of drought.', why: 'Surviving drought strengthens the first point; it does not contrast with it.' },
          ],
        },
        { type: 'text', text: 'When the second sentence is **more extreme** than the first but in the same direction, the answer is usually *in fact* or *indeed*, not a contrast word.' },
      ],
    },
    {
      heading: 'Read far enough',
      blocks: [
        { type: 'text', text: 'Sometimes the sentence right before the blank is not the one the transition connects to. If the text first states a view, then gives detail about it, a "however" may push back against the **view** two sentences earlier. Read the whole text before deciding.' },
      ],
    },
  ],
  examples: [
    {
      passage: `Most bats find their prey by echolocation, sending out high-pitched calls and listening for the echoes. ______ the fringe-lipped bat often hunts by listening for the mating calls of frogs, homing in on sounds its prey makes rather than on echoes.`,
      prompt: 'Which choice completes the text with the most logical transition?',
      choices: ['Therefore,', 'Similarly,', 'By contrast,', 'For instance,'],
      steps: [
        'First sentence: most bats use echoes. Second: this bat uses its prey\'s own sounds.',
        'Relationship: contrast (one species does it differently).',
        'A says result, B says same, D says example: an exception is not an example of the rule.',
      ],
      answer: 'By contrast,',
    },
    {
      passage: `The town's only bridge was closed for repairs throughout the summer. ______ farmers on the east side of the river had to drive forty minutes to reach the market.`,
      prompt: 'Which choice completes the text with the most logical transition?',
      choices: ['As a result,', 'However,', 'In other words,', 'Previously,'],
      steps: ['The long drive happened because the bridge was closed.', 'Relationship: cause and effect.', 'B contrasts, C restates (the drive is not a restatement of the closure), D puts it before the closure in time.'],
      answer: 'As a result,',
    },
    {
      passage: `Some early reviewers called the novelist's first book confusing. Its unusual structure, which tells the story backwards, does demand close attention. ______ the book has become a favourite in literature classes, where teachers value how it rewards rereading.`,
      prompt: 'Which choice completes the text with the most logical transition?',
      choices: ['Consequently,', 'Nonetheless,', 'For example,', 'Likewise,'],
      steps: [
        'The first two sentences describe the book as difficult (with a concession: it "does demand" attention).',
        'The last sentence says it became a favourite, which goes against that difficulty.',
        'Relationship: contrast after a concession. "Nonetheless" fits. A would mean the difficulty caused its popularity, which the text does not say.',
      ],
      answer: 'Nonetheless,',
    },
  ],
  traps: [
    'Reading the choices before deciding the relationship, and picking the one that "sounds smart".',
    'Choosing a contrast word when the second sentence actually makes the first point stronger.',
    'Choosing "for example" when the second sentence is an exception, not an instance.',
    'Looking only at the sentence before the blank when the transition responds to an earlier sentence.',
  ],
  quickCheck: [
    {
      passage: `Octopuses have no bones, so they can squeeze through any gap larger than their beak. ______ an octopus weighing several kilograms can slip through a hole the size of a coin.`,
      question: 'Which choice completes the text with the most logical transition?',
      choices: ['However,', 'Instead,', 'In fact,', 'Finally,'],
      answer: 'In fact,',
      why: 'The second sentence gives a striking, stronger version of the first point. Nothing is contrasted, and nothing is the last step in a sequence.',
    },
    {
      passage: `To make paper by hand, workers first soak plant fibres in water until they break down into pulp. ______ they spread the pulp in a thin layer over a fine screen and let it drain.`,
      question: 'Which choice completes the text with the most logical transition?',
      choices: ['Next,', 'In contrast,', 'For instance,', 'Thus,'],
      answer: 'Next,',
      why: 'The text describes steps in a process, in order. "Thus" would mean spreading the pulp is a result of soaking, not the following step.',
    },
    {
      passage: `The museum expected attendance to drop after it began charging for entry. ______ visitor numbers rose by twelve percent in the first year.`,
      question: 'Which choice completes the text with the most logical transition?',
      choices: ['Therefore,', 'Moreover,', 'Instead,', 'Similarly,'],
      answer: 'Instead,',
      why: 'What happened was the opposite of what was expected. "Therefore" and "moreover" continue in the same direction.',
    },
  ],
};
