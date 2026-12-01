'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RichContent } from '@/components/shared/RichContent';
import { AuthGateLink } from '@/components/site/AuthGateLink';
import { FormError } from '@/components/site/FormError';
import { useAuthPopup } from '@/components/site/useAuthPopup';
import { ROUTES, SAT_PRACTICE, SAT_SECTIONS } from '@/constants';
import { EXAMS } from '@/lib/exams';
import { cn } from '@/lib/utils';
import { skillName, toAnswer, type PracticeSession } from './usePracticeSession';

const T = SAT_PRACTICE.results;
/** Set when a guest asks to save, so the set is saved as soon as they are signed in (popup or redirect). */
const SAVE_FLAG = 'dt-sat-practice-save';

/** Step 3: score, score by skill, next steps, answer review and saving to an account. */
export function PracticeResults({ session }: { session: PracticeSession }) {
  const { state } = session;
  const { questions, reveals } = state;
  const n = questions.length;
  const correct = questions.filter((q) => reveals[q.id]?.isCorrect).length;
  const answered = questions.filter((q) => reveals[q.id]).length;

  // Score by skill, in test order
  const skillOrder = SAT_SECTIONS.flatMap((s) => s.skills.map((k) => k.key));
  const bySkill = skillOrder
    .map((key) => {
      const qs = questions.filter((q) => q.skillKey === key);
      return { key, total: qs.length, correct: qs.filter((q) => reveals[q.id]?.isCorrect).length };
    })
    .filter((s) => s.total > 0);
  const weakest = [...bySkill].sort((a, b) => a.correct / a.total - b.correct / b.total)[0];
  const title = state.skill === 'all' ? SAT_PRACTICE.picker.allSkills(SAT_SECTIONS.find((s) => s.key === state.section)!) : skillName(state.skill);

  return (
    <div className="flex flex-col gap-14 p-5 sm:p-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="kicker m-0">
            {T.kicker} · {title}
          </p>
          <p className="m-0 mt-2 font-heading text-[clamp(72px,9vw,112px)] leading-none lining-nums tabular-nums">
            {correct} <span className="text-neutral-500">/</span> {n}
          </p>
          <p className="m-0 mt-4 text-lg">{T.answered(answered, n)}</p>
        </div>
        <div>
          <p className="kicker m-0 border-b border-divider pb-3 text-[13px] text-neutral-700">{T.bySkill}</p>
          <ul className="m-0 list-none p-0">
            {bySkill.map((s) => (
              <li key={s.key} className="flex items-center gap-4 border-b border-divider py-3 last:border-b-0">
                <span className="min-w-0 flex-1 font-heading text-xl">{skillName(s.key)}</span>
                <span className="h-1.5 w-24 shrink-0 bg-neutral-300 sm:w-40" aria-hidden>
                  <span className="block h-full bg-accent-700" style={{ width: `${(s.correct / s.total) * 100}%` }} />
                </span>
                <span className="w-12 shrink-0 text-right tabular-nums">
                  {s.correct}/{s.total}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section>
        <h3 className="mb-6 mt-0 text-[clamp(28px,3vw,36px)]">{T.nextTitle}</h3>
        <div className="grid gap-5 md:grid-cols-3">
          {weakest && (
            <NextCard kicker={T.again.kicker} title={T.again.title(skillName(weakest.key))} text={T.again.text} highlight>
              <button
                type="button"
                className="link cursor-pointer text-left"
                onClick={() => {
                  const section = SAT_SECTIONS.find((s) => s.skills.some((k) => k.key === weakest.key))!;
                  session.start({ section: section.key, skill: weakest.key });
                }}
              >
                {T.again.cta} <ArrowRight className="inline h-4 w-4" aria-hidden />
              </button>
            </NextCard>
          )}
          <NextCard kicker={T.quiz.kicker} title={T.quiz.title} text={T.quiz.text} outlined>
            <AuthGateLink href={ROUTES.dashboardQuizzes}>{T.quiz.cta}</AuthGateLink>
          </NextCard>
          <NextCard kicker={T.mock.kicker} title={T.mock.title} text={T.mock.text}>
            <AuthGateLink href={EXAMS.sat.mockTestPath}>{T.mock.cta}</AuthGateLink>
          </NextCard>
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="m-0 text-[clamp(28px,3vw,36px)]">{T.reviewTitle}</h3>
          <span className="text-[15px] text-neutral-700">{T.reviewAside}</span>
        </div>
        <ol className="m-0 list-none border-t border-divider p-0">
          {questions.map((q, i) => {
            const r = reveals[q.id];
            const status = !r ? 'skipped' : r.isCorrect ? 'correct' : 'incorrect';
            return (
              <li key={q.id} className="border-b border-divider">
                <button
                  type="button"
                  onClick={() => session.review(i)}
                  className="flex w-full items-center gap-6 px-2 py-4 text-left hover:bg-neutral-100 sm:px-4"
                >
                  <span className="w-6 shrink-0 font-heading text-lg text-neutral-700 tabular-nums">{i + 1}</span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <RichContent html={q.statement} className="line-clamp-2 [&_p]:inline! [&_div]:inline! [&_.katex-display]:m-0! [&_.katex-display]:inline! [&_img]:hidden! [&_table]:hidden!" />
                    <span className="text-sm text-neutral-700">{skillName(q.skillKey)}</span>
                  </span>
                  <span
                    className={cn(
                      'shrink-0 text-[15px] font-semibold',
                      status === 'correct' && 'text-success',
                      status === 'incorrect' && 'text-error',
                      status === 'skipped' && 'text-neutral-700'
                    )}
                  >
                    {T.status[status]}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <SaveBanner session={session} />
    </div>
  );
}

function NextCard({
  kicker,
  title,
  text,
  highlight,
  outlined,
  children,
}: {
  kicker: string;
  title: string;
  text: string;
  highlight?: boolean;
  outlined?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('flex flex-col gap-2 border p-6', highlight ? 'border-accent bg-accent-100' : outlined ? 'border-accent' : 'border-divider')}>
      <p className={cn('m-0 text-[13px] uppercase tracking-[0.12em]', highlight ? 'text-accent-900' : 'text-neutral-700')}>{kicker}</p>
      <p className="m-0 font-heading text-[28px] leading-tight">{title}</p>
      <p className="m-0 mb-3 flex-1 text-[15px]">{text}</p>
      <div>{children}</div>
    </div>
  );
}

/** Saves the set for signed-in students; guests get the sign-up popup and the set saves once they're in. */
function SaveBanner({ session }: { session: PracticeSession }) {
  const { isSignedIn } = useAuth();
  const { openAuth } = useAuthPopup();
  const { state, markSaved, changeSkill } = session;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const save = useCallback(async () => {
    setSaving(true);
    setError(false);
    try {
      const answers = state.questions.map((q) => ({ questionId: q.id, ...toAnswer(state.drafts[q.id]) }));
      const res = await fetch(ROUTES.api.practiceSave, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
        // No automatic retry here: a save that timed out may still have gone through, and a retry would save the set twice
        signal: AbortSignal.timeout(15_000),
      });
      if (!res.ok) throw new Error();
      sessionStorage.removeItem(SAVE_FLAG);
      markSaved();
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  }, [state.questions, state.drafts, markSaved]);

  // Guest asked to save, then signed up or in: save straight away
  useEffect(() => {
    if (!isSignedIn || state.saved) return;
    let pending = false;
    try {
      pending = sessionStorage.getItem(SAVE_FLAG) === '1';
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- save runs once when sign-in completes
    if (pending) save();
  }, [isSignedIn, state.saved, save]);

  const onSave = () => {
    if (isSignedIn) return save();
    try {
      sessionStorage.setItem(SAVE_FLAG, '1');
    } catch {}
    openAuth();
  };

  const S = T.save;
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 border-t border-text pt-8">
      <div role={state.saved ? 'status' : undefined}>
        <p className="m-0 font-heading text-[30px] leading-tight">{state.saved ? S.savedTitle : S.title}</p>
        <p className="m-0 mt-1 text-neutral-700">{state.saved ? S.savedText : S.text}</p>
        {error && <FormError className="mt-3">{S.error}</FormError>}
      </div>
      <div className="flex flex-wrap gap-3">
        {state.saved ? (
          <Button asChild variant="sitePrimary" size="site">
            <Link href={ROUTES.dashboard}>{S.openDashboard}</Link>
          </Button>
        ) : (
          <Button variant="sitePrimary" size="site" onClick={onSave} disabled={saving}>
            {saving ? S.saving : isSignedIn ? S.signedInCta : S.cta}
          </Button>
        )}
        <Button variant="siteSecondary" size="site" onClick={changeSkill}>
          {T.another}
        </Button>
      </div>
    </div>
  );
}
