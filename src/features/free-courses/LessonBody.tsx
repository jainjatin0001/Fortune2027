import { Calculator, Check, ChevronDown, Info, Lightbulb, X } from 'lucide-react';
import { MathBlock, MathText } from '@/components/site/MathText';
import { FREE_COURSES_COPY } from '@/constants';
import type { Block, Lesson } from '@/content/sat-free-courses';
import { Bars, BoxPlot, DotPlot, Figure, Graph, NumberLine } from './visuals';

const CALLOUT = {
  tip: { Icon: Lightbulb, cls: 'border-accent bg-accent-100' },
  desmos: { Icon: Calculator, cls: 'border-success bg-success-bg' },
  note: { Icon: Info, cls: 'border-divider bg-neutral-100' },
} as const;

const T = FREE_COURSES_COPY.lesson;
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

/** One content block from a lesson file. */
function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return <MathText as="p" text={block.text} className="m-0" />;
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List className="m-0 flex flex-col gap-2 pl-6">
          {block.items.map((item) => (
            <li key={item}>
              <MathText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case 'math':
      return <MathBlock tex={block.tex} className="py-1" />;
    case 'rule':
      return (
        <aside className="border-l-2 border-accent bg-accent-100 px-5 py-4">
          <p className="m-0 font-heading text-xl">{block.title}</p>
          <MathText as="p" text={block.text} className="m-0 mt-1" />
        </aside>
      );
    case 'callout': {
      const { Icon, cls } = CALLOUT[block.tone];
      return (
        <aside className={`flex gap-3 border-l-2 px-5 py-4 ${cls}`}>
          <Icon className="mt-1 h-5 w-5 shrink-0 text-text" aria-hidden />
          <div>
            <p className="m-0 font-heading text-xl">{block.title}</p>
            <MathText as="p" text={block.text} className="m-0 mt-1" />
          </div>
        </aside>
      );
    }
    case 'compare':
      return (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {block.rows.map((r, i) => (
            <li key={i} className="flex flex-col gap-2 border border-divider p-4">
              <p className="m-0 flex gap-2.5 text-neutral-700 [&_strong]:bg-error-bg [&_strong]:px-px [&_strong]:text-error-text">
                <X className="mt-1 h-4 w-4 shrink-0 text-error" aria-label="Incorrect" />
                <MathText text={r.wrong} />
              </p>
              <p className="m-0 flex gap-2.5 [&_strong]:bg-accent-100 [&_strong]:px-px [&_strong]:text-accent-900">
                <Check className="mt-1 h-4 w-4 shrink-0 text-success" aria-label="Correct" />
                <MathText text={r.right} />
              </p>
              {r.why && <MathText as="p" text={r.why} className="m-0 pl-[26px] text-[15px] text-neutral-700" />}
            </li>
          ))}
        </ul>
      );
    case 'graph':
      return <Graph block={block} />;
    case 'numberLine':
      return <NumberLine block={block} />;
    case 'figure':
      return <Figure block={block} />;
    case 'bars':
      return <Bars block={block} />;
    case 'dotPlot':
      return <DotPlot block={block} />;
    case 'boxPlot':
      return <BoxPlot block={block} />;
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="data-table min-w-[520px]">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/** Reading passage in a test-like box; blank lines start new paragraphs. */
function Passage({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-3 border-l-2 border-accent bg-bg px-5 py-4 font-heading text-[19px] leading-relaxed">
      {text.split(/\n\s*\n/).map((para, i) => (
        <MathText key={i} as="p" text={para} className="m-0" />
      ))}
    </div>
  );
}

/** Collapsible "Show solution / Show answer" panel (works without JavaScript). */
function Reveal({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="group border-t border-divider pt-3">
      <summary className="flex cursor-pointer list-none items-center gap-2 font-heading text-lg text-accent-700 [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-3 flex flex-col gap-3">{children}</div>
    </details>
  );
}

function Choices({ choices }: { choices: string[] }) {
  return (
    <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
      {choices.map((c, i) => (
        <li key={c} className="flex items-baseline gap-3 border border-divider px-3 py-2">
          <span className="font-heading text-lg text-neutral-700">{LETTERS[i]}</span>
          <MathText text={c} />
        </li>
      ))}
    </ol>
  );
}

const sectionTitle = 'm-0 font-heading text-[clamp(26px,3vw,34px)] font-normal';

/** The teaching part of a lesson page: goals, sections, worked examples, traps and the quick check. */
export function LessonBody({ lesson }: { lesson: Lesson }) {
  return (
    <div className="flex flex-col gap-12 text-[17px] leading-relaxed">
      <section aria-labelledby="goals" className="border border-divider bg-neutral-100 p-6">
        <h2 id="goals" className="kicker m-0 text-[13px]">
          {T.goals}
        </h2>
        <ul className="m-0 mt-3 flex flex-col gap-1.5 pl-5">
          {lesson.goals.map((g) => (
            <li key={g}>
              <MathText text={g} />
            </li>
          ))}
        </ul>
      </section>

      {lesson.sections.map((s) => (
        <section key={s.heading} className="flex flex-col gap-4">
          <h2 className={sectionTitle}>{s.heading}</h2>
          {s.blocks.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </section>
      ))}

      <section className="flex flex-col gap-5">
        <h2 className={sectionTitle}>{T.examples}</h2>
        {lesson.examples.map((ex, i) => (
          <article key={i} className="flex flex-col gap-3 border border-divider p-5 sm:p-6">
            <p className="kicker m-0 text-[12px]">{T.example(i + 1)}</p>
            {ex.passage && <Passage text={ex.passage} />}
            <MathText as="p" text={ex.prompt} className="m-0" />
            {ex.visual && <BlockView block={ex.visual} />}
            {ex.choices && <Choices choices={ex.choices} />}
            <Reveal label={T.showSolution}>
              <ol className="m-0 flex flex-col gap-2 pl-6">
                {ex.steps.map((s) => (
                  <li key={s}>
                    <MathText text={s} />
                  </li>
                ))}
              </ol>
              <p className="m-0">
                <strong>{T.answer}:</strong> <MathText text={ex.answer} />
              </p>
            </Reveal>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={sectionTitle}>{T.traps}</h2>
        <ul className="m-0 flex flex-col gap-2 border-l-2 border-error pl-5 [&>li]:list-none">
          {lesson.traps.map((t) => (
            <li key={t}>
              <MathText text={t} />
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className={sectionTitle}>{T.quickCheck}</h2>
        {lesson.quickCheck.map((q, i) => (
          <article key={i} className="flex flex-col gap-3 border border-divider bg-neutral-100 p-5 sm:p-6">
            <p className="kicker m-0 text-[12px]">{T.question(i + 1)}</p>
            {q.passage && <Passage text={q.passage} />}
            <MathText as="p" text={q.question} className="m-0" />
            {q.visual && <BlockView block={q.visual} />}
            {q.choices && <Choices choices={q.choices} />}
            <Reveal label={T.showAnswer}>
              <p className="m-0">
                <strong>{T.answer}:</strong> <MathText text={q.answer} />
              </p>
              <MathText as="p" text={q.why} className="m-0 text-neutral-700" />
            </Reveal>
          </article>
        ))}
      </section>
    </div>
  );
}
