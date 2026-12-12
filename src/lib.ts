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

// The system as a compact vertical rail with a sticky detail panel (one shared layout for every case).
// Rows sit on a spine, grouped by phase; a gate can drop rows into a side box; dashed loops feed back up.
// The page script draws the loops, runs the dot once and, on phones, moves the panel under the picked step.
// Plain HTML, so locked cases can be encrypted whole. Steps without phase/what/rule fall back to `detail`.
type Node = NonNullable<System['nodes']>[number];
const pad2 = (n: number) => String(n).padStart(2, '0');
const loopText = (l: NonNullable<Node['loopTo']>) => `↺ feeds back to step${l.steps.length > 1 ? 's' : ''} ${l.steps.join(' and ')} · ${esc(l.label)}`;
function pane(s: System, n: Node, i: number, total: number) {
  const sec = (h: string, body?: string) => body ? `<div class="wf2-sec"><h4>${h}</h4><p>${mark(body)}</p></div>` : '';
  const rich = n.what || n.rule || n.example || n.why;
  return `<div class="wf2-pane" id="wf-${s.slug}-${i}" data-i="${i}"${i ? ' hidden' : ''}>
      <span class="wf2-kind wf-${n.type}"><i aria-hidden="true"></i>${legend[n.type]}${n.phase ? ` · ${esc(n.phase)}` : ''}<em>${pad2(i + 1)} of ${pad2(total)}</em></span>
      <h3>${esc(n.label)}</h3>
      <div class="wf-tools">${toolChips(n.tool)}</div>
      ${rich ? sec('What happens', n.what) + sec('Rule', n.rule) + (n.example ? `<div class="wf2-sec"><h4>Example <span class="wf2-sample">sample</span></h4><p class="wf2-ex">${esc(n.example)}</p></div>` : '') + sec('Why', n.why) : `<p>${mark(n.detail ?? '')}</p>`}
      ${n.loopTo ? `<p class="wf2-loopnote">${loopText(n.loopTo)}</p>` : ''}
    </div>`;
}
function workflow(s: System) {
  const list = s.nodes ?? [];
  let lastPhase = '';
  const rows = list.map((n, i) => {
    const head = n.phase && n.phase !== lastPhase ? n.phase : '';
    if (n.phase) lastPhase = n.phase;
    return `
    <li class="wf2-li${head ? ' wf2-first' : ''}" data-i="${i}"${n.loopTo ? ` data-loop="${n.loopTo.steps.join(',')}" data-loop-label="${esc(n.loopTo.label)}"` : ''}>
      <span class="wf2-phase">${esc(head)}</span>
      <span class="wf2-spine" aria-hidden="true"><i></i></span>
      <div class="wf2-body">
        <button type="button" class="wf2-row wf-${n.type}" data-i="${i}" aria-pressed="${i === 0}" aria-expanded="${i === 0}" aria-controls="wf-${s.slug}-${i}">
          <span class="wf2-num">${pad2(i + 1)}</span>
          <b class="wf2-label">${esc(n.label)}</b>
          <span class="wf2-type">${legend[n.type]}</span>
        </button>
        ${n.drops ? `<div class="wf2-drop"><span class="wf2-drop-h">Dropped</span><span>${n.drops.map(esc).join(' · ')}</span></div>` : ''}
        ${n.loopTo ? `<p class="wf2-loopnote wf2-m">${loopText(n.loopTo)}</p>` : ''}
        <div class="wf2-slot"></div>
      </div>
    </li>`;
  }).join('');
  const panes = list.map((n, i) => pane(s, n, i, list.length)).join('');
  return `<div class="wf2 reveal" data-wf>
    <div class="wf2-rail"><svg class="wf2-loops" aria-hidden="true" focusable="false"></svg><span class="wf2-runner" aria-hidden="true"></span><ol class="wf2-steps">${rows}</ol></div>
    <aside class="wf2-panel glass" aria-live="polite">${panes}
      <div class="wf-nav"><button type="button" class="wf-go" data-d="-1" aria-label="Previous step">←</button><button type="button" class="wf-go" data-d="1" aria-label="Next step">→</button></div>
    </aside></div>`;
}

// "Signals I've used": tappable chips, the picked one explained underneath.
function signals(s: System) {
  const sg = s.signals; if (!sg) return '';
  return `<section class="block"><h2>Signals I've used across clients</h2><p class="muted sg-intro">${esc(sg.intro)}</p>
    <div class="glass sg" data-sg><div class="chips sg-chips" role="group" aria-label="Signal types">${sg.items.map((it, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="${i === 0}">${esc(it.name)}</button>`).join('')}</div>
    ${sg.items.map((it, i) => `<div class="sg-pane" data-i="${i}"${i ? ' hidden' : ''}><p><span class="sg-k">What it tells you</span>${esc(it.tells)}</p><p><span class="sg-k">Tools</span>${esc(it.tools)}</p></div>`).join('')}</div></section>`;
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
  ${signals(s)}
  ${s.nodes ? `<section class="block"><h2>The system <span class="muted">· pick a step</span></h2>${workflow(s)}</section>` : ''}`;
  const kpis = (s.kpis ?? (s.metric ? [s.metric] : [])).map(kpiTileHtml).join('');
  const priv = `
  ${part !== 'all' && kpis ? `<section class="block"><h2>Numbers</h2><div class="kt-strip">${kpis}</div></section>` : ''}
  ${s.decisions ? `<section class="block"><h2>Decisions that mattered</h2><div class="grid2">${s.decisions.map((d) => `<div class="glass card"><span class="label">Decision</span><h3>${esc(d.title)}</h3><p>${esc(d.why)}</p></div>`).join('')}</div></section>` : ''}
  ${s.result?.length ? `<section class="block"><h2>Result</h2><div class="glass card"><ul class="list">${s.result.map((r) => `<li>${mark(r)}</li>`).join('')}</ul></div></section>` : ''}
  ${s.broke ? `<section class="block"><h2>What broke, and what I changed</h2><div class="glass card broke"><p>${mark(s.broke)}</p></div></section>` : ''}
  ${s.quote ? `<section class="block"><figure class="glass case-quote"><blockquote>“${esc(s.quote.text)}”</blockquote><figcaption>${esc(s.quote.who)}</figcaption></figure></section>` : ''}
  ${part !== 'all' && s.shots ? `<section class="block"><h2>Screens</h2><div class="shots">${s.shots.map((c) => `<figure><div class="slot" style="aspect-ratio:16/9">${esc(c)}</div><figcaption>${esc(s.shotsNote ?? c)}</figcaption></figure>`).join('')}</div></section>` : ''}`;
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
