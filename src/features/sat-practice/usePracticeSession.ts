'use client';

import { useCallback, useEffect, useState } from 'react';
import { ROUTES, SAT_PRACTICE, SAT_SECTIONS, type SatSectionKey } from '@/constants';
import { isAnswered, type StudentAnswer } from '@/lib/grading';
import type { PracticeDifficulty, PracticeQuestion, PracticeReveal } from '@/lib/sat-practice';

export type Phase = 'choose' | 'answer' | 'results';
export type Draft = { selected: string[]; text: string };

/** What the student picked in step 1. */
export type PracticeConfig = {
  section: SatSectionKey;
  skill: string; // skill key or 'all'
  difficulty: PracticeDifficulty;
  count: number;
};

export type PracticeState = PracticeConfig & {
  phase: Phase;
  questions: PracticeQuestion[];
  current: number;
  drafts: Record<string, Draft>;
  reveals: Record<string, PracticeReveal>;
  marked: string[];
  /** Opened a question from the results list. */
  reviewing: boolean;
  /** This set is already in the student's account history. */
  saved: boolean;
};

const STORAGE_KEY = 'dt-sat-practice';
/** Give up on a request after this long and try once more; a stalled connection then recovers by itself. */
const REQUEST_TIMEOUT_MS = 10_000;

/** fetch → JSON with a timeout and one automatic retry on timeout, network error or 5xx. */
export async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { cache: 'no-store', ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
      if (res.status >= 500) throw new Error(`HTTP ${res.status}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { final: true });
      return data as T;
    } catch (e) {
      lastError = e;
      if ((e as { final?: boolean }).final) break;
    }
  }
  throw lastError;
}

const postJson = <T,>(url: string, body: unknown) =>
  requestJson<T>(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const EMPTY_DRAFT: Draft = { selected: [], text: '' };

const initial = (): PracticeState => ({
  phase: 'choose',
  section: 'math',
  skill: 'all',
  difficulty: 'mixed',
  count: SAT_PRACTICE.defaultSetSize,
  questions: [],
  current: 0,
  drafts: {},
  reveals: {},
  marked: [],
  reviewing: false,
  saved: false,
});

export const toAnswer = (d: Draft | undefined): StudentAnswer =>
  d?.text.trim() ? { selectedOptionIds: [], textAnswer: d.text } : { selectedOptionIds: d?.selected ?? [] };

export const skillName = (key: string) =>
  SAT_SECTIONS.flatMap((s) => s.skills).find((k) => k.key === key)?.name ?? key;

/**
 * Everything the free practice flow needs: choosing, loading a set, checking answers,
 * marking, and the results. The set lives in sessionStorage so a refresh or the sign-up
 * redirect brings the student back to where they were.
 */
export function usePracticeSession() {
  const [state, setState] = useState<PracticeState>(initial);
  const [restored, setRestored] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [finishing, setFinishing] = useState(false);
  /** 'check' = a single Check answer failed; 'finish' = checking the rest of the set on Finish failed. */
  const [error, setError] = useState<'load' | 'check' | 'finish' | null>(null);

  // Restore once on mount, then mirror every change. A ?section=&skill= link (from a lesson's
  // "Practise this skill") wins over the saved set and opens step 1 with that skill chosen.
  useEffect(() => {
    let next: PracticeState | null = null;
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) next = { ...initial(), ...JSON.parse(saved) };
    } catch {}
    const params = new URLSearchParams(window.location.search);
    const section = SAT_SECTIONS.find((s) => s.key === params.get('section'));
    const skill = params.get('skill');
    if (section && (skill === 'all' || section.skills.some((k) => k.key === skill))) {
      next = { ...(next ?? initial()), section: section.key as SatSectionKey, skill: skill!, phase: 'choose', reviewing: false };
      // Drop the params so a refresh doesn't reset a set started from here
      window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from browser storage / URL
    if (next) setState(next);
    setRestored(true);
  }, []);
  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state, restored]);

  const patch = useCallback((p: Partial<PracticeState>) => setState((s) => ({ ...s, ...p })), []);

  const configure = useCallback((c: Partial<PracticeConfig>) => patch(c), [patch]);

  /** Loads a fresh set for the current choices, or for `override` (e.g. "practise your weakest skill again"). */
  const start = useCallback(
    async (override: Partial<PracticeConfig> = {}) => {
      const c = { section: state.section, skill: state.skill, difficulty: state.difficulty, count: state.count, ...override };
      setLoading(true);
      setError(null);
      patch({ ...c, phase: 'answer', questions: [], current: 0, drafts: {}, reveals: {}, marked: [], reviewing: false, saved: false });
      try {
        const qs = new URLSearchParams({ section: c.section, skill: c.skill, difficulty: c.difficulty, count: String(c.count) });
        const data = await requestJson<{ questions?: PracticeQuestion[] }>(`${ROUTES.api.practiceSet}?${qs}`);
        if (!data.questions?.length) throw new Error();
        patch({ questions: data.questions });
      } catch {
        setError('load');
      } finally {
        setLoading(false);
      }
    },
    [patch, state.section, state.skill, state.difficulty, state.count]
  );

  const q = state.questions[state.current];
  const draft = (q && state.drafts[q.id]) || EMPTY_DRAFT;
  const reveal = q ? state.reveals[q.id] : undefined;

  const setDraft = useCallback(
    (d: Partial<Draft>) =>
      setState((s) => {
        const id = s.questions[s.current]?.id;
        if (!id || s.reveals[id]) return s;
        return { ...s, drafts: { ...s.drafts, [id]: { ...(s.drafts[id] ?? EMPTY_DRAFT), ...d } } };
      }),
    []
  );

  /** Grades answered questions in one request; returns their reveals by question id. */
  async function checkMany(items: { question: PracticeQuestion; draft: Draft | undefined }[]) {
    const answers = items
      .map(({ question, draft: d }) => ({ questionId: question.id, ...toAnswer(d) }))
      .filter((a) => isAnswered(a));
    if (!answers.length) return {};
    const data = await postJson<{ reveals: Record<string, PracticeReveal> }>(ROUTES.api.practiceCheck, { answers });
    return data.reveals ?? {};
  }

  const check = useCallback(async () => {
    if (!q || reveal || checking || finishing) return;
    setChecking(true);
    setError(null);
    try {
      const found = await checkMany([{ question: q, draft: state.drafts[q.id] }]);
      setState((s) => ({ ...s, reveals: { ...s.reveals, ...found } }));
    } catch {
      setError('check');
    } finally {
      setChecking(false);
    }
  }, [q, reveal, checking, finishing, state.drafts]);

  /** Checks every answered-but-unchecked question in one request, then shows the results. */
  const finish = useCallback(async () => {
    if (checking || finishing) return;
    setFinishing(true);
    setError(null);
    try {
      const pending = state.questions.filter((x) => !state.reveals[x.id]).map((x) => ({ question: x, draft: state.drafts[x.id] }));
      const found = await checkMany(pending);
      setState((s) => ({ ...s, reveals: { ...s.reveals, ...found }, phase: 'results', reviewing: false }));
    } catch {
      setError('finish');
    } finally {
      setFinishing(false);
    }
  }, [checking, finishing, state.questions, state.reveals, state.drafts]);

  const goTo = useCallback((i: number) => patch({ current: i }), [patch]);
  const review = useCallback((i: number) => patch({ current: i, phase: 'answer', reviewing: true }), [patch]);
  const backToResults = useCallback(() => patch({ phase: 'results', reviewing: false }), [patch]);
  const changeSkill = useCallback(() => patch({ phase: 'choose', reviewing: false }), [patch]);
  const markSaved = useCallback(() => patch({ saved: true }), [patch]);
  const toggleMark = useCallback(
    () =>
      setState((s) => {
        const id = s.questions[s.current]?.id;
        if (!id) return s;
        return { ...s, marked: s.marked.includes(id) ? s.marked.filter((m) => m !== id) : [...s.marked, id] };
      }),
    []
  );

  return {
    state,
    q,
    draft,
    reveal,
    loading,
    checking,
    finishing,
    error,
    configure,
    start,
    setDraft,
    check,
    finish,
    goTo,
    review,
    backToResults,
    changeSkill,
    toggleMark,
    markSaved,
  };
}

export type PracticeSession = ReturnType<typeof usePracticeSession>;
