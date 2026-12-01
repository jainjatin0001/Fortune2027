import { NextRequest, NextResponse } from 'next/server';
import { drawPracticeSet, parseSelection } from '@/lib/sat-practice';

/** GET ?section=math&skill=algebra|all&difficulty=mixed|easy|medium|hard&count=10 → a random practice set, without answers. Public. */
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const selection = parseSelection({ section: p.get('section'), skill: p.get('skill'), difficulty: p.get('difficulty'), count: p.get('count') });
  if (!selection) return NextResponse.json({ error: 'Unknown section, skill, difficulty or set size' }, { status: 400 });
  try {
    const questions = await drawPracticeSet(selection);
    return NextResponse.json({ questions }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'Could not load questions' }, { status: 500 });
  }
}
