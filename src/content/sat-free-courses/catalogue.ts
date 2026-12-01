import type { FreeCourseSection } from './types';
import { lesson as linearEquations } from './math/algebra/01-linear-equations-in-one-variable';
import { lesson as specialSolutions } from './math/algebra/02-no-solution-or-infinitely-many';
import { lesson as lines } from './math/algebra/03-linear-equations-in-two-variables';
import { lesson as linearFunctions } from './math/algebra/04-linear-functions';
import { lesson as linearModels } from './math/algebra/05-linear-models-from-word-problems';
import { lesson as systems } from './math/algebra/06-systems-of-linear-equations';
import { lesson as specialSystems } from './math/algebra/07-systems-with-no-or-infinite-solutions';
import { lesson as inequalities } from './math/algebra/08-linear-inequalities';
import { lesson as equivalentExpressions } from './math/advanced-math/01-equivalent-expressions';
import { lesson as exponents } from './math/advanced-math/02-exponents-and-radicals';
import { lesson as quadraticEquations } from './math/advanced-math/03-quadratic-equations';
import { lesson as quadraticGraphs } from './math/advanced-math/04-quadratic-functions-and-graphs';
import { lesson as exponential } from './math/advanced-math/05-exponential-functions';
import { lesson as polynomials } from './math/advanced-math/06-polynomials';
import { lesson as rationalRadical } from './math/advanced-math/07-rational-and-radical-equations';
import { lesson as nonlinearSystems } from './math/advanced-math/08-nonlinear-systems';
import { lesson as transformations } from './math/advanced-math/09-function-notation-and-transformations';
import { lesson as ratios } from './math/data-analysis/01-ratios-rates-and-proportions';
import { lesson as units } from './math/data-analysis/02-unit-conversion';
import { lesson as percentages } from './math/data-analysis/03-percentages';
import { lesson as oneVariable } from './math/data-analysis/04-one-variable-data';
import { lesson as twoVariable } from './math/data-analysis/05-two-variable-data';
import { lesson as probability } from './math/data-analysis/06-probability';
import { lesson as sampling } from './math/data-analysis/07-sampling-and-margin-of-error';
import { lesson as studies } from './math/data-analysis/08-evaluating-studies';
import { lesson as angles } from './math/geometry/01-lines-and-angles';
import { lesson as similarity } from './math/geometry/02-triangles-and-similarity';
import { lesson as rightTriangles } from './math/geometry/03-right-triangles';
import { lesson as trig } from './math/geometry/04-trigonometric-ratios';
import { lesson as circles } from './math/geometry/05-circles-arcs-and-sectors';
import { lesson as circleEquations } from './math/geometry/06-circle-equations';
import { lesson as areaVolume } from './math/geometry/07-area-and-volume';
import { lesson as boundaries } from './reading-writing/grammar/01-sentence-boundaries';
import { lesson as commas } from './reading-writing/grammar/02-commas';
import { lesson as semicolons } from './reading-writing/grammar/03-semicolons-colons-and-dashes';
import { lesson as agreement } from './reading-writing/grammar/04-subject-verb-agreement';
import { lesson as verbs } from './reading-writing/grammar/05-verb-tense-and-form';
import { lesson as pronouns } from './reading-writing/grammar/06-pronouns';
import { lesson as modifiers } from './reading-writing/grammar/07-modifiers';
import { lesson as centralIdeas } from './reading-writing/information-and-ideas/01-central-ideas-and-details';
import { lesson as textualEvidence } from './reading-writing/information-and-ideas/02-textual-evidence';
import { lesson as quantitativeEvidence } from './reading-writing/information-and-ideas/03-quantitative-evidence';
import { lesson as inferences } from './reading-writing/information-and-ideas/04-inferences';
import { lesson as wordsInContext } from './reading-writing/craft-and-structure/01-words-in-context';
import { lesson as textStructure } from './reading-writing/craft-and-structure/02-text-structure-and-purpose';
import { lesson as crossText } from './reading-writing/craft-and-structure/03-cross-text-connections';
import { lesson as transitions } from './reading-writing/expression-of-ideas/01-transitions';
import { lesson as synthesis } from './reading-writing/expression-of-ideas/02-rhetorical-synthesis';
import { lesson as desmosBasics } from './math/desmos/01-desmos-basics';
import { lesson as desmosEquations } from './math/desmos/02-solving-equations-by-graphing';
import { lesson as desmosSystems } from './math/desmos/03-systems-and-intersections';
import { lesson as desmosQuadratics } from './math/desmos/04-quadratics-vertex-and-zeros';
import { lesson as desmosRegression } from './math/desmos/05-regression-from-a-table';
import { lesson as desmosSliders } from './math/desmos/06-sliders-for-unknown-constants';
import { lesson as desmosInequalities } from './math/desmos/07-inequalities-on-desmos';
import { lesson as desmosWhenNot } from './math/desmos/08-when-not-to-use-desmos';

/**
 * The free SAT course library: sections → courses → lessons, in display order.
 * A lesson is live when its file is imported here; `{ slug, title }` entries are planned ("Coming soon").
 * Topics follow the College Board's published Digital SAT content domains. See README.md before writing.
 */
export const FREE_SAT_COURSES: FreeCourseSection[] = [
  {
    key: 'math',
    title: 'Math',
    courses: [
      {
        slug: 'sat-algebra',
        title: 'SAT Algebra',
        tagline: 'Linear equations, functions, systems and inequalities',
        description:
          'Algebra is about a third of SAT Math, and every question in it comes back to straight lines. This course works through the whole domain in order: solving equations, reading slope and intercepts, building models from word problems, systems of equations and inequalities. Each lesson ends with a quick check and a link to real practice questions.',
        practiceSkill: 'algebra',
        lessons: [linearEquations, specialSolutions, lines, linearFunctions, linearModels, systems, specialSystems, inequalities],
      },
      {
        slug: 'sat-advanced-math',
        title: 'SAT Advanced Math',
        tagline: 'Quadratics, exponents, polynomials and nonlinear functions',
        description:
          'The other big Math domain: equivalent expressions, quadratics in every form, exponential growth and decay, polynomials, rational and radical equations, and function transformations.',
        practiceSkill: 'advanced-math',
        lessons: [equivalentExpressions, exponents, quadraticEquations, quadraticGraphs, exponential, polynomials, rationalRadical, nonlinearSystems, transformations],
      },
      {
        slug: 'sat-data-analysis',
        title: 'SAT Problem Solving & Data',
        tagline: 'Ratios, percentages, statistics and probability',
        description:
          'Real-world math: rates and unit conversions, percentages, reading tables and scatterplots, mean and median, probability, and judging what a study can and cannot conclude.',
        practiceSkill: 'problem-solving-and-data-analysis',
        lessons: [ratios, units, percentages, oneVariable, twoVariable, probability, sampling, studies],
      },
      {
        slug: 'sat-geometry-trigonometry',
        title: 'SAT Geometry & Trig',
        tagline: 'Angles, triangles, circles, area, volume and trig',
        description:
          'Everything shape-based on the test: lines and angles, similar and right triangles, trigonometric ratios, circles in degrees and radians, circle equations, and area and volume.',
        practiceSkill: 'geometry-and-trigonometry',
        lessons: [angles, similarity, rightTriangles, trig, circles, circleEquations, areaVolume],
      },
    ],
  },
  {
    key: 'reading-writing',
    title: 'Reading & Writing',
    courses: [
      {
        slug: 'sat-grammar-and-punctuation',
        title: 'SAT Grammar & Punctuation',
        tagline: 'Every Standard English rule the test checks',
        description:
          'The conventions questions are the most learnable points on the test. This course covers sentence boundaries, every punctuation mark the SAT uses, agreement, verb forms, pronouns and modifiers.',
        practiceSkill: 'standard-english-conventions',
        lessons: [boundaries, commas, semicolons, agreement, verbs, pronouns, modifiers],
      },
      {
        slug: 'sat-information-and-ideas',
        title: 'SAT Reading: Information & Ideas',
        tagline: 'Main idea, evidence, inferences, tables and graphs',
        description: 'Read short passages for their central idea, support claims with textual and data evidence, and draw inferences the passage actually backs up.',
        practiceSkill: 'information-and-ideas',
        lessons: [centralIdeas, textualEvidence, quantitativeEvidence, inferences],
      },
      {
        slug: 'sat-craft-and-structure',
        title: 'SAT Craft & Structure',
        tagline: 'Words in context, text structure and paired passages',
        description: 'Choose the precise word for a context, describe how a passage is built and why, and compare what two authors say about the same topic.',
        practiceSkill: 'craft-and-structure',
        lessons: [wordsInContext, textStructure, crossText],
      },
      {
        slug: 'sat-expression-of-ideas',
        title: 'SAT Writing: Transitions & Synthesis',
        tagline: 'Logical transitions and using notes to meet a goal',
        description: 'Pick the transition that matches the logic between two sentences, and build a sentence from a student\'s notes that does exactly what the question asks.',
        practiceSkill: 'expression-of-ideas',
        lessons: [transitions, synthesis],
      },
    ],
  },
  {
    key: 'desmos',
    title: 'Desmos',
    courses: [
      {
        slug: 'sat-desmos',
        title: 'SAT Desmos',
        tagline: 'Use the built-in graphing calculator to save time',
        description:
          'The digital SAT includes the Desmos graphing calculator on every Math question. These lessons show where it is genuinely faster than algebra, and where it is not.',
        practiceSkill: 'algebra',
        lessons: [desmosBasics, desmosEquations, desmosSystems, desmosQuadratics, desmosRegression, desmosSliders, desmosInequalities, desmosWhenNot],
      },
    ],
  },
];
