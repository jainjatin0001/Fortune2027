import type { StudentAnswer } from '@/lib/grading';
import type { SavedAnswer } from '@/lib/sat-practice';

/** Reads { selectedOptionIds, textAnswer } from untrusted JSON. */
export function readAnswer(body: Record<string, unknown>): StudentAnswer {
  const ids = Array.isArray(body.selectedOptionIds) ? body.selectedOptionIds : [];
  return {
    selectedOptionIds: ids.filter((x): x is string => typeof x === 'string').slice(0, 10),
    textAnswer: typeof body.textAnswer === 'string' ? body.textAnswer.slice(0, 50) : undefined,
  };
}

/** Reads `{ answers: [{ questionId, selectedOptionIds?, textAnswer? }] }` from untrusted JSON. */
export function readAnswers(body: unknown): SavedAnswer[] {
  const list = (body as { answers?: unknown } | null)?.answers;
  return (Array.isArray(list) ? list : [])
    .filter((a): a is Record<string, unknown> => !!a && typeof a === 'object' && typeof (a as { questionId?: unknown }).questionId === 'string')
    .map((a) => ({ questionId: a.questionId as string, ...readAnswer(a) }));
}
