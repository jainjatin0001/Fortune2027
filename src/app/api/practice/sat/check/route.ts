import { NextRequest, NextResponse } from 'next/server';
import { checkPracticeAnswers } from '@/lib/sat-practice';
import { readAnswers } from '../answer-body';

/**
 * POST { answers: [{ questionId, selectedOptionIds?, textAnswer? }] } → { reveals: { [questionId]: reveal } }.
 * One answer for "Check answer", the rest of the set on "Finish". Public.
 */
export async function POST(req: NextRequest) {
  const answers = readAnswers(await req.json().catch(() => null));
  if (!answers.length) return NextResponse.json({ error: 'No answers to check' }, { status: 400 });
  try {
    const reveals = await checkPracticeAnswers(answers);
    if (!Object.keys(reveals).length) return NextResponse.json({ error: 'Question not found' }, { status: 404 });
    return NextResponse.json({ reveals });
  } catch {
    return NextResponse.json({ error: 'Could not check the answers' }, { status: 500 });
  }
}
