import type { ProblemId } from './site';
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
  period: string;
  metric?: { value: string; label: string; source: string };
  kpis?: { value: string; label: string; source: string; trend?: number[]; trendLabels?: string[]; delta?: number; deltaLabel?: string; lowerIsBetter?: boolean }[]; // trend: real readings, oldest first (e.g. weekly), drawn as a small line. Leave it out when there is no series. // shown as big panels on the case page
  shots?: string[];        // screenshot captions; files go in public/shots/<slug>-1.png etc.
  // true = whole case encrypted; 'detail' = problem + diagram public, the rest (KPIs, decisions, results, screens) encrypted
  locked?: boolean | 'detail';
  problem?: string;
  nodes?: { type: NodeType; label: string; tool: string; detail: string }[];
  decisions?: { title: string; why: string }[];
  result?: string[];
  broke?: string;
  loom?: string;
}
