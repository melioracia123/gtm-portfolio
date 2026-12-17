// What "Plan my fix" can point a visitor to: every live case page and every automation in the library.
// Imported by the Pages Function (functions/api/plan.ts), so the AI only ever picks from real, published work.
// Files are imported one by one (not import.meta.glob) because the Function is bundled outside Vite.
import type { System } from './types';
import signalEngine from './systems/signal-engine';
import isf from './systems/isf';
import codification from './systems/codification';
import hypergen from './systems/hypergen';
import itServices from './systems/it-services-multichannel';
import linkedinAgency from './systems/linkedin-agency-suite';
import { automations } from './automations';

export type WorkItem = { id: string; kind: 'case' | 'automation'; title: string; summary: string; tools: string[]; href: string };

// Only flagships have their own page (/systems/<slug>). Add a new flagship here when it goes live.
const cases: System[] = [signalEngine, isf, codification, hypergen, itServices, linkedinAgency];

export const work: WorkItem[] = [
  ...cases.map((s) => ({ id: `case:${s.slug}`, kind: 'case' as const, title: s.title, summary: s.oneLine, tools: s.tools, href: `/systems/${s.slug}` })),
  ...automations.map((a) => ({
    id: `auto:${a.id}`, kind: 'automation' as const, title: a.title,
    summary: `${a.trigger} → ${a.steps.join(' → ')} → ${a.result}`,
    tools: a.platform as string[], href: `/automations#at-${a.id}`,
  })),
];

export const workIds = work.map((w) => w.id);
export const workById = (id: string) => work.find((w) => w.id === id);

// One line per item for the system prompt.
export const workForPrompt = () => work.map((w) => `- ${w.id} | ${w.kind} | ${w.title} | ${w.summary} | tools: ${w.tools.join(', ')}`).join('\n');
