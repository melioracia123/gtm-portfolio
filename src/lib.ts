import { webcrypto as crypto } from 'node:crypto';
import type { System } from './data/types';
import { problems } from './data/site';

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

// One SVG connector between two steps, kept in the same list item as the step it points to so a wrapped row never ends on a dangling arrow. The light runs along it once, in order, when the diagram enters view.
const STEP = 0.45;
const connector = (i: number) => `<span class="arrow" aria-hidden="true" style="--d:${((i - 1) * STEP + 0.1).toFixed(2)}s"><svg viewBox="0 0 48 16" focusable="false"><defs><linearGradient id="beam-${i}" gradientUnits="userSpaceOnUse" x1="2" y1="8" x2="45" y2="8"><stop offset="0" stop-color="var(--acc)" stop-opacity="0"/><stop offset=".6" stop-color="var(--acc)"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><path class="c-track" d="M2 8H45"/><path class="c-head" d="M40 3.5 45 8l-5 4.5"/><path class="c-light" d="M2 8H45" pathLength="100" style="stroke:url(#beam-${i})"/></svg></span>`;

const legend: Record<string, string> = { trigger: 'Trigger', step: 'Step', ai: 'AI', gate: 'Gate', output: 'Output' };

// The case body as an HTML string, so locked cases can be encrypted whole.
export function caseBody(s: System, part: 'all' | 'public' | 'private' = 'all'): string {
  const nodes = (s.nodes ?? []).map((n, i) => `
    <li><button class="node node-${n.type}" data-i="${i}" aria-expanded="${i === 0}">
      <span class="node-type">${legend[n.type]}</span><span class="node-label">${esc(n.label)}</span><span class="node-tool">${esc(n.tool)}</span>
    </button></li>`).map((h, i) => h.replace('<li>', `<li style="--d:${(i * STEP).toFixed(2)}s">${i ? connector(i) : ''}`)).join('');
  const details = (s.nodes ?? []).map((n, i) => `<div class="node-detail" data-i="${i}" ${i ? 'hidden' : ''}><strong>${esc(n.label)}</strong> · <span class="muted">${esc(n.tool)}</span><p>${mark(n.detail)}</p></div>`).join('');
  const pub = `
  ${s.problem ? `<section class="block"><h2>The problem</h2><p class="lead">${mark(s.problem)}</p></section>` : ''}
  ${s.nodes ? `<section class="block"><h2>The system <span class="muted">· click a step</span></h2>
    <div class="diagram glass reveal"><ol class="flow">${nodes}</ol>${details}
    <p class="legend">${Object.entries(legend).map(([k, v]) => `<span class="lg lg-${k}">${v}</span>`).join('')}</p></div></section>` : ''}`;
  const kpis = (s.kpis ?? (s.metric ? [s.metric] : [])).map((k) => `<div class="glass kpi-card${isPending(k.value) ? ' is-tbc' : ''}"><span class="label">${esc(k.label)}</span><b data-count>${mark(k.value)}</b><small>${mark(k.source)}</small></div>`).join('');
  const priv = `
  ${part !== 'all' && kpis ? `<section class="block"><h2>Numbers</h2><div class="kpi-strip">${kpis}</div></section>` : ''}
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
