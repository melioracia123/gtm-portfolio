import type { System } from './types';
const mods = import.meta.glob<{ default: System | System[] }>('./systems/*.ts', { eager: true });
export const systems: System[] = Object.values(mods).flatMap((m) => (Array.isArray(m.default) ? m.default : [m.default])).sort((a, b) => a.order - b.order);
export const flagships = systems.filter((s) => s.tier === 'flagship');
export const cards = systems.filter((s) => s.tier === 'card');
// Every case with a system diagram gets its own page: the flagships and the finished build cards.
export const paged = systems.filter((s) => s.tier === 'flagship' || !!s.nodes?.length);
export const hasPage = (s: System) => s.tier === 'flagship' || !!s.nodes?.length;
export const systemsUsing = (tool: string) => systems.filter((s) => s.tools.includes(tool));
