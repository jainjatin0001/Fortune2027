/**
 * Shapes for the free SAT course library. Text fields marked `Rich` accept inline math as $…$ (KaTeX)
 * and **bold**; nothing else is parsed. See README.md for the folder layout and originality rules.
 */

/** Plain text with optional $inline math$ and **bold**. */
export type Rich = string;

export type Block =
  | { type: 'text'; text: Rich }
  | { type: 'list'; items: Rich[]; ordered?: boolean }
  /** Display math on its own line (TeX, no $ signs). */
  | { type: 'math'; tex: string }
  /** A boxed rule or formula worth remembering. */
  | { type: 'rule'; title: string; text: Rich }
  | { type: 'table'; head: string[]; rows: Rich[][] }
  /** Wrong vs right pairs (grammar): each row shows the error, the fix and an optional reason. */
  | { type: 'compare'; rows: { wrong: Rich; right: Rich; why?: Rich }[] }
  /** A side note: a test-day tip, a Desmos shortcut, or a "why this works" aside. */
  | { type: 'callout'; tone: 'tip' | 'desmos' | 'note'; title: string; text: Rich }
  | GraphBlock
  | NumberLineBlock
  | FigureBlock
  | BarsBlock
  | DotPlotBlock
  | BoxPlotBlock;

/* ---------- Visuals (drawn as SVG on the server; see src/features/free-courses/visuals) ---------- */

/** Colour roles for drawings; they map to the site's theme tokens. */
export type Ink = 'accent' | 'ink' | 'muted' | 'good' | 'bad';

export type Plot =
  /** y = fn(x). `domain` limits where it is drawn; `label` is placed near `labelAt` (an x value). */
  | { kind: 'fn'; fn: (x: number) => number; ink?: Ink; dashed?: boolean; domain?: [number, number]; label?: string; labelAt?: number }
  /** A vertical line x = c. */
  | { kind: 'vline'; x: number; ink?: Ink; dashed?: boolean; label?: string }
  | { kind: 'point'; x: number; y: number; ink?: Ink; open?: boolean; label?: string; labelPos?: 'ne' | 'nw' | 'se' | 'sw' }
  | { kind: 'segment'; from: [number, number]; to: [number, number]; ink?: Ink; dashed?: boolean; arrow?: boolean; label?: string }
  /** Shade between y = fn(x) and the top or bottom of the window (inequalities). */
  | { kind: 'shade'; fn: (x: number) => number; side: 'above' | 'below'; ink?: Ink; domain?: [number, number] }
  | { kind: 'text'; x: number; y: number; text: string; ink?: Ink };

export type GraphBlock = {
  type: 'graph';
  x: [number, number];
  y: [number, number];
  plots: Plot[];
  caption?: Rich;
  /** Grid spacing (default 1), or [x step, y step]. */
  step?: number | [number, number];
  /** Print an axis number every N grid lines (default 2 for large windows, else 1), or [x, y]. */
  labelEvery?: number | [number, number];
  /** Axis names, e.g. ['t (hours)', 'h (cm)']. */
  axisLabels?: [string, string];
};

/** A number line with points (open/closed) and shaded rays or intervals. */
export type NumberLineBlock = {
  type: 'numberLine';
  min: number;
  max: number;
  points?: { x: number; open?: boolean; label?: string }[];
  /** Shaded part: from a value to the left or right edge, or between two values. */
  shade?: { from: number; to: number | 'left' | 'right' }[];
  caption?: Rich;
};

/** A geometry diagram on a plain canvas (units are drawing units, y grows downward like SVG). */
export type FigureShape =
  | { kind: 'polygon'; points: [number, number][]; fill?: boolean; ink?: Ink; dashed?: boolean }
  | { kind: 'circle'; c: [number, number]; r: number; fill?: boolean; ink?: Ink; dashed?: boolean }
  /** Ellipse, for the circular faces of cylinders and cones drawn in 3D. */
  | { kind: 'ellipse'; c: [number, number]; rx: number; ry: number; fill?: boolean; ink?: Ink; dashed?: boolean }
  | { kind: 'line'; from: [number, number]; to: [number, number]; ink?: Ink; dashed?: boolean; arrow?: boolean }
  /** A sector or arc of a circle, angles in degrees measured counter-clockwise from the positive x direction. */
  | { kind: 'arc'; c: [number, number]; r: number; from: number; to: number; fill?: boolean; ink?: Ink }
  /** Small square marking a right angle at `at`, between the directions to `a` and `b`. */
  | { kind: 'rightAngle'; at: [number, number]; a: [number, number]; b: [number, number] }
  | { kind: 'dot'; at: [number, number]; ink?: Ink }
  | { kind: 'label'; at: [number, number]; text: string; ink?: Ink; italic?: boolean; size?: 'sm' | 'md' };

/** Bar chart, or a histogram (bars touching) when `histogram` is set. */
export type BarsBlock = {
  type: 'bars';
  categories: string[];
  values: number[];
  yMax: number;
  yStep: number;
  histogram?: boolean;
  /** Indexes of bars to draw in the accent colour. */
  highlight?: number[];
  xLabel?: string;
  yLabel?: string;
  caption?: Rich;
};

/** One dot per data value, stacked above a number line. */
export type DotPlotBlock = { type: 'dotPlot'; min: number; max: number; step?: number; values: number[]; xLabel?: string; caption?: Rich };

/** Box plot from the five-number summary, drawn over an axis from `min` to `max`. */
export type BoxPlotBlock = {
  type: 'boxPlot';
  min: number;
  max: number;
  step: number;
  five: [number, number, number, number, number];
  xLabel?: string;
  caption?: Rich;
};

export type FigureBlock = { type: 'figure'; width: number; height: number; shapes: FigureShape[]; caption?: Rich; maxWidth?: number };

/** A drawing or table attached to an example or quick-check question. */
export type Visual = Block;

export type WorkedExample = {
  /** A short reading passage shown above the question (Reading & Writing). Blank lines split paragraphs. */
  passage?: Rich;
  prompt: Rich;
  visual?: Visual;
  /** Answer choices, if the example is multiple choice. */
  choices?: Rich[];
  steps: Rich[];
  answer: Rich;
};

export type QuickCheck = {
  /** A short reading passage shown above the question (Reading & Writing). Blank lines split paragraphs. */
  passage?: Rich;
  question: Rich;
  visual?: Visual;
  /** Omit for a typed (student-produced) answer. */
  choices?: Rich[];
  answer: Rich;
  why: Rich;
};

/** SAT skill keys from SAT_SECTIONS (the free practice page's skills). */
export type PracticeSkill =
  | 'algebra'
  | 'advanced-math'
  | 'problem-solving-and-data-analysis'
  | 'geometry-and-trigonometry'
  | 'information-and-ideas'
  | 'craft-and-structure'
  | 'expression-of-ideas'
  | 'standard-english-conventions';

/** A written lesson. Every field is shown on the lesson page in this order. */
export type Lesson = {
  slug: string;
  title: string;
  /** One line for lists and the meta description. */
  summary: string;
  minutes: number;
  /** "By the end of this lesson you can …" */
  goals: Rich[];
  sections: { heading: string; blocks: Block[] }[];
  examples: WorkedExample[];
  traps: Rich[];
  quickCheck: QuickCheck[];
};

/** A lesson that is planned but not written yet ("Coming soon"). */
export type LessonOutline = { slug: string; title: string };

export type CourseLesson = Lesson | LessonOutline;

export const isWritten = (l: CourseLesson): l is Lesson => 'sections' in l;

export type FreeCourse = {
  slug: string;
  title: string;
  /** Short line for the navbar and course cards. */
  tagline: string;
  /** A paragraph for the course page. */
  description: string;
  /** Skill the "Practise this skill" buttons open in the free practice page. */
  practiceSkill: PracticeSkill;
  lessons: CourseLesson[];
};

export type FreeCourseSection = {
  key: 'math' | 'reading-writing' | 'desmos';
  title: string;
  courses: FreeCourse[];
};
