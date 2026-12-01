import 'server-only';
import { Prisma, type DifficultyLevel, type QuestionType } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { gradeAnswer, type StudentAnswer } from '@/lib/grading';
import { SAT_PRACTICE, SAT_SECTIONS, type SatSectionKey, type SatSkill } from '@/constants';

/**
 * Free SAT practice (no sign-up). Questions come from the skill subjects listed in
 * SAT_SECTIONS, minus any question in a mock test that is attached to a course (a learning
 * asset), so paid mock-test scores stay meaningful. Free and unassigned mock tests are fair game.
 * Attaching a mock test to a course removes its questions from practice automatically.
 * Answer keys never leave the server: the client gets questions without isCorrect /
 * acceptedAnswers and asks checkPracticeAnswer() for each one.
 */

export type PracticeDifficulty = (typeof SAT_PRACTICE.difficulties)[number]['key'];

/** A skill key or 'all' (mixed set across the section), a difficulty and a set size. */
export type PracticeSelection = { section: SatSectionKey; skill: string | 'all'; difficulty: PracticeDifficulty; count: number };

/** DB levels behind each choice. EXPERT counts as hard; 'mixed' has no filter. */
const LEVELS: Record<PracticeDifficulty, DifficultyLevel[] | null> = {
  mixed: null,
  easy: ['EASY'],
  medium: ['MEDIUM'],
  hard: ['HARD', 'EXPERT'],
};

export type PracticeQuestion = {
  id: string;
  skillKey: string;
  statement: string;
  passage: string | null;
  imageUrl: string | null;
  difficulty: DifficultyLevel;
  questionType: QuestionType;
  options: { id: string; content: string; imageUrl: string | null }[];
};

export type PracticeReveal = {
  isCorrect: boolean;
  correctOptionIds: string[];
  acceptedAnswers: string[];
  explanation: string | null;
};

const ALL_SKILLS = SAT_SECTIONS.flatMap((s) => s.skills.map((k) => ({ ...k, section: s.key })));
const skillBySlug = new Map(ALL_SKILLS.flatMap((k) => k.subjectSlugs.map((slug) => [slug, k] as const)));

/** Practice pool rule shared by drawing and checking. */
const inPool = (subjectSlugs: string[]): Prisma.QuestionWhereInput => ({
  isActive: true,
  subject: { slug: { in: subjectSlugs } },
  mockTestSectionItems: { none: { section: { mockTest: { assets: { some: {} } } } } },
});

type RawSelection = { section: string | null; skill: string | null; difficulty: string | null; count: string | null };

/** Validates query params. Difficulty defaults to mixed and count to the default size; only listed sizes are allowed. */
export function parseSelection(p: RawSelection): PracticeSelection | null {
  const section = SAT_SECTIONS.find((s) => s.key === p.section);
  if (!section) return null;
  if (p.skill !== 'all' && !section.skills.some((k) => k.key === p.skill)) return null;
  const difficulty = SAT_PRACTICE.difficulties.find((d) => d.key === (p.difficulty ?? 'mixed'))?.key;
  const count = p.count == null ? SAT_PRACTICE.defaultSetSize : Number(p.count);
  if (!difficulty || !(SAT_PRACTICE.setSizes as readonly number[]).includes(count)) return null;
  return { section: section.key, skill: p.skill!, difficulty, count };
}

/** How many questions each skill contributes: one skill gets the whole set; "all" splits it by test share. */
function quotas(sel: PracticeSelection, size: number): { skill: SatSkill; count: number }[] {
  const section = SAT_SECTIONS.find((s) => s.key === sel.section)!;
  if (sel.skill !== 'all') return [{ skill: section.skills.find((k) => k.key === sel.skill)!, count: size }];

  const total = section.skills.reduce((t, k) => t + k.share, 0);
  const base = section.skills.map((skill) => {
    const exact = (skill.share / total) * size;
    return { skill, count: Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  // Hand out the remainder to the largest fractions, so counts always add up to `size`
  let left = size - base.reduce((t, b) => t + b.count, 0);
  for (const b of [...base].sort((a, z) => z.rest - a.rest)) {
    if (left-- <= 0) break;
    b.count++;
  }
  return base.map(({ skill, count }) => ({ skill, count }));
}

/**
 * Random question ids from the pool. With no level filter, questions are dealt round-robin across
 * difficulty levels (row number within each level), so a mixed set is balanced rather than following
 * whatever level the bank has most of, and a short level is topped up by the others.
 */
async function randomIds(subjectSlugs: string[], levels: DifficultyLevel[] | null, count: number, exclude: string[] = []): Promise<string[]> {
  if (count <= 0) return [];
  const rows = await prisma.$queryRaw<{ id: string }[]>`
    SELECT id FROM (
      SELECT q.id, ROW_NUMBER() OVER (PARTITION BY q.difficulty ORDER BY random()) AS rn
      FROM questions q
      JOIN subjects s ON s.id = q."subjectId"
      WHERE q."isActive" = true
        AND s.slug IN (${Prisma.join(subjectSlugs)})
        ${levels ? Prisma.sql`AND q.difficulty::text IN (${Prisma.join(levels)})` : Prisma.empty}
        ${exclude.length ? Prisma.sql`AND q.id NOT IN (${Prisma.join(exclude)})` : Prisma.empty}
        AND NOT EXISTS (
          SELECT 1 FROM mock_test_section_questions m
          JOIN mock_test_sections ms ON ms.id = m."sectionId"
          JOIN learning_assets a ON a."mockTestId" = ms."mockTestId"
          WHERE m."questionId" = q.id
        )
    ) t
    ORDER BY rn, random()
    LIMIT ${count}`;
  return rows.map((r) => r.id);
}

/**
 * A fresh random set for the selection. Mixed-skill sets keep skills grouped in test order; if a skill
 * runs short at the chosen difficulty, the rest of the section fills the gap. A single-skill set never
 * borrows from other skills, so it can come back smaller than asked when the bank is thin.
 */
export async function drawPracticeSet(sel: PracticeSelection): Promise<PracticeQuestion[]> {
  const levels = LEVELS[sel.difficulty];
  const parts = await Promise.all(quotas(sel, sel.count).map(({ skill, count }) => randomIds(skill.subjectSlugs, levels, count)));
  const ids = parts.flat();
  if (sel.skill === 'all' && ids.length < sel.count) {
    const sectionSlugs = SAT_SECTIONS.find((s) => s.key === sel.section)!.skills.flatMap((k) => k.subjectSlugs);
    ids.push(...(await randomIds(sectionSlugs, levels, sel.count - ids.length, ids)));
  }
  if (!ids.length) return [];

  const rows = await prisma.question.findMany({
    where: { id: { in: ids } },
    select: {
      id: true,
      statement: true,
      passage: true,
      imageUrl: true,
      difficulty: true,
      questionType: true,
      subject: { select: { slug: true } },
      options: { select: { id: true, content: true, imageUrl: true }, orderBy: { sortOrder: 'asc' } },
    },
  });
  const byId = new Map(rows.map((r) => [r.id, r]));
  return ids.flatMap((id) => {
    const r = byId.get(id);
    const skill = r && skillBySlug.get(r.subject.slug);
    if (!r || !skill) return [];
    const { id: qid, statement, passage, imageUrl, difficulty, questionType, options } = r;
    return [{ id: qid, statement, passage, imageUrl, difficulty, questionType, options, skillKey: skill.key }];
  });
}

export type SavedAnswer = { questionId: string } & StudentAnswer;

/**
 * Grades a batch of answers in one query (one for "Check answer", the rest of the set on "Finish").
 * Questions outside the practice pool (e.g. course mock-test questions) are left out of the result.
 */
export async function checkPracticeAnswers(answers: SavedAnswer[]): Promise<Record<string, PracticeReveal>> {
  const ids = [...new Set(answers.map((a) => a.questionId))].slice(0, Math.max(...SAT_PRACTICE.setSizes));
  const questions = await prisma.question.findMany({
    where: { id: { in: ids }, ...inPool([...skillBySlug.keys()]) },
    select: {
      id: true,
      questionType: true,
      acceptedAnswers: true,
      explanation: true,
      options: { select: { id: true, isCorrect: true } },
    },
  });
  const byId = new Map(questions.map((q) => [q.id, q]));
  const out: Record<string, PracticeReveal> = {};
  for (const a of answers) {
    const q = byId.get(a.questionId);
    if (!q) continue;
    const correctOptionIds = q.options.filter((o) => o.isCorrect).map((o) => o.id);
    const key = { questionType: q.questionType, correctOptionIds, acceptedAnswers: q.acceptedAnswers };
    out[q.id] = {
      isCorrect: gradeAnswer(key, a) === true,
      correctOptionIds,
      acceptedAnswers: q.acceptedAnswers,
      explanation: q.explanation,
    };
  }
  return out;
}

/** Saves a finished guest set to the student's history, grading each answer again on the server. */
export async function savePracticeSet(userId: string, answers: SavedAnswer[]): Promise<number> {
  const ids = [...new Set(answers.map((a) => a.questionId))].slice(0, Math.max(...SAT_PRACTICE.setSizes));
  const questions = await prisma.question.findMany({
    where: { id: { in: ids }, ...inPool([...skillBySlug.keys()]) },
    select: { id: true, questionType: true, acceptedAnswers: true, options: { select: { id: true, isCorrect: true } } },
  });
  const byId = new Map(questions.map((q) => [q.id, q]));

  const data: Prisma.UserQuestionAttemptCreateManyInput[] = answers.flatMap((a) => {
    const q = byId.get(a.questionId);
    if (!q) return [];
    const key = {
      questionType: q.questionType,
      correctOptionIds: q.options.filter((o) => o.isCorrect).map((o) => o.id),
      acceptedAnswers: q.acceptedAnswers,
    };
    const graded = gradeAnswer(key, a);
    return [
      {
        userId,
        questionId: q.id,
        selectedOptionIds: a.selectedOptionIds.filter((id) => q.options.some((o) => o.id === id)),
        textAnswer: a.textAnswer?.slice(0, 50) || null,
        isCorrect: graded,
        isSkipped: graded === null,
      },
    ];
  });
  if (!data.length) return 0;
  const res = await prisma.userQuestionAttempt.createMany({ data });
  return res.count;
}
