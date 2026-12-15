// Automation recipe card, adapted from 21st.dev "automation10" for this site:
// plain CSS (public/styles.css, .a10-*) instead of Tailwind, our own logos instead of presets,
// a When/Then rail instead of an install count, and a case link as the call to action.
// Rendered by Astro without a client directive, so it ships as static HTML with no JS.
import { ArrowRight, ArrowUpRight, Zap } from "lucide-react";

export interface A10App { image?: string; alt: string; tone?: string }
export interface Automation10Props {
  id: string;
  apps: A10App[];
  name: string;
  description?: string;
  when: string;
  then: string[];
  result: string;
  outcome: string;
  outcomeKey: string;
  project: string;
  cta?: { label: string; href: string };
  saves?: string;
  wide?: boolean;
  full?: boolean;
  compact?: boolean;
  data?: Record<string, string>;
}

function AppIcon({ app }: { app: A10App }) {
  return (
    <span className="a10-app" data-p={app.tone} title={app.alt}>
      {app.image ? <img src={app.image} alt={app.alt} width={16} height={16} loading="lazy" /> : <span className="a10-app-tx">{app.alt.slice(0, 2)}</span>}
    </span>
  );
}

export function Automation10({ id, apps, name, description, when, then, result, outcome, outcomeKey, project, cta, saves, wide, full, compact, data = {} }: Automation10Props) {
  const steps = [when, ...then, result];
  const attrs = Object.fromEntries(Object.entries(data).map(([k, v]) => [`data-${k}`, v]));
  return (
    <article className={["a10", wide && !compact ? "is-wide" : "", full && wide && !compact ? "is-full" : "", compact ? "is-compact" : ""].filter(Boolean).join(" ")} tabIndex={0} aria-labelledby={`a10-${id}`} {...attrs}>
      <div className="a10-top">
        <div className="a10-apps">
          {apps.map((a, i) => (
            <span key={i} className="a10-app-wrap">
              <AppIcon app={a} />
              {i < apps.length - 1 && <ArrowRight className="a10-app-arrow" aria-hidden="true" />}
            </span>
          ))}
        </div>
        <span className="a10-pill" data-o={outcomeKey}>{outcome}</span>
      </div>
      <h3 id={`a10-${id}`} className="a10-name">{name}</h3>
      {description && <p className="a10-desc">{description}</p>}
      <ol className="a10-rail" aria-label="What happens" style={{ ["--n" as any]: steps.length }}>
        {steps.map((s, i) => {
          const kind = i === 0 ? "when" : i === steps.length - 1 ? "result" : "then";
          return (
            <li key={i} className={`a10-step is-${kind}`} style={{ ["--i" as any]: i }}>
              <span className="a10-dot" aria-hidden="true">{i === 0 ? <Zap /> : null}</span>
              <span className="a10-k">{kind === "when" ? "When" : kind === "result" ? "Result" : i === 1 ? "Then" : ""}</span>
              <span className="a10-v">{s}</span>
            </li>
          );
        })}
      </ol>
      {saves && <p className="a10-saves">Saves {saves}</p>}
      <div className="a10-foot">
        <span className="a10-proj">{project}</span>
        {cta && (
          <a className="a10-cta" href={cta.href}>
            {cta.label}
            <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export default Automation10;
