import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';

/*
 * Email Draft, adapted for the A/B/C copy test on a case page.
 * The gray tray holds the campaign the draft belongs to; the card holds the email. Switch the prospect,
 * switch the variant, and flip between filled values and the raw {variables}. Every variable is highlighted
 * in the colour of the step it comes from, and the legend under the card names that source.
 * "Approve for test" folds the card into a one-line receipt with Undo; heights glide throughout.
 * Plain CSS (no Tailwind), themed with the site's own tokens. Everything shown is sample data.
 */

export type DraftContact = { name: string; email: string; values: Record<string, string> };
export type DraftVariant = { tag: string; name: string; subject: string; body: string };
export type DraftSource = { key: string; label: string; from: string };

export type EmailDraftProps = {
  reference: string;
  account: string;
  status?: string;
  agent?: string;
  contacts: DraftContact[];
  variants: DraftVariant[];
  sources: DraftSource[];
  className?: string;
};

const initials = (name: string) =>
  name.trim().split(/\s+/).map((w) => w.match(/[\p{L}\p{N}]/u)?.[0] ?? '').join('').slice(0, 2).toUpperCase();

type Phase = 'draft' | 'sending' | 'approved' | 'skipped';

export function EmailDraft({ reference, account, status = 'A/B/C test', agent = 'Copy agent', contacts, variants, sources, className }: EmailDraftProps) {
  const [to, setTo] = useState(0);
  const [v, setV] = useState(0);
  const [raw, setRaw] = useState(false);
  const [menu, setMenu] = useState(false);
  const [phase, setPhase] = useState<Phase>('draft');
  const [key, setKey] = useState(0);
  const inner = useRef<HTMLDivElement>(null);
  const outer = useSmoothHeight(inner);
  const menuRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const c = contacts[to], variant = variants[v];
  const idx = Object.fromEntries(sources.map((s, i) => [s.key, i]));

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!menu) return;
    const onDown = (e: PointerEvent) => { if (!menuRef.current?.contains(e.target as Node)) setMenu(false); };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [menu]);

  // {Variable} → a highlighted span, coloured by the step it comes from
  const fill = (t: string) =>
    t.split(/(\{[A-Za-z_]+\})/g).map((part, i) => {
      const m = part.match(/^\{([A-Za-z_]+)\}$/);
      if (!m) return part;
      const k = m[1], s = sources[idx[k]];
      return (
        <span key={i} className="ui-ed__var" data-s={idx[k] ?? 0} title={s ? `${s.label} · from ${s.from}` : k}>
          {raw ? part : c.values[k] ?? part}
        </span>
      );
    });

  const pick = (i: number) => { if (i === v) return; setV(i); setKey((n) => n + 1); };
  const approve = () => {
    if (phase !== 'draft') return;
    setPhase('sending');
    timer.current = window.setTimeout(() => setPhase('approved'), 800);
  };
  const open = phase === 'draft' || phase === 'sending';
  const badge = phase === 'approved' ? { text: 'Approved', tone: 'ok' } : phase === 'skipped' ? { text: 'Skipped', tone: 'muted' } : { text: 'Waiting for my approval', tone: 'warn' };

  return (
    <div className={['ui-ed', className].filter(Boolean).join(' ')}>
      <div className="ui-ed__record">
        <div className="ui-ed__ref">
          <span className="ui-ed__id">{reference}</span>
          <span className="ui-ed__status">{status}</span>
          <span className="ui-ed__amount">sample</span>
        </div>
        <span className="ui-ed__account">{account}</span>
      </div>

      <div className="ui-ed__outer" ref={outer}>
        <div ref={inner}>
          {open ? (
            <div className="ui-ed__card" data-sending={phase === 'sending' ? '' : undefined}>
              <div className="ui-ed__meta">
                <div className="ui-ed__to" ref={menuRef}>
                  <span className="ui-ed__label">to</span>
                  <button type="button" className="ui-ed__recipient" aria-haspopup="listbox" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
                    <span className="ui-ed__name">{c.name}</span> <span className="ui-ed__email">({c.email})</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
                  </button>
                  {menu && (
                    <ul className="ui-ed__menu" role="listbox" aria-label="Prospect">
                      {contacts.map((p, i) => (
                        <li key={p.email}>
                          <button type="button" role="option" aria-selected={i === to} onClick={() => { setTo(i); setMenu(false); }}>
                            <span className="ui-ed__avatar" aria-hidden="true">{initials(p.name)}</span>
                            <span className="ui-ed__menu-text">{p.name}<small>{Object.values(p.values).slice(1).join(' · ')}</small></span>
                            {i === to && <svg className="ui-ed__tick" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9" /></svg>}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="ui-ed__view" role="group" aria-label="Show">
                  <button type="button" aria-pressed={!raw} onClick={() => setRaw(false)}>Values</button>
                  <button type="button" aria-pressed={raw} onClick={() => setRaw(true)}>{'{ }'}</button>
                </div>
              </div>

              <div className="ui-ed__body" key={key}>
                <p className="ui-ed__subj"><span>Subject</span> {fill(variant.subject)}</p>
                <p className="ui-ed__text">{fill(variant.body)}</p>
              </div>

              <div className="ui-ed__actions">
                <div className="ui-ed__tones" role="group" aria-label="Variant">
                  {variants.map((x, i) => (
                    <button key={x.tag} type="button" aria-pressed={i === v} onClick={() => pick(i)} title={x.name}>
                      <b>{x.tag}</b><span className="ui-ed__tone-name">{x.name}</span>
                    </button>
                  ))}
                </div>
                <div className="ui-ed__buttons">
                  <button type="button" className="ui-ed__secondary" onClick={() => setPhase('skipped')} disabled={phase === 'sending'}>Skip</button>
                  <button type="button" className="ui-ed__primary" onClick={approve} disabled={phase === 'sending'}>
                    {phase === 'sending' ? <><span className="ui-ed__spinner" aria-hidden="true" />Approving</> : 'Approve for test'}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="ui-ed__receipt" role="status">
              <span className="ui-ed__receipt-icon" data-tone={phase === 'approved' ? 'ok' : 'muted'} aria-hidden="true">
                <Icon>{phase === 'approved' ? <path d="m6 12.5 4 4 8-9" /> : <path d="M7 7l10 10M17 7 7 17" />}</Icon>
              </span>
              <span className="ui-ed__receipt-text">
                {phase === 'approved' ? <>Variant <b>{variant.tag}</b> goes to an inbox placement test first</> : 'Variant skipped'}
              </span>
              <button type="button" className="ui-ed__undo" onClick={() => setPhase('draft')}>Undo</button>
            </div>
          )}
        </div>
      </div>

      <div className="ui-ed__foot">
        <span className="ui-ed__agent">{agent}</span>
        <span className="ui-ed__badge" data-tone={badge.tone} key={badge.text}>{badge.text}</span>
      </div>
      <ul className="ui-ed__legend" aria-label="Where each variable comes from">
        {sources.map((s, i) => (
          <li key={s.key} data-s={i}><span className="ui-ed__dot" aria-hidden="true" /><code>{`{${s.key}}`}</code><span>{s.from}</span></li>
        ))}
      </ul>
    </div>
  );
}

const Icon = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>;

function useSmoothHeight(inner: RefObject<HTMLElement | null>) {
  const outer = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const sync = () => { o.style.height = `${i.offsetHeight}px`; };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(i);
    const frame = requestAnimationFrame(() => o.setAttribute('data-smooth', ''));
    return () => { ro.disconnect(); cancelAnimationFrame(frame); };
  }, [inner]);
  return outer;
}

export default EmailDraft;
