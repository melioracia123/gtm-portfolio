// KPI tile: the value rolls into place, a change badge, and a sparkline you can scrub with the pointer
// or the arrow keys. Ported from a shadcn/Tailwind component to the site's plain CSS (classes kt-*, in
// public/styles.css). Props are plain data, so Astro can render it as an island: a format function
// can't cross into an island, so prefix / suffix / decimals build the formatter instead.
import { ArrowUpRight } from 'lucide-react';
import { animate, motion, useInView, useMotionValue, useTransform } from 'motion/react';
import type React from 'react';
import { type ChangeEvent, type PointerEvent, type SyntheticEvent, useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';

const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const reducesMotion = () => !!window.matchMedia?.(REDUCED_MOTION).matches;
function watchMotion(change: () => void) {
  const q = window.matchMedia?.(REDUCED_MOTION);
  q?.addEventListener('change', change);
  return () => q?.removeEventListener('change', change);
}

export type KpiTileProps = {
  /** What is measured; also the tile's accessible name. */
  label: string;
  /** The current value. Leave it out while the number is being confirmed. */
  value?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** Optional custom formatter (React use only; Astro passes prefix/suffix/decimals). */
  format?: (value: number) => string;
  /** Change in percent and what it is measured against ("vs last month"). */
  delta?: number;
  deltaLabel?: string;
  /** Bounce rate, setup time, latency: a drop is the good news. */
  lowerIsBetter?: boolean;
  /** Real readings, oldest first, and their names ("Week 3"). */
  trend?: readonly number[];
  trendLabels?: readonly string[];
  /** Where the number comes from ("Instantly, month"). */
  source?: string;
  /** Shown while the value is missing. */
  pendingNote?: string;
  /** A small picture of a fact that has no time series (a split, a count, a rule). Drawn in place of the line. */
  viz?: Viz;
  live?: boolean;
  loading?: boolean;
  className?: string;
};

/** Pictures of facts, not of results: they only redraw what the value and caption already say. */
export type Viz =
  | { kind: 'split'; parts: { label: string; value: number }[] }
  | { kind: 'pips'; labels: string[] }
  | { kind: 'scale'; max: number; mark: number; start: string; end: string }
  | { kind: 'lanes'; lanes: string[]; stop: string };

const cssVar = (o: Record<string, string | number>) => o as React.CSSProperties;

function VizView({ viz }: { viz: Viz }) {
  if (viz.kind === 'split') {
    return (
      <div className="kv kv-split" role="img" aria-label={viz.parts.map((p) => `${p.value} ${p.label}`).join(', ')}>
        {viz.parts.map((p, i) => (
          <span className="kv-seg" key={p.label} style={cssVar({ flexGrow: p.value, '--i': i })}>
            <i /><span><b>{p.value}</b> {p.label}</span>
          </span>
        ))}
      </div>
    );
  }
  if (viz.kind === 'pips') {
    return (
      <div className="kv kv-pips" role="img" aria-label={viz.labels.join(', ')}>
        {viz.labels.map((l, i) => <i key={l} title={l} style={cssVar({ '--i': i })} />)}
      </div>
    );
  }
  if (viz.kind === 'scale') {
    const at = `${(viz.mark / viz.max) * 100}%`;
    return (
      <div className="kv kv-scale" role="img" aria-label={`${viz.start} to ${viz.end} at day ${viz.mark}`} style={cssVar({ '--at': at })}>
        <div className="kv-track"><i className="kv-fresh" /><i className="kv-mark" /></div>
        <div className="kv-ends"><span>{viz.start}</span><span className="kv-endlabel">{viz.end}</span></div>
      </div>
    );
  }
  return (
    <div className="kv kv-lanes" role="img" aria-label={`${viz.lanes.join(', ')}: all stop at ${viz.stop}`}>
      {viz.lanes.map((l, i) => (
        <div className="kv-lane" key={l} style={cssVar({ '--i': i })}><span>{l}</span><i /></div>
      ))}
      <span className="kv-stop"><span>{viz.stop}</span></span>
    </div>
  );
}

export function deltaTone(delta: number, lowerIsBetter = false) {
  const direction = delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  const tone = (direction === 'up') === lowerIsBetter ? 'negative' : 'positive';
  return { direction, tone: direction === 'flat' ? 'neutral' : tone } as const;
}

const WORD = { down: 'Down', flat: 'No change', up: 'Up' } as const;
const [W, H, PAD] = [100, 40, 3];
const EASE = [0.22, 1, 0.36, 1] as const;
const INSTANT = { duration: 0 } as const;
const tween = (duration: number) => ({ duration, ease: EASE });
const [ROLL, MORPH, DRAW] = [1.1, 0.5, 0.9].map(tween);

type Point = { label: string; value: number; x: number; y: number };

function placePoints(trend: readonly number[], labels?: readonly string[]) {
  const kept = trend.flatMap((value, i) => (Number.isFinite(value) ? [{ label: labels?.[i] ?? '', value }] : []));
  const min = Math.min(...kept.map((p) => p.value));
  const span = Math.max(...kept.map((p) => p.value)) - min;
  const step = (W - PAD * 2) / Math.max(kept.length - 1, 1);
  return kept.map(({ label, value }, i): Point => ({
    label: label || `${i + 1} of ${kept.length}`,
    value,
    x: PAD + i * step,
    y: span ? H - PAD - ((value - min) / span) * (H - PAD * 2) : H / 2,
  }));
}
const spot = (p: Point) => ({ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` });

export function KpiTile({
  label, value, prefix = '', suffix = '', decimals, format, delta, deltaLabel, lowerIsBetter = false,
  trend = [], trendLabels, source, pendingNote = 'Being confirmed', viz, live = false, loading = false, className,
}: KpiTileProps) {
  const reduced = useSyncExternalStore(watchMotion, reducesMotion, () => false);
  const id = useId();
  const root = useRef<HTMLElement>(null);
  const seen = useInView(root, { once: true, margin: '0px 0px -10% 0px' });
  const [active, setActive] = useState(null as number | null);
  const fmt = useCallback((v: number) => {
    if (format) return format(v);
    const d = decimals ?? (Number.isInteger(value ?? 0) ? 0 : 1);
    return prefix + new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(v) + suffix;
  }, [format, decimals, value, prefix, suffix]);

  const points = placePoints(trend, trendLabels);
  const last = points.length - 1;
  if (active !== null && (loading || last < 1)) setActive(null);
  const at = active === null || last < 1 ? null : Math.min(active, last);
  const point = at === null ? undefined : points[at];
  const end = points[last];
  const isEmpty = value === undefined || !Number.isFinite(value);
  const hasDelta = delta !== undefined && Number.isFinite(delta) && !isEmpty;
  const { direction, tone } = deltaTone(hasDelta ? delta : 0, lowerIsBetter);

  // Rolls up from zero the first time the tile scrolls into view.
  const target = isEmpty ? 0 : value;
  const shown = useMotionValue(0);
  const text = useTransform(() => {
    const now = fmt(shown.get());
    return point ? fmt(point.value) : isEmpty ? '—' : now;
  });
  useEffect(() => {
    if (!seen && !reduced) return;
    const roll = animate(shown, target, reduced ? INSTANT : ROLL);
    return () => roll.stop();
  }, [reduced, seen, shown, target]);

  const pick = useCallback((e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / Math.max(box.width, 1)) * W;
    const i = Math.round(((x - PAD) / (W - PAD * 2)) * last);
    setActive(last < 1 ? null : Math.min(Math.max(i, 0), last));
  }, [last]);
  const letGo = useCallback((e: SyntheticEvent) => {
    const other = e.type === 'blur' ? ':hover' : ':focus-within';
    const tile = e.currentTarget.closest('article');
    return tile?.matches(other) || setActive(null);
  }, []);
  const onRange = useCallback((e: ChangeEvent<HTMLInputElement>) => setActive(Number(e.target.value)), []);
  const onFocus = useCallback(() => setActive((now) => now ?? last), [last]);
  useEffect(() => {
    const dismiss = ({ key }: KeyboardEvent) => key === 'Escape' && setActive(null);
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, []);

  const line = points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  const area = end ? `${line} L${end.x} ${H} L${PAD} ${H} Z` : '';
  const read = point ?? end;
  const showSpark = !viz && (points.length > 1 || isEmpty);
  const draw = seen || reduced;

  return (
    <article ref={root} aria-busy={loading || undefined} aria-labelledby={`${id}-label`} className={cn('glass kt', isEmpty && 'is-empty', className)} data-seen={seen || reduced || undefined} data-tone={hasDelta ? tone : undefined} onPointerLeave={letGo}>
      <p className="kt-label" id={`${id}-label`}>{label}</p>
      {loading ? (
        ['kt-sk-v', 'kt-sk-c', 'kt-sk-s'].map((c) => <span className={cn('kt-sk', c)} key={c} />)
      ) : (
        <>
          <div className="kt-head">
            <motion.span aria-hidden="true" className="kt-value">{text}</motion.span>
            <span className="sr">{isEmpty ? pendingNote : fmt(value)}</span>
            {hasDelta && (
              <span className="kt-delta" data-direction={direction} data-tone={tone}>
                <span className="sr">{`${WORD[direction]} `}</span>
                <ArrowUpRight aria-hidden="true" className="kt-arrow" />
                {`${Math.abs(delta).toFixed(1)}%`}
              </span>
            )}
          </div>
          <p className={`kt-caption${!point && !isEmpty ? ' wrap' : ''}`} title={!point && !isEmpty ? source : undefined}>
            {point ? point.label : isEmpty
              ? <><span className="tbc">{pendingNote}</span>{source && <span>{source}</span>}</>
              : [deltaLabel, source].filter(Boolean).join(' · ')}
          </p>
          {viz && !isEmpty && <VizView viz={viz} />}
          {showSpark && (
            <div className="kt-spark">
              <svg aria-hidden="true" className="kt-svg" width="100%" height="40" onPointerDown={pick} onPointerMove={pick} preserveAspectRatio="none" viewBox={`0 0 ${W} ${H}`}>
                <defs>
                  <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="currentColor" stopOpacity={0.22} />
                    <stop offset="1" stopColor="currentColor" stopOpacity={0} />
                  </linearGradient>
                  <clipPath id={`${id}-clip`}>
                    <motion.rect animate={{ width: draw ? W + PAD * 2 : 0 }} height={H + PAD * 2} initial={{ width: 0 }} key={String(reduced)} transition={reduced ? INSTANT : DRAW} x={-PAD} y={-PAD} />
                  </clipPath>
                </defs>
                {points.length < 2 ? (
                  <path className="kt-flat" d={`M${PAD} ${H / 2} H${W - PAD}`} vectorEffect="non-scaling-stroke" />
                ) : (
                  <g clipPath={`url(#${id}-clip)`}>
                    <motion.path animate={{ d: area }} fill={`url(#${id}-fill)`} initial={false} key={`a-${points.length}-${reduced}`} transition={reduced ? INSTANT : MORPH} />
                    <motion.path animate={{ d: line }} fill="none" initial={false} key={`l-${points.length}-${reduced}`} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} transition={reduced ? INSTANT : MORPH} vectorEffect="non-scaling-stroke" />
                  </g>
                )}
              </svg>
              {live && points.length > 1 && end && <span className="kt-dot kt-live" style={spot(end)}><span className="kt-ping" /></span>}
              {point && <span className="kt-dot kt-point" style={spot(point)} />}
              {points.length > 1 && read && (
                <input aria-label={`${label} trend`} aria-valuetext={`${read.label}: ${fmt(read.value)}`} className="sr" max={last} onBlur={letGo} onChange={onRange} onFocus={onFocus} type="range" value={at ?? last} />
              )}
            </div>
          )}
        </>
      )}
    </article>
  );
}

export default KpiTile;
