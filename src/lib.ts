import { webcrypto as crypto } from 'node:crypto';
import type { System, Shot } from './data/types';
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
  const f = logoFor(t) ?? logoFor(t.replace(/ AI$/, ''));
  return `<span class="wf-tool">${f ? `<img src="${BASE}logos/${f}" width="14" height="14" alt="" loading="lazy">` : ''}${esc(t)}</span>`;
}).join('');

// The system as a compact vertical rail with a sticky detail panel (one shared layout for every case).
// Rows sit on a spine, grouped by phase; a gate can drop rows into a side box; dashed loops feed back up.
// The page script draws the loops, runs the dot once and, on phones, moves the panel under the picked step.
// Plain HTML, so locked cases can be encrypted whole. Steps without phase/what/rule fall back to `detail`.
type Node = NonNullable<System['nodes']>[number];
const pad2 = (n: number) => String(n).padStart(2, '0');
const loopText = (l: NonNullable<Node['loopTo']>) => `↺ feeds back to step${l.steps.length > 1 ? 's' : ''} ${l.steps.join(' and ')} · ${esc(l.label)}`;
const sec = (h: string, body?: string) => body ? `<div class="wf2-sec"><h4>${h}</h4><p>${mark(body)}</p></div>` : '';
// The detail of one step, shown in the pop-up card. A compared case links each step to its typical counterpart.
function pane(s: System, n: Node, i: number, total: number) {
  const rich = n.what || n.rule || n.example || n.why;
  const base = s.compare?.base[i];
  return `<div class="wf2-pane" data-set="e" data-i="${i}" hidden>
      <span class="wf2-kind wf-${n.type}"><i aria-hidden="true"></i>${legend[n.type]}${n.phase ? ` · ${esc(n.phase)}` : ''}<em>${pad2(i + 1)} of ${pad2(total)}</em></span>
      <h3>${esc(n.label)}</h3>
      <div class="wf-tools">${toolChips(n.tool)}</div>
      ${rich ? sec('What happens', n.what) + sec('Rule', n.rule) + (n.example ? `<div class="wf2-sec"><h4>Example <span class="wf2-sample">sample</span></h4><p class="wf2-ex">${esc(n.example)}</p></div>` : '') + sec('Why', n.why) : `<p>${mark(n.detail ?? '')}</p>`}
      ${n.loopTo ? `<p class="wf2-loopnote">${loopText(n.loopTo)}</p>` : ''}
      ${base ? `<button type="button" class="fc-swap" data-go="b:${i}"><span>Typical outbound does</span> ${esc(base.label)} →</button>` : ''}
    </div>`;
}
type Base = NonNullable<System['compare']>['base'][number];
function basePane(b: Base, i: number, total: number, engine?: Node) {
  return `<div class="wf2-pane is-base" data-set="b" data-i="${i}" hidden>
      <span class="wf2-kind"><i aria-hidden="true"></i>Typical outbound · ${esc(b.phase)}<em>${pad2(i + 1)} of ${pad2(total)}</em></span>
      <h3>${esc(b.label)}</h3>
      ${sec('What happens', b.what)}${sec('What goes wrong', b.wrong)}
      ${engine ? `<button type="button" class="fc-swap" data-go="e:${i}"><span>The signal engine does</span> ${esc(engine.label)} →</button>` : ''}
    </div>`;
}
// One icon per step kind (lucide-style strokes); a manual step gets an eye.
const ICON: Record<string, string> = {
  trigger: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  gate: '<path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4z"/>',
  ai: '<path d="M12 3l1.8 4.9L19 9.7l-5.2 1.8L12 16.5l-1.8-5L5 9.7l5.2-1.8L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
  step: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  output: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  manual: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
};
const icon = (n: Node) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n.tool === 'Manual' ? 'manual' : n.type]}</svg>`;
// Tool logos as small tiles inside a card; names without a logo become a text tile.
const logoTiles = (tool: string) => tool.split(/\s*·\s*/).map((t) => {
  const f = logoFor(t) ?? logoFor(t.replace(/ AI$/, ''));
  return f ? `<span class="fc-logo" title="${esc(t)}"><img src="${BASE}logos/${f}" width="14" height="14" alt="${esc(t)}" loading="lazy"></span>` : `<span class="fc-logo fc-logo-t">${esc(t)}</span>`;
}).join('');

// An email as HTML. In the engine's email, [[text|kind|step]] becomes a highlight that says where the words came
// from and opens that step; in the typical one, {merge_fields} are greyed, since they are all it personalises.
const HL: Record<string, string> = { signal: 'From the signal', person: 'From finding the person', ai: 'AI first line, reviewed' };
const mergeHl = (t: string) => esc(t).replace(/\{[A-Za-z_]+\}/g, (x) => `<span class="hl hl-merge">${x}</span>`);
function mailHtml(m: { subject: string; body: string }, nodes: Node[], typical: boolean) {
  const fmt = (t: string) => {
    let h = esc(t);
    h = typical ? h.replace(/\{[a-z_]+\}/g, (x) => `<span class="hl hl-merge">${x}</span>`)
      : h.replace(/\[\[(.+?)\|(\w+)\|(\d+)\]\]/g, (_, txt, k, n) => `<span class="hl hl-${k}" role="button" tabindex="0" data-go="e:${+n - 1}" data-src="${HL[k] ?? ''} · step ${pad2(+n)}" title="${HL[k] ?? ''} · step ${pad2(+n)}: ${esc(nodes[+n - 1]?.label ?? '')}">${txt}</span>`);
    return h;
  };
  return `<p class="fc-subj"><span>Subject</span> ${fmt(m.subject)}</p>${m.body.split(/\n\n/).map((p) => `<p>${fmt(p)}</p>`).join('')}`;
}

// The system as a flowchart on a dotted canvas: a kind pill above each card, logo tiles in the card,
// measured connectors (the page script draws them), a kept/dropped fork after a gate and dashed loops back up.
// With a comparison, typical outbound runs beside it row by row and both end in the email they send.
// Picking a step opens its detail in a pop-up card. Plain HTML, so locked cases can be encrypted whole.
function workflow(s: System) {
  const list = s.nodes ?? [], cmp = s.compare, off = cmp ? 1 : 0;
  let row = off;
  const items = list.map((n, i) => {
    row++;
    const node = `
      <li class="fc-node" data-i="${i}" style="grid-row:${row}"${n.loopTo ? ` data-loop="${n.loopTo.steps.join(',')}" data-loop-label="${esc(n.loopTo.label)}"` : ''}>
        <span class="fc-kind"><span class="fc-pill fc-k-${n.type}">${legend[n.type]}</span>${n.phase ? `<span class="fc-phase">${esc(n.phase)}</span>` : ''}</span>
        <button type="button" class="fc-card fc-t-${n.type}" data-set="e" data-i="${i}" aria-pressed="false" aria-haspopup="dialog">
          <span class="fc-ic">${icon(n)}</span>
          <span class="fc-txt"><b>${esc(n.label)}</b><span class="fc-logos">${logoTiles(n.tool)}</span></span>
          <span class="fc-num">${pad2(i + 1)}</span>
        </button>
        ${n.loopTo ? `<p class="fc-loopnote">${loopText(n.loopTo)}</p>` : ''}
      </li>`;
    // A gate's dropped rows sit beside the next step, joined by a "dropped" branch.
    const drop = n.drops ? `
      <li class="fc-drop" data-from="${i}" style="grid-row:${row + 1}" aria-label="Dropped at step ${i + 1}">
        <span class="fc-kind"><span class="fc-pill fc-k-drop">Dropped</span></span>
        <div class="fc-dropcard">${n.drops.map((d) => `<span>${esc(d)}</span>`).join('')}</div>
      </li>` : '';
    return node + drop;
  }).join('');
  const base = cmp ? `
      <li class="fc-colh fc-colh-b" style="grid-row:1"><b>Typical outbound</b><span>what most teams run</span></li>
      <li class="fc-colh fc-colh-e" style="grid-row:1"><b>Signal engine</b><span>what I built</span></li>` + cmp.base.map((b, i) => `
      <li class="fc-base" data-i="${i}" style="grid-row:${i + 2}">
        <span class="fc-kind"><span class="fc-pill fc-k-base">Typical</span><span class="fc-phase">${esc(b.phase)}</span></span>
        <button type="button" class="fc-card fc-t-base" data-set="b" data-i="${i}" aria-pressed="false" aria-haspopup="dialog">
          <span class="fc-txt"><b>${esc(b.label)}</b><span class="fc-issue">${esc(b.tag)}</span></span>
          <span class="fc-num">${pad2(i + 1)}</span>
        </button>
      </li>`).join('') : '';
  const inbox = cmp ? `
    <div class="fc-inbox">
      <article class="fc-mail is-base" aria-label="The email typical outbound sends"><span class="fc-mail-h">What lands in the inbox <span class="wf2-sample">sample</span></span>${mailHtml(cmp.baseMail, list, true)}<p class="fc-mail-note"><span class="hl hl-merge">{merge}</span> is the only personal part</p></article>
      <article class="fc-mail is-engine" aria-label="The email the signal engine sends"><span class="fc-mail-h">What lands in the inbox <span class="wf2-sample">sample</span></span>${mailHtml(cmp.mail, list, false)}
        <p class="fc-mail-note"><span class="hl hl-signal">signal</span><span class="hl hl-person">person</span><span class="hl hl-ai">AI line</span> each highlight came from a step · open it to see which</p></article>
    </div>` : '';
  const panes = list.map((n, i) => pane(s, n, i, list.length)).join('') + (cmp ? cmp.base.map((b, i) => basePane(b, i, cmp.base.length, list[i])).join('') : '');
  const tabs = cmp ? `<div class="fc-tabs" role="group" aria-label="Show"><button type="button" data-view="b" aria-pressed="false">Typical outbound</button><button type="button" data-view="e" aria-pressed="true">Signal engine</button></div>` : '';
  return `<div class="fc-wrap reveal${cmp ? ' fc-compare' : ''}" data-wf data-view="e">${tabs}
    <div class="fc-canvas"><svg class="fc-wires" aria-hidden="true" focusable="false"></svg><div class="fc-labels" aria-hidden="true"></div><span class="fc-dot" aria-hidden="true"></span><ol class="fc-grid">${base}${items}</ol>${inbox}</div>
    <dialog class="fc-modal" aria-label="Step detail"><div class="fc-sheet glass">
      <button type="button" class="fc-x" aria-label="Close">×</button>${panes}
      <div class="wf-nav"><button type="button" class="wf-go" data-d="-1" aria-label="Previous step">←</button><button type="button" class="wf-go" data-d="1" aria-label="Next step">→</button></div>
    </div></dialog></div>`;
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
  const base = { label: k.label, source, trend: k.trend, trendLabels: k.trendLabels, delta: k.delta, deltaLabel: k.deltaLabel, lowerIsBetter: k.lowerIsBetter, viz: k.viz };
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
// Same markup as Slot.astro, for HTML built here.
const slotHtml = (label: string) => `<div class="slot" style="aspect-ratio:16/9" role="img" aria-label="Placeholder: ${esc(label)}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18v14H3zM8.5 10.5a1.5 1.5 0 1 0 0-.01M21 16l-5-5-9 8"/></svg><span>${esc(label)}</span></div>`;
// A screen: the real image (opens full size) or an empty placeholder.
export const shotHtml = (sh: string | Shot, note?: string) => typeof sh === 'string'
  ? `<figure>${slotHtml(sh)}<figcaption>${esc(note ?? sh)}</figcaption></figure>`
  : `<figure class="shot"><a href="${BASE}${esc(sh.src)}" target="_blank" rel="noopener" aria-label="${esc(sh.caption)}, open full size"><img src="${BASE}${esc(sh.src)}" alt="${esc(sh.alt)}" loading="lazy" decoding="async"></a><figcaption><span>${esc(sh.caption)}</span>${note ? `<small>${esc(note)}</small>` : ''}</figcaption></figure>`;
export function caseBody(s: System, part: 'all' | 'public' | 'private' = 'all'): string {
  const pub = `
  ${s.problem ? `<section class="block"><h2>The problem</h2><p class="lead">${mark(s.problem)}</p>${s.agentic ? `<div class="agentic glass"><span class="label">What “agentic” means here</span><p>${mark(s.agentic)}</p></div>` : ''}</section>` : ''}
  ${s.beforeAfter?.length ? `<section class="block"><h2>Before and after</h2><div class="ba reveal"><div class="ba-h" aria-hidden="true"><span></span><span>Before</span><span></span><span>After</span></div>${s.beforeAfter.map((r) => `<div class="ba-row glass">${r.topic ? `<h3 class="ba-t">${esc(r.topic)}</h3>` : '<span></span>'}<p class="ba-b"><span class="sr">Before: </span>${mark(r.before)}</p><span class="ba-arrow" aria-hidden="true">→</span><p class="ba-a"><span class="sr">After: </span>${mark(r.after)}</p></div>`).join('')}</div></section>` : ''}
  ${signals(s)}
  ${s.nodes ? `<section class="block"><h2>The system <span class="muted">· ${s.compare ? 'typical outbound vs the signal engine, open any step' : 'open any step'}</span></h2>${workflow(s)}${s.strip ? `<div class="dstrip reveal"><span>${esc(s.strip.title)}</span><ul>${s.strip.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>` : ''}</section>` : ''}
  ${s.copyTest ? `<section class="block"><h2>${esc(s.copyTest.title)} <span class="muted">· sample</span></h2><p class="ct-cap">${esc(s.copyTest.caption)}</p><div class="ct reveal">${s.copyTest.variants.map((v) => `<article class="ct-mail"><span class="ct-h"><b>${esc(v.tag)}</b>${esc(v.name)}<span class="wf2-sample">sample</span></span><p class="fc-subj"><span>Subject</span> ${mergeHl(v.subject)}</p><p>${mergeHl(v.body)}</p></article>`).join('')}</div>${s.copyTest.note ? `<p class="ct-note">${esc(s.copyTest.note)}</p>` : ''}</section>` : ''}
  ${s.panel ? `<section class="block"><h2>${esc(s.panel.title)}</h2><div class="cp glass"><p>${mark(s.panel.body)}</p>${s.shots?.[0] ? shotHtml(s.shots[0], s.shotsNote) : ''}</div></section>` : ''}`;
  const kpis = (s.kpis ?? (s.metric ? [s.metric] : [])).map(kpiTileHtml).join('');
  const priv = `
  ${part !== 'all' && kpis ? `<section class="block"><h2>Numbers</h2><div class="kt-strip">${kpis}</div></section>` : ''}
  ${s.decisions ? `<section class="block"><h2>Decisions that mattered</h2><div class="grid2">${s.decisions.map((d) => `<div class="glass card"><span class="label">Decision</span><h3>${esc(d.title)}</h3><p>${esc(d.why)}</p></div>`).join('')}</div></section>` : ''}
  ${s.result?.length ? `<section class="block"><h2>Result</h2><div class="glass card"><ul class="list">${s.result.map((r) => `<li>${mark(r)}</li>`).join('')}</ul></div></section>` : ''}
  ${s.broke ? `<section class="block"><h2>What broke, and what I changed</h2><div class="glass card broke">${Array.isArray(s.broke) ? `<ol class="broke-list">${s.broke.map((b) => { const k = b.indexOf('. '); return `<li>${k > 0 ? `<b>${mark(b.slice(0, k + 1))}</b> ${mark(b.slice(k + 2))}` : mark(b)}</li>`; }).join('')}</ol>` : `<p>${mark(s.broke)}</p>`}</div></section>` : ''}
  ${s.next ? `<section class="block"><h2>What's next</h2><div class="glass card next"><p>${mark(s.next)}</p></div></section>` : ''}
  ${s.related ? `<section class="block"><p class="related glass">${mark(s.related.text)} <a href="${BASE}systems/?case=${encodeURIComponent(s.related.slug)}">${esc(s.related.label)} →</a></p></section>` : ''}
  ${s.quote ? `<section class="block"><figure class="glass case-quote"><blockquote>“${esc(s.quote.text)}”</blockquote><figcaption>${esc(s.quote.who)}</figcaption></figure></section>` : ''}
  ${part !== 'all' && s.shots ? `<section class="block"><h2>Screens</h2><div class="shots">${s.shots.slice(s.panel ? 1 : 0).map((c) => shotHtml(c, s.shotsNote)).join('')}</div></section>` : ''}`;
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
