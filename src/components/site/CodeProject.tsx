import type { CODING_PROJECT_SAMPLE } from '@/constants';

type Project = typeof CODING_PROJECT_SAMPLE;

/** Minimal Python highlighter: comments, strings, keywords and numbers (enough for a short sample file). */
const TOKEN = /(#.*$)|(f?"[^"]*"|f?'[^']*')|\b(import|as|from|def|return|for|in|if|else|print)\b|\b(\d+(?:\.\d+)?)\b/gm;
const COLORS = ['#7f8c98', '#a5d6a7', '#c792ea', '#f78c6c'];

function highlight(line: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    if (m.index! > last) out.push(line.slice(last, m.index));
    const kind = [1, 2, 3, 4].find((g) => m[g] !== undefined)! - 1;
    out.push(
      <span key={m.index} style={{ color: COLORS[kind] }}>
        {m[0]}
      </span>
    );
    last = m.index! + m[0].length;
  }
  out.push(line.slice(last));
  return out;
}

/** The chart the script saves, drawn in matplotlib's plain default style. */
function Chart({ chart }: { chart: Project['chart'] }) {
  const W = 320, H = 200, L = 34, R = 10, T = 26, B = 28;
  const lo = -5, hi = 30;
  const x = (i: number) => L + (i * (W - L - R)) / (chart.values.length - 1);
  const y = (v: number) => T + ((hi - v) * (H - T - B)) / (hi - lo);
  const pts = chart.values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full bg-white" role="img" aria-label={`${chart.title}: line chart, warmest in July`}>
      <text x={W / 2} y={15} textAnchor="middle" fontSize="11" fill="#222">{chart.title}</text>
      {[-5, 0, 10, 20, 30].map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#ececec" />
          <text x={L - 5} y={y(v) + 3} textAnchor="end" fontSize="8.5" fill="#444">{v}</text>
        </g>
      ))}
      <rect x={L} y={T} width={W - L - R} height={H - T - B} fill="none" stroke="#333" strokeWidth="0.8" />
      {chart.values.map((_, i) => (
        <text key={i} x={x(i)} y={H - B + 12} textAnchor="middle" fontSize="8.5" fill="#444">{i + 1}</text>
      ))}
      <text x={W / 2 + 12} y={H - 4} textAnchor="middle" fontSize="8.5" fill="#444">month</text>
      <text x={10} y={T + (H - T - B) / 2} fontSize="8.5" fill="#444" transform={`rotate(-90 10 ${T + (H - T - B) / 2})`} textAnchor="middle">{chart.yLabel}</text>
      <polyline points={pts} fill="none" stroke="#1f77b4" strokeWidth="1.6" />
      {chart.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="2.6" fill="#1f77b4" />)}
    </svg>
  );
}

/** A student's finished project: the script in an editor, its terminal output, and the chart window it produced. */
export function CodeProject({ project }: { project: Project }) {
  const lines = project.code.split('\n');
  return (
    // min-w-0: as a grid item it may shrink, so long code lines scroll inside the editor instead of widening the page
    <figure className="m-0 min-w-0">
      <div className="relative pb-36 sm:pb-40">
        {/* Editor + terminal */}
        <div className="overflow-hidden rounded-md border border-[#2b3040] bg-[#1e222b] font-mono text-[12px] leading-[1.65] text-[#d6deeb] shadow-md sm:text-[12.5px]">
          <div className="flex items-center gap-2 border-b border-[#2b3040] bg-[#171a21] px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 border-b border-[#f78c6c] px-1 text-[11.5px] text-[#d6deeb]">{project.file}</span>
          </div>
          <pre className="m-0 overflow-x-auto px-0 py-3">
            {lines.map((l, i) => (
              <div key={i} className="flex">
                <span className="w-9 shrink-0 select-none pr-3 text-right text-[#4b5263]">{i + 1}</span>
                <code className="whitespace-pre pr-4">{highlight(l)}</code>
              </div>
            ))}
          </pre>
          <div className="border-t border-[#2b3040] bg-[#171a21] px-4 py-3">
            <p className="m-0 text-[#7f8c98]">
              <span className="text-[#28c840]">$</span> {project.command}
            </p>
            {project.output.map((o) => (
              <p key={o} className="m-0">{o}</p>
            ))}
          </div>
        </div>

        {/* The saved chart, as an image window overlapping the terminal (never the code) */}
        <div className="absolute bottom-0 right-0 w-[62%] max-w-[340px] overflow-hidden rounded-md border border-divider bg-white shadow-lg sm:-right-4">
          <p className="m-0 border-b border-[#e5e5e5] bg-[#f4f4f4] px-3 py-1.5 font-mono text-[11px] text-[#555]">{project.chart.file}</p>
          <Chart chart={project.chart} />
        </div>
      </div>
      <figcaption className="mt-3 text-[13px] text-neutral-700">{project.footer}</figcaption>
    </figure>
  );
}
