import type { ProblemId } from './site';
export interface Shot { src: string; caption: string; alt: string }
export type NodeType = 'trigger' | 'step' | 'ai' | 'gate' | 'output';
export interface System {
  slug: string;
  tier: 'flagship' | 'card';
  order: number;
  title: string;          // outcome-led
  oneLine: string;        // "I built X for Y"
  client: string;         // descriptor unless naming is approved
  lenses: ('gtm' | 'revops' | 'ai' | 'growth')[];
  problems: ProblemId[];
  tools: string[];
  status: 'Live' | 'Prototype' | 'Strategy' | 'Completed';
  period?: string;       // optional: leave out to show no date anywhere
  metric?: { value: string; label: string; source: string };
  kpis?: { value: string; label: string; source: string; trend?: number[]; trendLabels?: string[]; delta?: number; deltaLabel?: string; lowerIsBetter?: boolean; viz?: import('../components/ui/kpi-tile').Viz }[]; // trend: real readings, oldest first (e.g. weekly), drawn as a small line. Leave it out when there is no series. // shown as big panels on the case page
  shots?: (string | Shot)[]; // a string is an empty placeholder with that label; a Shot is a real image under public/
  // true = whole case encrypted; 'detail' = problem + diagram public, the rest (KPIs, decisions, results, screens) encrypted
  locked?: boolean | 'detail';
  problem?: string;
  // Workflow steps. phase/what/rule/example/why/drops/loopTo are optional; without them the panel shows `detail`.
  nodes?: { type: NodeType; label: string; tool: string; detail?: string; phase?: string; what?: string; rule?: string; example?: string; why?: string; drops?: string[]; loopTo?: { steps: number[]; label: string } }[];
  // Conversion charts (reply rate, positive replies, meetings): real readings only, oldest first. An entry without
  // points is not drawn, so the metric can wait in the data until its numbers are in.
  conversion?: { label: string; sub?: string; source?: string; suffix?: string; prefix?: string; decimals?: number; status?: string; ranges: { name: string; points: number[]; labels: string[] }[] }[];
  // The system side by side with typical outbound: one typical step per row of nodes, and the email each one sends.
  // In engine.body, [[text|kind|step]] marks a part that came from the system (kind: signal, person or ai; step: 1-based).
  compare?: {
    base: { label: string; phase: string; tag: string; what: string; wrong: string }[];
    baseMail: { subject: string; body: string };
    mail: { subject: string; body: string };
  };
  benchmark?: { lead: string; items: { value: string; source: string; url: string; note: string }[]; close: string }; // market figures, never the case's own results
  signals?: { intro: string; items: { name: string; tells: string; tools: string }[] };
  quote?: { text: string; who: string };
  shotsNote?: string;      // small print under every screen, e.g. "Illustration, sample data" or "Real screen, names hidden"
  decisions?: { title: string; why: string }[];
  result?: string[];
  broke?: string | string[];  // a list renders as separate stories; each one's first sentence is its title
  stats?: { value: string; label: string; source?: string }[]; // small strip under the KPI tiles
  beforeAfter?: { topic?: string; before: string; after: string }[];          // shown above the diagram
  panel?: { title: string; body: string };                     // e.g. "What the owner sees"; uses shots[0] as its screen
  next?: string;                                               // "What's next"
  related?: { text: string; label: string; slug: string };     // a linked card on the Systems page
  loom?: string;
  strip?: { title: string; items: string[] };               // small chip strip under the diagram
  agentic?: string;                                        // short paragraph under the problem
  copyTest?: { title: string; caption: string; note?: string; reference: string; account: string; agent?: string; sources: { key: string; label: string; from: string }[]; contacts: { name: string; email: string; values: Record<string, string> }[]; variants: { tag: string; name: string; subject: string; body: string }[] }; // A/B/C copy, shown in the email-draft card
  video?: { src: string; poster: string; note?: string }; // self-hosted walkthrough, paths under public/
  mailbox?: import('../mailbox').Mailbox;                  // clickable inbox of the emails the system sends (sample data)
}
