// Chart card: a big number, its change over the chosen range, and an area chart you can read point by point with
// the pointer or the arrow keys. Plain data props so Astro can render it as an island; styles are cc-* in
// public/styles.css. Only real readings go in: the case page skips a metric that has no points yet.
import { motion, useInView } from 'motion/react';
import { type PointerEvent, useCallback, useId, useRef, useState, useSyncExternalStore } from 'react';

const REDUCED = '(prefers-reduced-motion: reduce)';
const reduces = () => !!window.matchMedia?.(REDUCED).matches;
const watch = (f: () => void) => { const q = window.matchMedia?.(REDUCED); q?.addEventListener('change', f); return () => q?.removeEventListener('change', f); };

export type ChartRange = { name: string; points: number[]; labels: string[] };
export type ChartCardProps = {
  label: string;
  /** Second, quieter part of the title ("Signal engine"). */
  sub?: string;
  /** Where the numbers come from, top right. */
  source?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  ranges: ChartRange[];
  /** Footer status, e.g. "Campaign running". */
  status?: string;
  lowerIsBetter?: boolean;
};

const [W, H, PAD] = [300, 120, 4];

export function ChartCard({ label, sub, source, prefix = '', suffix = '', decimals = 1, ranges, status, lowerIsBetter = false }: ChartCardProps) {
  const id = useId();
  const root = useRef<HTMLElement>(null);
  const seen = useInView(root, { once: true, margin: '0px 0px -10% 0px' });
  const reduced = useSyncExternalStore(watch, reduces, () => false);
  const [r, setR] = useState(Math.max(ranges.length - 1, 0));
  const [at, setAt] = useState(null as number | null);
  const range = ranges[r];
  const pts = range?.points ?? [];
  const last = pts.length - 1;
  const fmt = useCallback((v: number) => prefix + new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(v) + suffix, [prefix, suffix, decimals]);

  const min = Math.min(...pts), max = Math.max(...pts), span = max - min || 1;
  const xy = pts.map((v, i) => ({ x: PAD + (i * (W - PAD * 2)) / Math.max(last, 1), y: H - PAD - ((v - min) / span) * (H - PAD * 2) * 0.86 - 6 }));
  const line = xy.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const area = xy.length ? `${line} L${xy[last].x} ${H} L${xy[0].x} ${H} Z` : '';

  const i = at === null ? last : Math.min(at, last);
  const now = pts[i], first = pts[0];
  const diff = now - first;
  const pct = first ? (diff / Math.abs(first)) * 100 : 0;
  const good = diff === 0 ? 'flat' : (diff > 0) !== lowerIsBetter ? 'up' : 'down';
  const sign = diff > 0 ? '+' : diff < 0 ? '−' : '';
  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    setAt(Math.min(Math.max(Math.round(((e.clientX - b.left) / Math.max(b.width, 1)) * last), 0), last));
  };
  if (!range || pts.length < 2) return null;
  const p = xy[i];
  const draw = seen || reduced;

  return (
    <article ref={root} className="glass cc" aria-labelledby={`${id}-t`} data-tone={good}>
      <header className="cc-top">
        <p className="cc-title" id={`${id}-t`}><b>{label}</b>{sub && <span>{sub}</span>}</p>
        {source && <span className="cc-source">{source}</span>}
      </header>
      <div className="cc-head" aria-live="polite">
        <span className="cc-value">{fmt(now)}</span>
        <span className="cc-delta"><span aria-hidden="true">{good === 'down' ? '↘' : good === 'flat' ? '→' : '↗'}</span> {sign}{suffix === '%' ? `${Math.abs(diff).toFixed(decimals)} pts` : fmt(Math.abs(diff))} ({sign}{Math.abs(pct).toFixed(1)}%)</span>
        <span className="cc-when">{range.labels[i]}</span>
      </div>
      <div className="cc-plot" onPointerMove={pick} onPointerDown={pick} onPointerLeave={() => setAt(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-f`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".26" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient>
            <clipPath id={`${id}-c`}><motion.rect key={`${r}-${reduced}`} x={0} y={-10} height={H + 20} initial={{ width: reduced ? W : 0 }} animate={{ width: draw ? W : 0 }} transition={{ duration: reduced ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }} /></clipPath>
          </defs>
          <g clipPath={`url(#${id}-c)`}>
            <path d={area} fill={`url(#${id}-f)`} />
            <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
        {at !== null && <span className="cc-cross" style={{ left: `${(p.x / W) * 100}%` }} />}
        {draw && <span className="cc-mark" style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }} />}
        <input className="sr" type="range" min={0} max={last} value={i} aria-label={`${label}, ${range.name}`} aria-valuetext={`${range.labels[i]}: ${fmt(now)}`}
          onChange={(e) => setAt(Number(e.target.value))} onBlur={() => setAt(null)} />
      </div>
      <footer className="cc-foot">
        {ranges.length > 1 ? (
          <div className="cc-tabs" role="group" aria-label="Range">
            {ranges.map((x, k) => <button type="button" key={x.name} aria-pressed={k === r} onClick={() => { setR(k); setAt(null); }}>{x.name}</button>)}
          </div>
        ) : <span />}
        <span className="cc-status">{status && <><i aria-hidden="true" />{status} · </>}{range.labels[last]}</span>
      </footer>
    </article>
  );
}

export default ChartCard;
