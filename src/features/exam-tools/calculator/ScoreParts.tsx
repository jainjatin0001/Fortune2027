'use client';

import { useId } from 'react';
import { Input } from '@/components/ui/input';
import { SITE_FIELD_CLASS } from '@/components/site/fieldClass';

/** Labelled number field shared by both calculators. */
export function ScoreField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  step?: number;
  placeholder?: string;
  error?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-[13px] text-neutral-700">
        {label}
      </label>
      <Input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={step}
        placeholder={placeholder ?? `${min}–${max}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={`${SITE_FIELD_CLASS} text-base tabular-nums`}
      />
      {error && (
        <p id={errorId} className="mb-0 mt-1 text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Result panel shared by both calculators: big total plus per-section rows, in an accent-bordered panel. */
export function ScoreResult({
  label,
  total,
  sections,
  footnote,
}: {
  label: string;
  total: string;
  sections: { label: string; value: string; note?: string }[];
  footnote?: string;
}) {
  return (
    <div className="flex flex-col gap-2 self-start border border-accent p-7" aria-live="polite">
      <p className="kicker m-0">{label}</p>
      <p className="m-0 font-heading text-[clamp(56px,7vw,88px)] leading-none tabular-nums">{total}</p>
      <dl className="m-0 mt-3 border-t border-divider">
        {sections.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between gap-3 border-b border-divider py-2.5">
            <dt className="text-[15px] text-neutral-700">
              {s.label}
              {s.note && <span className="block text-xs">{s.note}</span>}
            </dt>
            <dd className="m-0 font-heading text-[22px] tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
      {footnote && <p className="mb-0 mt-2 text-sm text-neutral-700">{footnote}</p>}
    </div>
  );
}

/** Section wrapper with heading for each calculator. */
export function CalculatorCard({ id, title, description, children }: { id: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-24 border-t border-text pt-6">
      <h2 className="m-0 text-[30px]">{title}</h2>
      <p className="mb-6 mt-2 max-w-[720px] text-neutral-700">{description}</p>
      {children}
    </div>
  );
}

/** Parse a field value; returns NaN for empty input. */
export function toNumber(value: string): number {
  return value.trim() === '' ? NaN : Number(value);
}
