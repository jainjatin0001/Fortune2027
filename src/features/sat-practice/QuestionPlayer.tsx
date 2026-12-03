'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Calculator, ChevronDown, Flag, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RichContent, usePreloadImages } from '@/components/shared/RichContent';
import { DesmosCalculator } from '@/components/shared/DesmosCalculator';
import { FormError } from '@/components/site/FormError';
import { SITE_FIELD_CLASS } from '@/components/site/fieldClass';
import { SAT_PRACTICE, SAT_SECTIONS } from '@/constants';
import { isTypedQuestion } from '@/lib/grading';
import { cn } from '@/lib/utils';
import { skillName, type PracticeSession } from './usePracticeSession';

const T = SAT_PRACTICE.player;
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const DIFFICULTY: Record<string, string> = { EASY: 'Easy', MEDIUM: 'Medium', HARD: 'Hard', EXPERT: 'Hard' };
const DESMOS_KEY = process.env.NEXT_PUBLIC_DESMOS_API_KEY;

/** Step 2: one question at a time, check → explanation, with the set navigator in the side panel. */
export function QuestionPlayer({ session }: { session: PracticeSession }) {
  const { state, q, draft, reveal, loading, checking, finishing, error } = session;
  const busy = checking || finishing;
  const [calcOpen, setCalcOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useKeepQuestionInView(root, state.current);
  usePreloadImages(state.questions.flatMap((x) => [x.statement, x.passage, ...x.options.map((o) => o.content)]));

  if (loading || (!q && !error)) {
    return (
      <p role="status" className="m-0 flex items-center gap-3 p-10 text-neutral-700">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {T.loading}
      </p>
    );
  }
  if (!q) {
    return (
      <div className="flex flex-col items-start gap-4 p-10">
        <FormError>{T.loadError}</FormError>
        <Button variant="sitePrimary" size="site" onClick={() => session.start()}>
          {T.retry}
        </Button>
      </div>
    );
  }

  const section = SAT_SECTIONS.find((s) => s.key === state.section)!;
  const n = state.questions.length;
  const i = state.current;
  const typed = isTypedQuestion(q.questionType);
  const marked = state.marked.includes(q.id);
  const canCheck = !reveal && !busy && (typed ? draft.text.trim() !== '' : draft.selected.length > 0);
  const checked = Object.keys(state.reveals).length;
  const correct = Object.values(state.reveals).filter((r) => r.isCorrect).length;
  const tip = section.skills.find((k) => k.key === q.skillKey)?.tip;
  const last = i === n - 1;
  const short = n < state.count && !state.reviewing;
  const level = SAT_PRACTICE.difficulties.find((d) => d.key === state.difficulty)!;
  const cell = n > 10 ? 'h-9 w-9 text-base' : 'h-10 w-10 text-lg';

  const optionState = (id: string) => {
    if (!reveal) return draft.selected.includes(id) ? 'selected' : 'idle';
    if (reveal.correctOptionIds.includes(id)) return 'correct';
    return draft.selected.includes(id) ? 'wrong' : 'idle';
  };

  return (
    <div ref={root} className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
      {/* Question. A steady minimum height keeps the box (and Check / Next) from jumping between short and long questions. */}
      <div className="flex min-h-[min(640px,calc(100svh-160px))] min-w-0 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="tag tag-neutral">{section.name}</span>
            <span className="font-heading text-xl">{skillName(q.skillKey)}</span>
            <span className="tag tag-outline">{DIFFICULTY[q.difficulty]}</span>
          </div>
          <div className="flex items-center gap-5 text-[15px]">
            <span className="tabular-nums text-neutral-700">{T.questionOf(i + 1, n)}</span>
            <button
              type="button"
              aria-pressed={marked}
              onClick={session.toggleMark}
              className={cn('flex items-center gap-1.5 hover:text-accent-700', marked && 'text-accent-700')}
            >
              <Flag className={cn('h-4 w-4', marked && 'fill-current')} aria-hidden />
              {marked ? T.unmark : T.mark}
            </button>
          </div>
        </div>
        <div className="h-1 bg-neutral-300" aria-hidden>
          <div className="h-full bg-accent-700 transition-[width]" style={{ width: `${((i + 1) / n) * 100}%` }} />
        </div>

        <div className="flex flex-1 flex-col gap-5 px-5 py-6 sm:px-8">
          {q.passage && <RichContent html={q.passage} className="border-l-2 border-divider pl-5" />}
          <RichContent html={q.statement} className="text-[17px]" />

          {typed ? (
            <div className="max-w-xs">
              <label htmlFor={`ans-${q.id}`} className="mb-1.5 block text-[13px] text-neutral-700">
                {T.answerLabel}
              </label>
              <Input
                id={`ans-${q.id}`}
                inputMode="decimal"
                autoComplete="off"
                value={draft.text}
                disabled={!!reveal}
                onChange={(e) => session.setDraft({ text: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && canCheck && session.check()}
                className={cn(SITE_FIELD_CLASS, reveal && (reveal.isCorrect ? 'border-success' : 'border-error'))}
              />
            </div>
          ) : (
            <div role="radiogroup" aria-label="Answer choices" className="flex flex-col gap-2">
              {q.options.map((o, k) => {
                const st = optionState(o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    role="radio"
                    aria-checked={draft.selected.includes(o.id)}
                    disabled={!!reveal}
                    onClick={() => session.setDraft({ selected: [o.id] })}
                    className={cn(
                      'flex w-full items-center gap-4 border px-4 py-2.5 text-left transition-colors disabled:cursor-default',
                      st === 'idle' && 'border-divider enabled:hover:bg-neutral-100',
                      st === 'selected' && 'border-accent bg-accent-100',
                      st === 'correct' && 'border-success bg-success-bg',
                      st === 'wrong' && 'border-error bg-error-bg'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-heading text-lg',
                        st === 'selected' ? 'border-accent-700 bg-accent-700 text-neutral-100' : 'border-neutral-400'
                      )}
                    >
                      {LETTERS[k]}
                    </span>
                    <RichContent as="span" html={o.content} className="min-w-0 flex-1" />
                  </button>
                );
              })}
            </div>
          )}

          {error === 'check' && <FormError>{T.checkError}</FormError>}
          {error === 'finish' && <FormError>{T.finishError}</FormError>}

          {reveal ? (
            <div role="status" className={cn('border-l-2 p-4 sm:p-5', reveal.isCorrect ? 'border-success bg-success-bg' : 'border-error bg-error-bg')}>
              <p className={cn('m-0 font-heading text-2xl', reveal.isCorrect ? 'text-success' : 'text-error-text')}>
                {reveal.isCorrect ? T.correct : T.incorrect}
                {!reveal.isCorrect && (
                  <span className="ml-2 text-lg text-text">
                    {T.correctAnswer}{' '}
                    {typed
                      ? reveal.acceptedAnswers.join(' or ')
                      : q.options.flatMap((o, k) => (reveal.correctOptionIds.includes(o.id) ? [LETTERS[k]] : [])).join(', ')}
                  </span>
                )}
              </p>
              {reveal.explanation && (
                <div className="mt-3">
                  <p className="m-0 mb-1 text-[13px] uppercase tracking-[0.12em] text-neutral-700">{T.explanation}</p>
                  <RichContent html={reveal.explanation} />
                </div>
              )}
            </div>
          ) : (
            <p className="m-0 text-[15px] text-neutral-700">{typed ? T.typePrompt : T.choosePrompt}</p>
          )}

          {/* Pinned to the bottom of the box (same spot every question); sticks to the screen bottom on long questions */}
          <div className="sticky bottom-0 z-10 -mx-5 -mb-6 mt-auto flex items-center justify-between gap-2 border-t border-divider bg-bg px-5 py-3 sm:-mx-8 sm:gap-3 sm:px-8">
            <Button variant="siteGhost" size="site" className="px-3 sm:px-6" disabled={i === 0} onClick={() => session.goTo(i - 1)}>
              <ArrowLeft className="h-4 w-4" aria-hidden /> <span className="sr-only sm:not-sr-only">{T.previous}</span>
            </Button>
            {reveal ? (
              last ? (
                state.reviewing ? null : (
                  <Button variant="sitePrimary" size="site" onClick={session.finish} disabled={busy} aria-busy={finishing}>
                    {finishing ? <FinishingLabel /> : <>{T.lastNext} <ArrowRight className="h-4 w-4" aria-hidden /></>}
                  </Button>
                )
              ) : (
                <Button variant="sitePrimary" size="site" onClick={() => session.goTo(i + 1)}>
                  {T.next} <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              )
            ) : (
              <div className="flex gap-2 sm:gap-3">
                {!last && (
                  <Button variant="siteGhost" size="site" className="px-3 sm:px-6" onClick={() => session.goTo(i + 1)}>
                    <span className="sr-only sm:not-sr-only">{T.next}</span> <ArrowRight className="h-4 w-4 sm:hidden" aria-hidden />
                  </Button>
                )}
                <Button variant="sitePrimary" size="site" disabled={!canCheck} onClick={session.check}>
                  {checking ? T.checking : T.check}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Side panel: sticks beside long passages so the set grid and Finish stay in reach */}
      <aside className="border-t border-divider bg-neutral-100 lg:border-l lg:border-t-0">
        <div className="flex flex-col gap-5 p-5 sm:p-6 lg:sticky lg:top-20">
          <div>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <p className="kicker m-0 text-[13px] text-neutral-700">{T.setLabel}</p>
              <p className="m-0 text-[15px]">
                <span className="text-neutral-700">{T.scoreLabel}</span>{' '}
                <span className="font-heading text-xl lining-nums tabular-nums">{checked ? `${correct} / ${checked}` : '—'}</span>
              </p>
            </div>
            <ol className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {state.questions.map((x, k) => {
                const r = state.reveals[x.id];
                const d = state.drafts[x.id];
                // Answered but not checked yet: its own colour, so the student sees what's done vs skipped
                const answered = !r && !!d && (d.selected.length > 0 || d.text.trim() !== '');
                return (
                  <li key={x.id}>
                    <button
                      type="button"
                      onClick={() => session.goTo(k)}
                      aria-current={k === i ? 'step' : undefined}
                      aria-label={`Question ${k + 1}${r ? (r.isCorrect ? ', correct' : ', incorrect') : answered ? ', answered' : ''}${state.marked.includes(x.id) ? ', marked' : ''}`}
                      className={cn(
                        'relative flex items-center justify-center border font-heading lining-nums tabular-nums',
                        cell,
                        r?.isCorrect && 'border-success bg-success text-neutral-100',
                        r && !r.isCorrect && 'border-error bg-error text-neutral-100',
                        answered && 'border-accent-700 bg-accent-700 text-neutral-100',
                        !r && !answered && (k === i ? 'border-accent bg-accent-100' : 'border-divider hover:bg-bg'),
                        (r || answered) && k === i && 'outline-2 outline-offset-2 outline-accent'
                      )}
                    >
                      {k + 1}
                      {state.marked.includes(x.id) && <Flag className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 fill-accent-700 text-accent-700" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ol>
            <ul className="m-0 mt-3 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-xs text-neutral-700">
              <li className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-accent-700" aria-hidden />{T.legend.answered}</li>
              <li className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-success" aria-hidden />{T.legend.correct}</li>
              <li className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-error" aria-hidden />{T.legend.incorrect}</li>
              <li className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 border border-accent bg-accent-100" aria-hidden />{T.legend.current}</li>
              <li className="flex items-center gap-1.5"><Flag className="h-2.5 w-2.5 fill-accent-700 text-accent-700" aria-hidden />{T.legend.marked}</li>
            </ul>
            {short && <p className="m-0 mt-3 text-[13px] text-neutral-700">{T.shortSet(n, state.count, level.label)}</p>}
          </div>

          {tip && (
            <details className="group border-t border-divider pt-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-lg [&::-webkit-details-marker]:hidden">
                {T.tipShow}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="m-0 mt-2 text-[15px]">{tip}</p>
            </details>
          )}

          <div className="flex flex-col gap-2 border-t border-divider pt-4">
            {state.section === 'math' && DESMOS_KEY && (
              <Button variant="siteGhost" size="site" onClick={() => setCalcOpen(true)}>
                <Calculator className="h-4 w-4" aria-hidden /> {T.calculator}
              </Button>
            )}
            {state.reviewing ? (
              <Button variant="siteSecondary" size="site" onClick={session.backToResults}>
                <ArrowLeft className="h-4 w-4" aria-hidden /> {SAT_PRACTICE.stepper[2]}
              </Button>
            ) : (
              <>
                <Button variant="siteSecondary" size="site" onClick={session.finish} disabled={busy} aria-busy={finishing}>
                  {finishing ? <FinishingLabel /> : T.finish}
                </Button>
                <Button variant="siteGhost" size="site" onClick={session.changeSkill}>
                  {T.changeSkill}
                </Button>
              </>
            )}
          </div>
        </div>
      </aside>

      {calcOpen && DESMOS_KEY && (
        <div className="pointer-events-none fixed inset-0 z-[300] [&>*]:pointer-events-auto">
          <DesmosCalculator apiKey={DESMOS_KEY} onClose={() => setCalcOpen(false)} />
        </div>
      )}
    </div>
  );
}

/**
 * Moving to another question: if the student has scrolled past the top of the question, bring it back into view
 * (below the sticky header) so the new question starts at its first line. Does nothing when the top is already visible.
 */
function useKeepQuestionInView(root: React.RefObject<HTMLDivElement | null>, current: number) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = root.current;
    if (!el) return;
    const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
    const top = el.getBoundingClientRect().top;
    if (top >= nav) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: window.scrollY + top - nav - 12, behavior: reduce ? 'auto' : 'smooth' });
  }, [root, current]);
}

function FinishingLabel() {
  return (
    <>
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {T.finishing}
    </>
  );
}
