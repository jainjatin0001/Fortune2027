import { MathText } from '@/components/site/MathText';
import type { BarsBlock, BoxPlotBlock, DotPlotBlock, FigureBlock, GraphBlock, Ink, NumberLineBlock } from '@/content/sat-free-courses';

/**
 * Lesson visuals drawn as inline SVG on the server: coordinate graphs, number lines and geometry
 * figures. Colours come from the site theme tokens, so drawings match the page in light and dark.
 */

const INK: Record<Ink, string> = {
  accent: 'var(--color-accent-700)',
  ink: 'var(--color-text)',
  muted: 'var(--color-neutral-500)',
  good: 'var(--color-success)',
  bad: 'var(--color-error)',
};
const ink = (i?: Ink, fallback: Ink = 'accent') => INK[i ?? fallback];
const DASH = '6 5';
/** Text sits on a halo in the page colour so it stays readable where it crosses a line or grid. */
const HALO = { paintOrder: 'stroke' as const, stroke: 'var(--color-bg)', strokeWidth: 4, strokeLinejoin: 'round' as const };
const LABEL = { fontSize: 16, fill: 'var(--color-text)', fontStyle: 'italic' as const, fontFamily: 'var(--font-heading, serif)', ...HALO };

function Frame({ caption, children, maxWidth }: { caption?: string; children: React.ReactNode; maxWidth?: number }) {
  return (
    <figure className="m-0 flex flex-col items-center gap-3">
      <div className="w-full border border-divider bg-bg p-3" style={{ maxWidth: maxWidth ?? 560 }}>
        {children}
      </div>
      {caption && <MathText as="div" text={caption} className="max-w-[560px] text-center text-[15px] text-neutral-700" />}
    </figure>
  );
}

const plainCaption = (c?: string) => (c ? c.replace(/\$|\*\*|\\[a-z]+/g, '') : undefined);

/* ---------------- Coordinate graph ---------------- */

export function Graph({ block }: { block: GraphBlock }) {
  const [x0, x1] = block.x;
  const [y0, y1] = block.y;
  const W = 560;
  const H = Math.round(Math.min(520, Math.max(260, ((y1 - y0) / (x1 - x0)) * W)));
  const pad = 28;
  const sx = (x: number) => pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad);
  const sy = (y: number) => pad + ((y1 - y) / (y1 - y0)) * (H - 2 * pad);
  const [stepX, stepY] = Array.isArray(block.step) ? block.step : [block.step ?? 1, block.step ?? 1];
  const auto = (range: number, st: number) => (range / st > 14 ? 2 : 1);
  const [everyX, everyY] = Array.isArray(block.labelEvery)
    ? block.labelEvery
    : [block.labelEvery ?? auto(x1 - x0, stepX), block.labelEvery ?? auto(y1 - y0, stepY)];
  const clipId = `g${Math.abs(hash(JSON.stringify([block.x, block.y, block.caption ?? ''])))}`;

  const ticks = (a: number, b: number, st: number) => {
    const out: number[] = [];
    for (let v = Math.ceil(a / st) * st; v <= b + 1e-9; v += st) out.push(Math.round(v * 1000) / 1000);
    return out;
  };
  const xs = ticks(x0, x1, stepX);
  const ys = ticks(y0, y1, stepY);
  const showX = (v: number) => v !== 0 && Math.round(v / stepX) % everyX === 0;
  const showY = (v: number) => v !== 0 && Math.round(v / stepY) % everyY === 0;

  /** Curve path, broken where the function leaves the window or is undefined (asymptotes). */
  const curve = (fn: (x: number) => number, domain?: [number, number]) => {
    const [a, b] = domain ?? [x0, x1];
    const n = 320;
    let d = '';
    let pen = false;
    const margin = (y1 - y0) * 0.6;
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n;
      const y = fn(x);
      if (!Number.isFinite(y) || y > y1 + margin || y < y0 - margin) {
        pen = false;
        continue;
      }
      d += `${pen ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
      pen = true;
    }
    return d;
  };

  return (
    <Frame caption={block.caption}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={plainCaption(block.caption) ?? 'Graph'} className="h-auto w-full font-body">
        <defs>
          <clipPath id={clipId}>
            <rect x={sx(x0)} y={sy(y1)} width={sx(x1) - sx(x0)} height={sy(y0) - sy(y1)} />
          </clipPath>
          <marker id={`${clipId}-arr`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-neutral-700)" />
          </marker>
        </defs>

        {/* grid */}
        {xs.map((v) => (
          <line key={`gx${v}`} x1={sx(v)} x2={sx(v)} y1={sy(y0)} y2={sy(y1)} stroke="var(--color-divider)" strokeWidth={1} />
        ))}
        {ys.map((v) => (
          <line key={`gy${v}`} y1={sy(v)} y2={sy(v)} x1={sx(x0)} x2={sx(x1)} stroke="var(--color-divider)" strokeWidth={1} />
        ))}

        {/* axes */}
        {y0 <= 0 && y1 >= 0 && (
          <line x1={sx(x0) - 6} x2={sx(x1) + 8} y1={sy(0)} y2={sy(0)} stroke="var(--color-neutral-700)" strokeWidth={1.4} markerEnd={`url(#${clipId}-arr)`} />
        )}
        {x0 <= 0 && x1 >= 0 && (
          <line y1={sy(y0) + 6} y2={sy(y1) - 8} x1={sx(0)} x2={sx(0)} stroke="var(--color-neutral-700)" strokeWidth={1.4} markerEnd={`url(#${clipId}-arr)`} />
        )}
        {xs.filter(showX).map((v) => (
          <text key={`lx${v}`} x={sx(v)} y={Math.min(sy(y0), Math.max(sy(y1), sy(0))) + 15} fontSize={12} textAnchor="middle" fill="var(--color-neutral-700)" {...HALO}>
            {fmt(v)}
          </text>
        ))}
        {ys.filter(showY).map((v) => (
          <text key={`ly${v}`} x={Math.max(sx(x0), Math.min(sx(x1), sx(0))) - 6} y={sy(v) + 4} fontSize={12} textAnchor="end" fill="var(--color-neutral-700)" {...HALO}>
            {fmt(v)}
          </text>
        ))}
        {block.axisLabels && (
          <>
            <text x={sx(x1)} y={Math.min(sy(y0), Math.max(sy(y1), sy(0))) - 8} fontSize={12} textAnchor="end" fill="var(--color-neutral-700)">
              {block.axisLabels[0]}
            </text>
            <text x={Math.max(sx(x0), Math.min(sx(x1), sx(0))) + 8} y={sy(y1) + 4} fontSize={12} fill="var(--color-neutral-700)">
              {block.axisLabels[1]}
            </text>
          </>
        )}

        {/* plots */}
        <g clipPath={`url(#${clipId})`}>
          {block.plots.map((p, i) => {
            if (p.kind === 'shade') {
              const [a, b] = p.domain ?? [x0, x1];
              const n = 160;
              const edge = p.side === 'above' ? y1 : y0;
              let d = `M${sx(a)},${sy(edge)}`;
              for (let k = 0; k <= n; k++) {
                const x = a + ((b - a) * k) / n;
                const y = Math.max(y0, Math.min(y1, p.fn(x)));
                d += `L${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
              }
              d += `L${sx(b)},${sy(edge)}Z`;
              return <path key={i} d={d} fill={ink(p.ink)} fillOpacity={0.13} />;
            }
            if (p.kind === 'fn')
              return <path key={i} d={curve(p.fn, p.domain)} fill="none" stroke={ink(p.ink)} strokeWidth={2.4} strokeDasharray={p.dashed ? DASH : undefined} />;
            if (p.kind === 'vline')
              return <line key={i} x1={sx(p.x)} x2={sx(p.x)} y1={sy(y0)} y2={sy(y1)} stroke={ink(p.ink)} strokeWidth={2.4} strokeDasharray={p.dashed ? DASH : undefined} />;
            if (p.kind === 'segment')
              return (
                <line
                  key={i}
                  x1={sx(p.from[0])}
                  y1={sy(p.from[1])}
                  x2={sx(p.to[0])}
                  y2={sy(p.to[1])}
                  stroke={ink(p.ink, 'muted')}
                  strokeWidth={2}
                  strokeDasharray={p.dashed ? DASH : undefined}
                  markerEnd={p.arrow ? `url(#${clipId}-arr)` : undefined}
                />
              );
            return null;
          })}
        </g>

        {/* labels and points on top, unclipped */}
        {block.plots.map((p, i) => {
          if (p.kind === 'fn' && p.label) {
            const lx = p.labelAt ?? x0 + (x1 - x0) * 0.82;
            const ly = p.fn(lx);
            if (!Number.isFinite(ly)) return null;
            // Keep the label off its own curve: rising curve → label up-left, falling → up-right
            const rising = p.fn(lx + (x1 - x0) / 200) > ly;
            return (
              <text
                key={`t${i}`}
                x={clamp(sx(lx) + (rising ? -8 : 8), pad, W - pad)}
                y={clamp(sy(ly) - 10, pad + 10, H - pad)}
                textAnchor={rising ? 'end' : 'start'}
                {...LABEL}
                fill={ink(p.ink)}
              >
                {p.label}
              </text>
            );
          }
          if (p.kind === 'vline' && p.label)
            return (
              <text key={`t${i}`} x={sx(p.x) + 6} y={sy(y1) + 16} {...LABEL} fill={ink(p.ink)}>
                {p.label}
              </text>
            );
          if (p.kind === 'segment' && p.label) {
            const mx = (sx(p.from[0]) + sx(p.to[0])) / 2;
            const my = (sy(p.from[1]) + sy(p.to[1])) / 2;
            return (
              <text key={`t${i}`} x={mx + 6} y={my - 6} {...LABEL} fontSize={14} fill="var(--color-neutral-700)">
                {p.label}
              </text>
            );
          }
          if (p.kind === 'text')
            return (
              <text key={`t${i}`} x={sx(p.x)} y={sy(p.y)} {...LABEL} fill={ink(p.ink, 'ink')}>
                {p.text}
              </text>
            );
          if (p.kind === 'point') {
            const pos = p.labelPos ?? 'ne';
            const dx = pos.includes('e') ? 8 : -8;
            const dy = pos.includes('n') ? -9 : 18;
            return (
              <g key={`t${i}`}>
                <circle cx={sx(p.x)} cy={sy(p.y)} r={5} fill={p.open ? 'var(--color-bg)' : ink(p.ink, 'ink')} stroke={ink(p.ink, 'ink')} strokeWidth={2} />
                {p.label && (
                  <text x={sx(p.x) + dx} y={sy(p.y) + dy} textAnchor={dx > 0 ? 'start' : 'end'} fontSize={14} fill="var(--color-text)" {...HALO}>
                    {p.label}
                  </text>
                )}
              </g>
            );
          }
          return null;
        })}
      </svg>
    </Frame>
  );
}

/* ---------------- Number line ---------------- */

export function NumberLine({ block }: { block: NumberLineBlock }) {
  const { min, max } = block;
  const W = 560;
  const H = 74;
  const pad = 26;
  const sx = (x: number) => pad + ((x - min) / (max - min)) * (W - 2 * pad);
  const y = 32;
  const step = max - min > 24 ? 5 : max - min > 12 ? 2 : 1;
  const ticks: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max; v += step) ticks.push(v);
  const id = `nl${Math.abs(hash(JSON.stringify(block)))}`;

  return (
    <Frame caption={block.caption}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={plainCaption(block.caption) ?? 'Number line'} className="h-auto w-full font-body">
        <defs>
          <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-neutral-700)" />
          </marker>
          <marker id={`${id}-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-accent-700)" />
          </marker>
        </defs>
        <line x1={6} x2={W - 6} y1={y} y2={y} stroke="var(--color-neutral-700)" strokeWidth={1.4} markerStart={`url(#${id})`} markerEnd={`url(#${id})`} />
        {ticks.map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={y - 6} y2={y + 6} stroke="var(--color-neutral-700)" strokeWidth={1} />
            <text x={sx(v)} y={y + 24} fontSize={12} textAnchor="middle" fill="var(--color-neutral-700)">
              {fmt(v)}
            </text>
          </g>
        ))}
        {block.shade?.map((s, i) => {
          const a = sx(s.from);
          const b = s.to === 'left' ? 10 : s.to === 'right' ? W - 10 : sx(s.to);
          const arrow = typeof s.to === 'string';
          return <line key={i} x1={a} x2={b} y1={y} y2={y} stroke="var(--color-accent-700)" strokeWidth={5} markerEnd={arrow ? `url(#${id}-a)` : undefined} />;
        })}
        {block.points?.map((p) => (
          <g key={p.x}>
            <circle cx={sx(p.x)} cy={y} r={6.5} fill={p.open ? 'var(--color-bg)' : 'var(--color-accent-700)'} stroke="var(--color-accent-700)" strokeWidth={2.4} />
            {p.label && (
              <text x={sx(p.x)} y={y - 13} fontSize={13} textAnchor="middle" fill="var(--color-text)">
                {p.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </Frame>
  );
}

/* ---------------- Geometry figure ---------------- */

export function Figure({ block }: { block: FigureBlock }) {
  const { width: W, height: H } = block;
  const id = `fg${Math.abs(hash(JSON.stringify(block.shapes)))}`;
  return (
    <Frame caption={block.caption} maxWidth={block.maxWidth ?? 460}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={plainCaption(block.caption) ?? 'Diagram'} className="h-auto w-full font-body">
        <defs>
          <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-neutral-700)" />
          </marker>
        </defs>
        {block.shapes.map((s, i) => {
          const stroke = ink(s.kind === 'label' || s.kind === 'dot' || s.kind === 'rightAngle' ? undefined : s.ink, 'ink');
          switch (s.kind) {
            case 'polygon':
              return (
                <polygon
                  key={i}
                  points={s.points.map((p) => p.join(',')).join(' ')}
                  fill={s.fill ? ink(s.ink) : 'none'}
                  fillOpacity={s.fill ? 0.14 : undefined}
                  stroke={stroke}
                  strokeWidth={2}
                  strokeDasharray={s.dashed ? DASH : undefined}
                  strokeLinejoin="round"
                />
              );
            case 'circle':
              return (
                <circle key={i} cx={s.c[0]} cy={s.c[1]} r={s.r} fill={s.fill ? ink(s.ink) : 'none'} fillOpacity={s.fill ? 0.14 : undefined} stroke={stroke} strokeWidth={2} strokeDasharray={s.dashed ? DASH : undefined} />
              );
            case 'ellipse':
              return (
                <ellipse key={i} cx={s.c[0]} cy={s.c[1]} rx={s.rx} ry={s.ry} fill={s.fill ? ink(s.ink) : 'none'} fillOpacity={s.fill ? 0.14 : undefined} stroke={stroke} strokeWidth={2} strokeDasharray={s.dashed ? DASH : undefined} />
              );
            case 'line':
              return (
                <line key={i} x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]} stroke={stroke} strokeWidth={2} strokeDasharray={s.dashed ? DASH : undefined} markerEnd={s.arrow ? `url(#${id})` : undefined} />
              );
            case 'arc': {
              // SVG y points down, so negate the sine to keep angles counter-clockwise on screen
              const pt = (deg: number) => [s.c[0] + s.r * Math.cos((deg * Math.PI) / 180), s.c[1] - s.r * Math.sin((deg * Math.PI) / 180)];
              const [ax, ay] = pt(s.from);
              const [bx, by] = pt(s.to);
              const large = Math.abs(s.to - s.from) % 360 > 180 ? 1 : 0;
              const d = s.fill
                ? `M${s.c[0]},${s.c[1]} L${ax},${ay} A${s.r},${s.r} 0 ${large} 0 ${bx},${by} Z`
                : `M${ax},${ay} A${s.r},${s.r} 0 ${large} 0 ${bx},${by}`;
              return <path key={i} d={d} fill={s.fill ? ink(s.ink) : 'none'} fillOpacity={s.fill ? 0.18 : undefined} stroke={ink(s.ink)} strokeWidth={2} />;
            }
            case 'rightAngle': {
              const u = unit(s.at, s.a);
              const v = unit(s.at, s.b);
              const k = 14;
              const p1 = [s.at[0] + u[0] * k, s.at[1] + u[1] * k];
              const p2 = [p1[0] + v[0] * k, p1[1] + v[1] * k];
              const p3 = [s.at[0] + v[0] * k, s.at[1] + v[1] * k];
              return <polyline key={i} points={`${p1} ${p2} ${p3}`} fill="none" stroke="var(--color-neutral-700)" strokeWidth={1.5} />;
            }
            case 'dot':
              return <circle key={i} cx={s.at[0]} cy={s.at[1]} r={4} fill={ink(s.ink, 'ink')} />;
            case 'label':
              return (
                <text
                  key={i}
                  x={s.at[0]}
                  y={s.at[1]}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={s.size === 'sm' ? 13 : 16}
                  fontStyle={s.italic === false ? 'normal' : 'italic'}
                  fontFamily="var(--font-heading, serif)"
                  fill={ink(s.ink, 'ink')}
                >
                  {s.text}
                </text>
              );
          }
        })}
      </svg>
    </Frame>
  );
}

/* ---------------- Statistics charts ---------------- */

const AXIS = 'var(--color-neutral-700)';
const TICK = { fontSize: 12, fill: AXIS, ...HALO };

/** Bar chart or histogram with a value axis on the left. */
export function Bars({ block }: { block: BarsBlock }) {
  const W = 560;
  const H = 320;
  const left = 52;
  const right = 16;
  const top = 18;
  const bottom = block.xLabel ? 58 : 40;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const n = block.values.length;
  const slot = plotW / n;
  const barW = block.histogram ? slot : slot * 0.62;
  const sy = (v: number) => top + plotH - (v / block.yMax) * plotH;
  const ticks: number[] = [];
  for (let v = 0; v <= block.yMax + 1e-9; v += block.yStep) ticks.push(v);

  return (
    <Frame caption={block.caption}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={plainCaption(block.caption) ?? 'Bar chart'} className="h-auto w-full font-body">
        {ticks.map((v) => (
          <g key={v}>
            <line x1={left} x2={W - right} y1={sy(v)} y2={sy(v)} stroke="var(--color-divider)" />
            <text x={left - 8} y={sy(v) + 4} textAnchor="end" {...TICK}>
              {fmt(v)}
            </text>
          </g>
        ))}
        {block.values.map((v, i) => {
          const x = left + i * slot + (slot - barW) / 2;
          const on = block.highlight?.includes(i);
          return (
            <g key={i}>
              <rect
                x={x}
                y={sy(v)}
                width={barW}
                height={sy(0) - sy(v)}
                fill={on ? 'var(--color-accent-700)' : 'var(--color-accent-300)'}
                stroke={block.histogram ? 'var(--color-bg)' : 'none'}
                strokeWidth={block.histogram ? 1.5 : 0}
              />
              <text x={left + i * slot + slot / 2} y={sy(0) + 18} textAnchor="middle" {...TICK}>
                {block.categories[i]}
              </text>
            </g>
          );
        })}
        <line x1={left} x2={W - right} y1={sy(0)} y2={sy(0)} stroke={AXIS} strokeWidth={1.4} />
        <line x1={left} x2={left} y1={top} y2={sy(0)} stroke={AXIS} strokeWidth={1.4} />
        {block.xLabel && (
          <text x={left + plotW / 2} y={H - 10} textAnchor="middle" fontSize={13} fill={AXIS}>
            {block.xLabel}
          </text>
        )}
        {block.yLabel && (
          <text x={14} y={top + plotH / 2} textAnchor="middle" fontSize={13} fill={AXIS} transform={`rotate(-90 14 ${top + plotH / 2})`}>
            {block.yLabel}
          </text>
        )}
      </svg>
    </Frame>
  );
}

/** Shared horizontal axis for dot plots and box plots. */
function HAxis({ min, max, step, y, sx, label, width }: { min: number; max: number; step: number; y: number; sx: (v: number) => number; label?: string; width: number }) {
  const ticks: number[] = [];
  for (let v = min; v <= max + 1e-9; v += step) ticks.push(Math.round(v * 1000) / 1000);
  return (
    <g>
      <line x1={sx(min) - 10} x2={sx(max) + 10} y1={y} y2={y} stroke={AXIS} strokeWidth={1.4} />
      {ticks.map((v) => (
        <g key={v}>
          <line x1={sx(v)} x2={sx(v)} y1={y} y2={y + 6} stroke={AXIS} />
          <text x={sx(v)} y={y + 20} textAnchor="middle" {...TICK}>
            {fmt(v)}
          </text>
        </g>
      ))}
      {label && (
        <text x={width / 2} y={y + 40} textAnchor="middle" fontSize={13} fill={AXIS}>
          {label}
        </text>
      )}
    </g>
  );
}

export function DotPlot({ block }: { block: DotPlotBlock }) {
  const W = 560;
  const pad = 30;
  const step = block.step ?? 1;
  const counts = new Map<number, number>();
  block.values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  const most = Math.max(...counts.values());
  const r = 7;
  const H = 30 + most * (2 * r + 4) + (block.xLabel ? 50 : 32);
  const axisY = H - (block.xLabel ? 50 : 32);
  const sx = (v: number) => pad + ((v - block.min) / (block.max - block.min)) * (W - 2 * pad);
  return (
    <Frame caption={block.caption}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={plainCaption(block.caption) ?? 'Dot plot'} className="h-auto w-full font-body">
        {[...counts].flatMap(([v, c]) =>
          Array.from({ length: c }, (_, k) => <circle key={`${v}-${k}`} cx={sx(v)} cy={axisY - r - 4 - k * (2 * r + 4)} r={r} fill="var(--color-accent-700)" />)
        )}
        <HAxis min={block.min} max={block.max} step={step} y={axisY} sx={sx} label={block.xLabel} width={W} />
      </svg>
    </Frame>
  );
}

export function BoxPlot({ block }: { block: BoxPlotBlock }) {
  const W = 560;
  const pad = 30;
  const H = block.xLabel ? 150 : 130;
  const axisY = H - (block.xLabel ? 50 : 32);
  const sx = (v: number) => pad + ((v - block.min) / (block.max - block.min)) * (W - 2 * pad);
  const [lo, q1, med, q3, hi] = block.five;
  const cy = 42;
  const h = 40;
  const names: [number, string][] = [
    [lo, 'min'],
    [q1, 'Q1'],
    [med, 'median'],
    [q3, 'Q3'],
    [hi, 'max'],
  ];
  return (
    <Frame caption={block.caption}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={plainCaption(block.caption) ?? 'Box plot'} className="h-auto w-full font-body">
        <line x1={sx(lo)} x2={sx(q1)} y1={cy} y2={cy} stroke="var(--color-text)" strokeWidth={2} />
        <line x1={sx(q3)} x2={sx(hi)} y1={cy} y2={cy} stroke="var(--color-text)" strokeWidth={2} />
        {[lo, hi].map((v) => (
          <line key={v} x1={sx(v)} x2={sx(v)} y1={cy - 12} y2={cy + 12} stroke="var(--color-text)" strokeWidth={2} />
        ))}
        <rect x={sx(q1)} y={cy - h / 2} width={sx(q3) - sx(q1)} height={h} fill="var(--color-accent-100)" stroke="var(--color-accent-700)" strokeWidth={2} />
        <line x1={sx(med)} x2={sx(med)} y1={cy - h / 2} y2={cy + h / 2} stroke="var(--color-accent-700)" strokeWidth={3} />
        {names.map(([v, name]) => (
          <text key={name} x={sx(v)} y={cy - h / 2 - 8} textAnchor="middle" fontSize={12} fill={AXIS} {...HALO}>
            {name}
          </text>
        ))}
        <HAxis min={block.min} max={block.max} step={block.step} y={axisY} sx={sx} label={block.xLabel} width={W} />
      </svg>
    </Frame>
  );
}

/* ---------------- helpers ---------------- */

function unit(from: [number, number], to: [number, number]) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
}
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const fmt = (v: number) => (Number.isInteger(v) ? String(v).replace('-', '−') : String(v).replace('-', '−'));
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}
