'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Segmented } from '@/components/site/Segmented';
import { SAT_PRACTICE, SAT_SECTIONS, type SatSectionKey } from '@/constants';
import { cn } from '@/lib/utils';
import type { PracticeSession } from './usePracticeSession';

const T = SAT_PRACTICE.picker;
const SIZE_OPTIONS = SAT_PRACTICE.setSizes.map((n) => ({ value: n, label: n }));
const DIFFICULTY_OPTIONS = SAT_PRACTICE.difficulties.map((d) => ({ value: d.key, label: d.label, title: d.hint }));
const SECTION_OPTIONS = SAT_SECTIONS.map((s) => ({
  value: s.key as SatSectionKey,
  label: (
    <span className="flex flex-col py-0.5">
      <span className="font-heading text-xl leading-tight">{s.name}</span>
      <span className="hidden text-xs text-neutral-700 sm:block">{T.sectionMeta(s)}</span>
    </span>
  ),
}));

/** Radio dot (the real input stays visually hidden but focusable). */
function Dot({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={cn('mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border', on ? 'border-accent-700' : 'border-neutral-400')}
    >
      {on && <span className="h-2 w-2 rounded-full bg-accent-700" />}
    </span>
  );
}

/** Step 1, in one screen: section + skill on the left; difficulty, set size and Start on the right. */
export function SkillPicker({ session }: { session: PracticeSession }) {
  const { section: sectionKey, skill, difficulty, count } = session.state;
  const section = SAT_SECTIONS.find((s) => s.key === sectionKey)!;
  const level = SAT_PRACTICE.difficulties.find((d) => d.key === difficulty)!;
  const minutes = Math.round(count * SAT_PRACTICE.minutesPerQuestion);

  const rows = [
    { key: 'all', name: T.allSkills(section), covers: T.allSkillsText },
    ...section.skills.map((k) => ({ key: k.key, name: k.name, covers: k.covers })),
  ];
  const chosen = rows.find((r) => r.key === skill) ?? rows[0];

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col gap-6 p-5 sm:p-8">
        <Segmented
          name="sat-section"
          legend={T.sectionTitle}
          fill
          options={SECTION_OPTIONS}
          value={sectionKey}
          onChange={(s) => session.configure({ section: s, skill: 'all' })}
        />

        <fieldset className="m-0 min-w-0 border-0 p-0">
          <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3">
            <legend className="float-left p-0 text-[13px] text-neutral-700">{T.skillTitle}</legend>
            <span className="text-[13px] text-neutral-700">{T.skillAside}</span>
          </div>
          <div className="clear-both grid gap-2 sm:grid-cols-2">
            {rows.map((r, i) => {
              const on = r.key === chosen.key;
              return (
                <label
                  key={r.key}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 border px-4 py-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                    i === 0 && 'sm:col-span-2',
                    on ? 'border-accent bg-accent-100' : 'border-divider hover:bg-neutral-100'
                  )}
                >
                  <input
                    type="radio"
                    name="sat-skill"
                    value={r.key}
                    checked={on}
                    onChange={() => session.configure({ skill: r.key })}
                    className="sr-only"
                  />
                  <Dot on={on} />
                  <span className="flex min-w-0 flex-col">
                    <span className="font-heading text-xl leading-snug">{r.name}</span>
                    <span className="hidden text-sm text-neutral-700 sm:line-clamp-2">{r.covers}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="flex flex-col gap-5 border-t border-divider bg-neutral-100 p-5 sm:p-8 lg:border-l lg:border-t-0">
        <div>
          <Segmented
            name="sat-difficulty"
            legend={T.difficultyTitle}
            fill
            size="sm"
            options={DIFFICULTY_OPTIONS}
            value={difficulty}
            onChange={(d) => session.configure({ difficulty: d })}
          />
          <p className="m-0 mt-1.5 text-[13px] text-neutral-700">{level.hint}</p>
        </div>
        <Segmented
          name="sat-count"
          legend={T.sizeTitle}
          fill
          size="sm"
          options={SIZE_OPTIONS}
          value={count}
          onChange={(n) => session.configure({ count: n })}
        />

        <div className="mt-auto flex flex-col gap-4 border-t border-divider pt-5">
          <div>
            <p className="m-0 text-[13px] uppercase tracking-[0.12em] text-accent-900">{T.setKicker}</p>
            <p className="m-0 mt-1 font-heading text-2xl leading-tight">{chosen.name}</p>
            <p className="m-0 mt-1 text-sm text-neutral-700">{T.setMeta(count, level.label.toLowerCase(), minutes)}</p>
          </div>
          <Button variant="sitePrimary" size="siteLg" className="w-full" onClick={() => session.start()}>
            {T.start} <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </aside>
    </div>
  );
}
