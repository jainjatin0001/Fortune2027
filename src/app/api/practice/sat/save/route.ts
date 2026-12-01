import { NextRequest, NextResponse } from 'next/server';
import { getDbUser } from '@/lib/auth';
import { savePracticeSet } from '@/lib/sat-practice';
import { readAnswers } from '../answer-body';

/** POST { answers: [{ questionId, selectedOptionIds?, textAnswer? }] } → saved to the signed-in student's history. */
export async function POST(req: NextRequest) {
  const user = await getDbUser();
  if (!user) return NextResponse.json({ error: 'Sign in to save results' }, { status: 401 });

  const answers = readAnswers(await req.json().catch(() => null));
  if (!answers.length) return NextResponse.json({ error: 'No answers to save' }, { status: 400 });

  try {
    const saved = await savePracticeSet(user.id, answers);
    return NextResponse.json({ saved });
  } catch {
    return NextResponse.json({ error: 'Could not save results' }, { status: 500 });
  }
}
