// A small clickable inbox for a case page: a list of emails on the left, the open one on the right.
// Every email is drawn in HTML (no screenshots). Sample data only, and the block says so.
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export type MailReply = { kind: 'reply'; name: string; role: string; campaign: string; step: string; text: string; suggested: string[] };
export type MailClientReport = { kind: 'report'; week: string; kpis: { value: string; label: string }[]; campaigns: { name: string; type: string; left: number; of: number }[] };
export type MailInternal = { kind: 'internal'; week: string; total: string; kpis: { value: string; label: string; warn?: boolean }[]; onboarding: { step: string; count: number }[]; accounts: { name: string; linkedin: 'ok' | 'off'; replies: number; left: number; of: number }[] };
export type MailDisconnect = { kind: 'disconnect'; account: string; since: string; steps: string[] };
export type MailItem = { audience: 'Client' | 'Team'; from: string; subject: string; preview: string; time: string; unread?: boolean; body: MailReply | MailClientReport | MailInternal | MailDisconnect };
export type Mailbox = { title: string; intro: string; note: string; items: MailItem[] };

const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 2);
const bar = (left: number, of: number) => { const p = Math.round((left / of) * 100); return `<span class="mb-bar${p < 20 ? ' low' : ''}"><i style="width:${p}%"></i></span>`; };

function body(b: MailItem['body'], i: number): string {
  if (b.kind === 'reply') return `
    <h3>${esc(b.name.split(' ')[0])} replied to your campaign</h3>
    <p class="mb-sub">Campaign: ${esc(b.campaign)}. ${esc(b.step)}.</p>
    <div class="mb-person"><span class="mb-av">${esc(initials(b.name))}</span><div><b>${esc(b.name)}</b><span>${esc(b.role)}</span></div></div>
    <blockquote class="mb-quote">"${esc(b.text)}"</blockquote>
    <div class="mb-ai" data-mb-ai>
      <div class="mb-ai-h"><span>Suggested reply, written by AI</span>${b.suggested.length > 1 ? `<button type="button" class="mb-mini" data-mb-next>Another version ↻</button>` : ''}</div>
      ${b.suggested.map((t, k) => `<p class="mb-ai-t"${k ? ' hidden' : ''}>${esc(t)}</p>`).join('')}
      <p class="mb-ai-f">The client edits it and sends it from LinkedIn.</p>
    </div>
    <div class="mb-btns"><button type="button" class="mb-btn" data-mb-send>Reply in LinkedIn</button><span class="mb-btn g">See the conversation</span></div>`;
  if (b.kind === 'report') return `
    <h3>Your week on LinkedIn</h3>
    <p class="mb-sub">${esc(b.week)}. All campaigns on your account.</p>
    <div class="mb-kpis">${b.kpis.map((k) => `<div><b>${esc(k.value)}</b><span>${esc(k.label)}</span></div>`).join('')}</div>
    <p class="mb-lab">Leads left by campaign</p>
    <ul class="mb-camps">${b.campaigns.map((c) => `<li><span>${esc(c.name)}<small>${esc(c.type)}</small></span>${bar(c.left, c.of)}<em>${c.left}</em></li>`).join('')}</ul>`;
  if (b.kind === 'internal') return `
    <h3>All clients, ${esc(b.week)}</h3>
    <p class="mb-sub">Internal report for the team. ${esc(b.total)}.</p>
    <div class="mb-kpis">${b.kpis.map((k) => `<div${k.warn ? ' class="warn"' : ''}><b>${esc(k.value)}</b><span>${esc(k.label)}</span></div>`).join('')}</div>
    <p class="mb-lab">Onboarding right now</p>
    <ol class="mb-pipe">${b.onboarding.map((o) => `<li><b>${o.count}</b><span>${esc(o.step)}</span></li>`).join('')}</ol>
    <p class="mb-lab">Accounts that need a look first</p>
    <table class="mb-tbl"><thead><tr><th>Client</th><th>LinkedIn</th><th>Replies</th><th>Leads left</th></tr></thead><tbody>
    ${b.accounts.map((a) => `<tr><td>${esc(a.name)}</td><td><span class="mb-st ${a.linkedin}">${a.linkedin === 'ok' ? 'Connected' : 'Disconnected'}</span></td><td>${a.replies}</td><td>${bar(a.left, a.of)}<em>${a.left}</em></td></tr>`).join('')}
    </tbody></table>`;
  return `
    <h3>LinkedIn disconnected: ${esc(b.account)}</h3>
    <p class="mb-sub">Alert for the team. Nothing is being sent from this account ${esc(b.since)}.</p>
    <div class="mb-alert"><span class="mb-st off">Disconnected</span><b>${esc(b.account)}</b></div>
    <p class="mb-lab">What happens next</p>
    <ol class="mb-steps">${b.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`;
}

export function mailboxHtml(m: Mailbox): string {
  const list = m.items.map((it, i) => `
    <button type="button" class="mb-row${i === 0 ? ' on' : ''}${it.unread ? ' unread' : ''}" role="tab" aria-selected="${i === 0}" aria-controls="mb-p${i}" id="mb-t${i}" data-mb="${i}" tabindex="${i === 0 ? 0 : -1}">
      <span class="mb-aud ${it.audience === 'Team' ? 'team' : ''}">${it.audience}</span>
      <span class="mb-from">${esc(it.from)}</span><span class="mb-time">${esc(it.time)}</span>
      <span class="mb-subj">${esc(it.subject)}</span><span class="mb-prev">${esc(it.preview)}</span>
    </button>`).join('');
  const panes = m.items.map((it, i) => `
    <div class="mb-pane" role="tabpanel" id="mb-p${i}" aria-labelledby="mb-t${i}"${i === 0 ? '' : ' hidden'}>
      <div class="mb-mail">
        <div class="mb-hdr"><span class="mb-logo"></span><span>Agency brand</span><small>${it.audience === 'Team' ? 'Internal' : 'To the client'}</small></div>
        <div class="mb-in">${body(it.body, i)}</div>
      </div>
    </div>`).join('');
  return `<section class="block"><h2>${esc(m.title)} <span class="muted">click an email</span></h2>
  <div class="mbx glass" data-mbx>
    <div class="mb-side">
      <p class="mb-intro">${esc(m.intro)}</p>
      <div class="mb-list" role="tablist" aria-label="Emails">${list}</div>
    </div>
    <div class="mb-read">${panes}<p class="mb-note">${esc(m.note)}</p></div>
  </div></section>`;
}
