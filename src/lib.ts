import { webcrypto as crypto } from 'node:crypto';
import type { System } from './data/types';
import { problems } from './data/site';
import { logoFor } from './data/logos';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
// Placeholders stay visible but read as work in progress, not as real figures:
// [X] becomes a dashed "?" and [CONFIRM] a "Being confirmed" tag. Input is escaped first.
export const mark = (s: string) => esc(s)
  .replace(/\[X\]/g, '<span class="tbc-x" title="Number being confirmed">?</span>')
  .replace(/\s*\[CONFIRM\]\s*/g, ' <span class="tbc">Being confirmed</span> ')
  .replace(/\[(Your [^\]]+)\]/g, '<span class="tbc">$1</span>')
  .trim();
export const isPending = (s = '') => /\[(X|CONFIRM)\]/.test(s);
export const problemTitle = (id: string) => problems.find((p) => p.id === id)?.title ?? id;

const legend: Record<string, string> = { trigger: 'Trigger', step: 'Step', ai: 'AI', gate: 'Gate', output: 'Output' };
const BASE = import.meta.env.BASE_URL;
// "Clay · Apollo" -> small logo chips; names without a logo stay as text.
const toolChips = (tool: string) => tool.split(/\s*·\s*/).map((t) => {
  const f = logoFor(t);
  return `<span class="wf-tool">${f ? `<img src="${BASE}logos/${f}" width="14" height="14" alt="" loading="lazy">` : ''}${esc(t)}</span>`;
}).join('');

// The system as a workflow canvas: step cards on a dot grid, joined by wires the page script draws,
// and an inspector beside it that shows the picked step. Plain HTML, so locked cases can be encrypted whole.
function workflow(s: System) {
  const list = s.nodes ?? [];
  const nodes = list.map((n, i) => `
    <li class="wf-li" style="--i:${i}"><button type="button" class="wf-node wf-${n.type}" data-i="${i}" aria-pressed="${i === 0}" aria-controls="wf-${s.slug}-${i}">
      <span class="wf-type"><i aria-hidden="true"></i>${legend[n.type]}<em>${String(i + 1).padStart(2, '0')}</em></span>
      <b class="wf-label">${esc(n.label)}</b>
      <span class="wf-tools">${toolChips(n.tool)}</span>
    </button></li>`).join('');
  const panes = list.map((n, i) => `
    <div class="wf-pane" id="wf-${s.slug}-${i}" data-i="${i}"${i ? ' hidden' : ''}>
      <span class="wf-type wf-${n.type}"><i aria-hidden="true"></i>${legend[n.type]}<em>Step ${i + 1} of ${list.length}</em></span>
      <h3>${esc(n.label)}</h3>
      <div class="wf-tools">${toolChips(n.tool)}</div>
      <p>${mark(n.detail)}</p>
    </div>`).join('');
  return `<div class="wf glass reveal" data-wf>
    <div class="wf-canvas"><svg class="wf-wires" aria-hidden="true" focusable="false"></svg><ol class="wf-nodes">${nodes}</ol></div>
    <aside class="wf-inspector" aria-live="polite">${panes}
      <div class="wf-nav"><button type="button" class="wf-go" data-d="-1" aria-label="Previous step">←</button><button type="button" class="wf-go" data-d="1" aria-label="Next step">→</button></div>
      <p class="legend">${Object.entries(legend).map(([k, v]) => `<span class="lg lg-${k}">${v}</span>`).join('')}</p>
    </aside></div>`;
}

// A small line chart for a KPI, drawn only from real readings (oldest first). Smooth curve, area fades out below it.
export function sparkline(points: number[]): string {
  if (points.length < 2) return '';
  const W = 150, H = 56, lo = Math.min(...points), hi = Math.max(...points), span = hi - lo || 1;
  const xy = points.map((v, i) => [(i * W) / (points.length - 1), H - ((v - lo) / span) * H * 0.8 - H * 0.1]);
  let d = `M${xy[0][0]} ${xy[0][1].toFixed(1)}`;
  for (let i = 0; i < xy.length - 1; i++) { const [x1, y1] = xy[i], [x2, y2] = xy[i + 1], m = (x1 + x2) / 2; d += ` C${m} ${y1.toFixed(1)} ${m} ${y2.toFixed(1)} ${x2} ${y2.toFixed(1)}`; }
  const up = points[points.length - 1] >= points[0];
  return `<svg class="spark ${up ? 'up' : 'down'}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="spark-area" d="${d} L${W} ${H} L0 ${H}Z"/><path class="spark-line" pathLength="1" d="${d}"/></svg>`;
}

type Kpi = NonNullable<System['kpis']>[number];
// A KPI as KpiTile props: "1.8%" -> value 1.8, suffix "%". A [X] / [CONFIRM] value stays empty, so no
// unconfirmed figure is ever shown; the tile says "Being confirmed" with the source instead.
export function kpiProps(k: Kpi) {
  const source = k.source.replace(/\[CONFIRM\]/g, '').trim().replace(/^[,·\s]+/, '') || undefined;
  const base = { label: k.label, source, trend: k.trend, trendLabels: k.trendLabels, delta: k.delta, deltaLabel: k.deltaLabel, lowerIsBetter: k.lowerIsBetter };
  const unit = k.value.replace(/[−-]?\[X\]/, '').trim();
  if (isPending(k.value)) return { ...base, suffix: unit && !/^[−-]$/.test(unit) ? unit : undefined };
  const m = k.value.match(/^([^\d−-]*)([−-]?[\d,]*\.?\d+)(.*)$/);
  if (!m) return { ...base, value: undefined };
  const num = m[2].replace('−', '-').replace(/,/g, '');
  return { ...base, value: Number(num), prefix: m[1], suffix: m[3], decimals: num.split('.')[1]?.length ?? 0 };
}
// The same tile as static HTML, for locked cases (their HTML is encrypted, so no island can hydrate there).
export function kpiTileHtml(k: Kpi) {
  const p = kpiProps(k), empty = p.value === undefined;
  const v = empty ? '—' : esc(k.value);
  const cap = empty ? `<span class="tbc">Being confirmed</span>${p.source ? `<span>${esc(p.source)}</span>` : ''}` : esc(p.source ?? '');
  const spark = k.trend && k.trend.length > 1 && !empty ? sparkline(k.trend) : empty ? '<div class="kt-spark"><svg class="kt-svg" width="100%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path class="kt-flat" d="M3 20 H97" vector-effect="non-scaling-stroke"/></svg></div>' : '';
  return `<article class="glass kt${empty ? ' is-empty' : ''}"><p class="kt-label">${esc(k.label)}</p><div class="kt-head"><span class="kt-value">${v}</span></div><p class="kt-caption">${cap}</p>${spark}</article>`;
}

// The case body as an HTML string, so locked cases can be encrypted whole.
export function caseBody(s: System, part: 'all' | 'public' | 'private' = 'all'): string {
  const pub = `
  ${s.problem ? `<section class="block"><h2>The problem</h2><p class="lead">${mark(s.problem)}</p></section>` : ''}
  ${s.nodes ? `<section class="block"><h2>The system <span class="muted">· pick a step</span></h2>${workflow(s)}</section>` : ''}`;
  const kpis = (s.kpis ?? (s.metric ? [s.metric] : [])).map(kpiTileHtml).join('');
  const priv = `
  ${part !== 'all' && kpis ? `<section class="block"><h2>Numbers</h2><div class="kt-strip">${kpis}</div></section>` : ''}
  ${s.decisions ? `<section class="block"><h2>Decisions that mattered</h2><div class="grid2">${s.decisions.map((d) => `<div class="glass card"><span class="label">Decision</span><h3>${esc(d.title)}</h3><p>${esc(d.why)}</p></div>`).join('')}</div></section>` : ''}
  ${s.result ? `<section class="block"><h2>Result</h2><div class="glass card"><ul class="list">${s.result.map((r) => `<li>${mark(r)}</li>`).join('')}</ul></div></section>` : ''}
  ${s.broke ? `<section class="block"><h2>What broke, and what I changed</h2><div class="glass card broke"><p>${mark(s.broke)}</p></div></section>` : ''}
  ${part !== 'all' && s.shots ? `<section class="block"><h2>Screens</h2><div class="shots">${s.shots.map((c) => `<figure><div class="slot" style="aspect-ratio:16/9">${esc(c)}</div><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div></section>` : ''}`;
  return part === 'public' ? pub : part === 'private' ? priv : pub + priv;
}

export async function encrypt(html: string, password: string) {
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(html)));
  const b64 = (u: Uint8Array) => Buffer.from(u).toString('base64');
  return { salt: b64(salt), iv: b64(iv), data: b64(data) };
}
