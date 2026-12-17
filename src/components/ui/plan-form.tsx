// "Plan my fix": a short questionnaire (after the chatcn Questionnaire, rebuilt in the site's plain CSS, classes .pf-*)
// that ends in an open description and an email. On submit, /api/plan (a Cloudflare Pages Function) asks OpenAI for a
// plan: a short brief shown here, and a full report (phases, tools, costs, usage) emailed to the visitor.
import { type FormEvent, useEffect, useRef, useState } from "react";
import { IndeterminateBar, PulseDots } from "./loader";

type Problem = { id: string; title: string };
type Plan = {
  headline: string;
  diagnosis: string;
  steps: { title: string; detail: string }[];
  stack: { tool: string; role: string; status: "keep" | "add" | "optional" }[];
  budget: { build: string; tools_monthly: string; note: string };
  timeline: string;
  related?: { kind: "case" | "automation"; title: string; href: string; why: string }[];
  problem?: string;           // their problem in one line (overview)
  intro?: string;             // personal opening, written after reading their site
  hours?: string;             // estimated build hours (the build price is hours x rate)
  scope_note?: string;        // part of the request this plan leaves out (e.g. a website build)
  first_three_months?: string; // build + 3 months of tools (overview)
};

// What the wait looks like: one line at a time, roughly in step with what the model is doing.
const WAIT = ["Reading your answers", "Looking at your website", "Matching it to systems I've built", "Choosing the tools", "Pricing the tools and the build", "Writing your plan"];

const STACK: { group: string; tools: string[] }[] = [
  { group: "CRM", tools: ["HubSpot", "Salesforce", "Pipedrive", "Zoho CRM", "Close", "Attio", "GoHighLevel", "Airtable", "Mostly spreadsheets"] },
  { group: "Data and enrichment", tools: ["Clay", "Apollo", "ZoomInfo", "Lusha", "Prospeo", "Hunter", "Sales Navigator", "Apify"] },
  { group: "Email sending", tools: ["Lemlist", "Smartlead", "Instantly", "PlusVibe", "Outreach", "Salesloft", "Google Workspace", "Microsoft 365"] },
  { group: "LinkedIn", tools: ["Expandi", "HeyReach", "Dripify", "PhantomBuster"] },
  { group: "Automation and AI", tools: ["Make", "n8n", "Zapier", "ChatGPT / OpenAI", "Claude"] },
  { group: "Calls, website and chat", tools: ["Aircall", "Twilio", "RB2B", "Calendly", "Slack", "Intercom"] },
];
const TEAMS = ["Just me", "2–10", "11–50", "50+"];
const BUDGETS = ["Under $1K", "$1K–3K", "$3K–7K", "$7K–15K", "$15K+", "Not sure yet"];
const TIMELINES = ["As soon as possible", "This month", "This quarter", "Just exploring"];

// The last plan is kept in this browser only (localStorage, no cookie), so a refresh or a later visit shows it again.
// "Start over" deletes it. Old entries expire after 90 days.
const SAVE_KEY = "pf-plan-v1";
const SAVE_DAYS = 90;
type Saved = { plan: Plan | null; emailed: boolean; email: string; at: number };
const loadSaved = (): Saved | null => {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null") as Saved | null;
    if (!s || Date.now() - s.at > SAVE_DAYS * 86_400_000) { localStorage.removeItem(SAVE_KEY); return null; }
    return s;
  } catch { return null; }
};
const store = (s: Saved | null) => {
  try { s ? localStorage.setItem(SAVE_KEY, JSON.stringify(s)) : localStorage.removeItem(SAVE_KEY); } catch { /* private mode or storage full: nothing to keep */ }
};

type Answers = { problems: string[]; stack: string[]; team: string; budget: string; timeline: string };
const STEPS = ["problems", "stack", "team", "budget", "details"] as const;

export function PlanForm({ problems, bookingUrl, email }: { problems: Problem[]; bookingUrl: string; email: string }) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>({ problems: [], stack: [], team: "", budget: "", timeline: "" });
  const [form, setForm] = useState({ description: "", email: "", name: "", company: "", url: "", website: "" });
  const [notFit, setNotFit] = useState("");
  const [otherTools, setOtherTools] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [plan, setPlan] = useState<Plan | null>(null);
  const [emailed, setEmailed] = useState(false);
  const [tick, setTick] = useState(0);
  const [savedEmail, setSavedEmail] = useState("");
  const first = useRef(true);
  const restored = useRef(false);

  // Read after mount, so the server-rendered form and the first client render match.
  useEffect(() => {
    const s = loadSaved();
    if (!s) return;
    restored.current = true; // a restored plan shouldn't grab focus on page load
    setPlan(s.plan); setEmailed(s.emailed); setSavedEmail(s.email); setState("done");
  }, []);
  const head = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state !== "sending") return;
    setTick(0);
    const t = setInterval(() => setTick((n) => Math.min(n + 1, WAIT.length - 1)), 4500);
    return () => clearInterval(t);
  }, [state]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (restored.current) { restored.current = false; return; }
    head.current?.focus({ preventScroll: true });
  }, [step, state]);

  const toggle = (key: "problems" | "stack", v: string) =>
    setA((s) => ({ ...s, [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v] }));
  const pick = (key: "team" | "budget" | "timeline", v: string) => setA((s) => ({ ...s, [key]: s[key] === v ? "" : v }));

  const canNext = step === 0 ? a.problems.length > 0 : true;
  const last = step === STEPS.length - 1;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!last) { if (canNext) setStep(step + 1); return; }
    setError("");
    if (form.description.trim().length < 20) return setError("Tell me a little more about the problem (a sentence or two).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) return setError("Please enter a valid email so I can reply.");
    setState("sending");
    try {
      const r = await fetch("/api/plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...a, stack: [...a.stack, ...otherTools.split(",").map((t) => t.trim()).filter(Boolean)], ...form }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setNotFit(data.message ?? "");
      setPlan(data.brief ?? null);
      setEmailed(Boolean(data.emailed));
      store({ plan: data.brief ?? null, emailed: Boolean(data.emailed), email: form.email.trim(), at: Date.now() });
      setState("done");
    } catch (err) {
      setError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : "Could not send. Please try again, or email me directly.");
      setState("error");
    }
  }

  // Start over wipes every answer, so nothing from the last request is sent with the next one.
  const reset = () => { setNotFit(""); setA({ problems: [], stack: [], team: "", budget: "", timeline: "" }); setForm({ description: "", email: form.email, name: "", company: "", url: "", website: "" }); setOtherTools(""); store(null); setSavedEmail(""); setStep(0); setState("idle"); setPlan(null); setEmailed(false); setError(""); };
  const to = form.email.trim() || savedEmail;

  if (state === "sending") {
    return (
      <div className="pf-card pf-wait">
        <PulseDots label="Writing your plan" />
        <p className="pf-wait-line" aria-live="polite" key={tick}>{WAIT[tick]}…</p>
        <IndeterminateBar />
        <p className="pf-fine">Usually 20–40 seconds. The full report goes to {to}.</p>
      </div>
    );
  }

  if (state === "done") {
    return (
      <div className="pf-card pf-result" aria-live="polite">
        <p className="pf-kicker">{plan ? "A first take" : "Got it"}</p>
        <h3 className="pf-h" tabIndex={-1} ref={head}>{plan ? plan.headline : notFit ? "Thanks for reaching out." : "Thanks. Your details are with me."}</h3>
        {plan?.intro && <p className="pf-intro">{plan.intro}</p>}
        {plan?.scope_note && <p className="pf-scope">{plan.scope_note}</p>}
        {plan ? (
          <>
            <section className="pf-glance" aria-label="At a glance">
              <h4>At a glance</h4>
              <dl>
                {plan.problem && <div className="pf-g-wide"><dt>Your problem</dt><dd>{plan.problem}</dd></div>}
                <div className="pf-g-wide"><dt>The fix</dt><dd>{plan.headline}</dd></div>
                <div><dt>Tools</dt><dd>{(() => { const k = plan.stack.filter((t) => t.status === "keep").length, n = plan.stack.length - k; return [k && `${k} you have`, n && `${n} new`].filter(Boolean).join(" · ") || "—"; })()}</dd></div>
                <div><dt>Build</dt><dd>{plan.budget.build}{plan.hours && <small className="pf-hrs">{plan.hours} h × $35</small>}</dd></div>
                <div><dt>Tools / month</dt><dd>{plan.budget.tools_monthly}</dd></div>
                {plan.first_three_months && <div><dt>Build + 3 months</dt><dd>{plan.first_three_months}</dd></div>}
                <div><dt>First version</dt><dd>{plan.timeline}</dd></div>
                {plan.related?.[0] && <div className="pf-g-wide"><dt>Closest thing I've built</dt><dd><a href={plan.related[0].href}>{plan.related[0].title}</a></dd></div>}
              </dl>
            </section>
            <p className="pf-diag">{plan.diagnosis}</p>
            <div className="pf-grid">
              <section>
                <h4>How I'd approach it</h4>
                <ol className="pf-steps">
                  {plan.steps.map((s, i) => <li key={i}><b>{s.title}</b><span>{s.detail}</span></li>)}
                </ol>
              </section>
              <section>
                <h4>Tool stack</h4>
                <ul className="pf-stack">
                  {plan.stack.map((t, i) => (
                    <li key={i}><b>{t.tool}</b><span>{t.role}</span><em className={`pf-st pf-st-${t.status}`}>{t.status === "keep" ? "you have it" : t.status}</em></li>
                  ))}
                </ul>
                <p className="pf-note">{plan.budget.note}</p>
              </section>
            </div>
            {plan.related && plan.related.length > 0 && (
              <section className="pf-related">
                <h4>Close to what I've already built</h4>
                <ul>
                  {plan.related.map((w, i) => (
                    <li key={i}><a href={w.href}><em>{w.kind === "case" ? "Case study" : "Automation"}</em><b>{w.title}</b><span>{w.why}</span></a></li>
                  ))}
                </ul>
              </section>
            )}
            <div className="pf-mail">
              <b>{emailed ? "The full report is in your inbox" : "The full report is on its way"}</b>
              <span>{emailed
                ? `Sent to ${to}: the build phase by phase, every tool with its plan, monthly cost and expected usage, the total cost picture, risks and week one.`
                : `I'll send the full version, with every tool's plan, monthly cost and usage, to ${to} personally within a working day.`}</span>
            </div>
            <p className="pf-fine">Written by AI from your answers and my own price list. It's a starting point, not a quote.</p>
          </>
        ) : (
          <p className="pf-diag">{notFit || `I'll read it and reply to ${to} within a working day with how I'd approach it.`}</p>
        )}
        <div className="pf-actions">
          <a className="btn" href={bookingUrl}>Book a call</a>
          <button type="button" className="btn btn-ghost" onClick={reset}>Start over</button>
        </div>
      </div>
    );
  }

  const name = STEPS[step];
  return (
    <form className="pf-card" onSubmit={submit} noValidate>
      <div className="pf-top">
        <span className="pf-count">{step + 1} / {STEPS.length}</span>
        <div className="pf-bar" role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1}>
          <i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>

      {name === "problems" && (
        <fieldset className="pf-step">
          <legend><h3 className="pf-h" tabIndex={-1} ref={head}>What's getting in the way?</h3><span className="pf-sub">Pick any that fit.</span></legend>
          <div className="pf-opts">
            {[...problems.map((p) => p.title), "Something else"].map((t) => (
              <button type="button" key={t} className="pf-opt" aria-pressed={a.problems.includes(t)} onClick={() => toggle("problems", t)}>{t}</button>
            ))}
          </div>
        </fieldset>
      )}

      {name === "stack" && (
        <fieldset className="pf-step">
          <legend><h3 className="pf-h" tabIndex={-1} ref={head}>What do you use today?</h3><span className="pf-sub">Skip if you're not sure.</span></legend>
          {STACK.map((g) => (
            <div className="pf-group" key={g.group}>
              <p className="pf-label">{g.group}</p>
              <div className="pf-opts">
                {g.tools.map((t) => (
                  <button type="button" key={t} className="pf-opt" aria-pressed={a.stack.includes(t)} onClick={() => toggle("stack", t)}>{t}</button>
                ))}
              </div>
            </div>
          ))}
          <label className="pf-field"><span>Anything else? <small>separate with commas</small></span><input value={otherTools} maxLength={300} placeholder="e.g. Monday, Reply.io, Gong" onChange={(e) => setOtherTools(e.target.value)} /></label>
        </fieldset>
      )}

      {name === "team" && (
        <fieldset className="pf-step">
          <legend><h3 className="pf-h" tabIndex={-1} ref={head}>How big is the sales team?</h3></legend>
          <div className="pf-opts">
            {TEAMS.map((t) => <button type="button" key={t} className="pf-opt" aria-pressed={a.team === t} onClick={() => pick("team", t)}>{t}</button>)}
          </div>
          <p className="pf-label">When do you want it working?</p>
          <div className="pf-opts">
            {TIMELINES.map((t) => <button type="button" key={t} className="pf-opt" aria-pressed={a.timeline === t} onClick={() => pick("timeline", t)}>{t}</button>)}
          </div>
        </fieldset>
      )}

      {name === "budget" && (
        <fieldset className="pf-step">
          <legend><h3 className="pf-h" tabIndex={-1} ref={head}>Roughly what budget do you have?</h3><span className="pf-sub">For the build. The plan will fit inside it.</span></legend>
          <div className="pf-opts">
            {BUDGETS.map((t) => <button type="button" key={t} className="pf-opt" aria-pressed={a.budget === t} onClick={() => pick("budget", t)}>{t}</button>)}
          </div>
        </fieldset>
      )}

      {name === "details" && (
        <div className="pf-step">
          <h3 className="pf-h" tabIndex={-1} ref={head}>Describe it in your words</h3>
          <label className="pf-field">
            <span>What's happening, and what would good look like?</span>
            <textarea rows={5} maxLength={2000} value={form.description} placeholder="We get 200 demo requests a month but half sit in HubSpot for days…" onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </label>
          <div className="pf-row">
            <label className="pf-field"><span>Email <small>the full report goes here</small></span><input type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
            <label className="pf-field"><span>Name <small>optional</small></span><input autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label className="pf-field"><span>Company <small>optional</small></span><input autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></label>
            <label className="pf-field"><span>Website <small>optional</small></span><input type="text" inputMode="url" autoComplete="url" placeholder="yourcompany.com" aria-describedby="pf-url-hint" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} /></label>
          </div>
          <p className="pf-hint" id="pf-url-hint">Add your website and I'll look at it to tailor the plan.</p>
          <label className="pf-hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></label>
        </div>
      )}

      {error && <p className="pf-err" role="alert">{error}</p>}

      <div className="pf-actions">
        {step > 0 && <button type="button" className="btn btn-ghost" onClick={() => { setError(""); setStep(step - 1); }} disabled={state === "sending"}>Back</button>}
        <button type="submit" className="btn" disabled={!canNext || state === "sending"}>
          {last ? "Get my plan" : "Next"}
        </button>
        {last && <span className="pf-fine">A short plan shows here. The full report, with tools and costs, goes to your email. <a href={`mailto:${email}`}>Rather just email?</a></span>}
      </div>
    </form>
  );
}

export default PlanForm;
