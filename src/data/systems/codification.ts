import type { System } from '../types';
export default {
  slug: 'hubspot-revenue-engine',
  tier: 'flagship', order: 3,
  title: 'HubSpot revenue engine',
  oneLine: 'I designed one HubSpot lifecycle for a B2B consultancy, so every lead from Lemlist and LinkedIn is routed, followed up and reported the same way.',
  client: 'B2B consultancy',
  lenses: ['revops', 'gtm'],
  problems: ['crm', 'speed', 'connect', 'numbers'],
  tools: ['HubSpot', 'Lemlist', 'Clay', 'Make', 'Slack'],
  status: 'Completed', period: '2026',
  kpis: [
    { value: '[X] min', label: 'speed to lead', source: '[CONFIRM] HubSpot, month' },
    { value: '[X]', label: 'workflows in production', source: '[CONFIRM] HubSpot' },
    { value: '6', label: 'lifecycle stages defined', source: 'build notes' },
    { value: '[X]%', label: 'records deduped', source: '[CONFIRM]' },
  ],
  shots: ['HubSpot workflow canvas', 'Lifecycle / pipeline view', 'Lemlist to HubSpot hand-off'],
  problem: 'Leads came from email and LinkedIn but lived in different places. Nobody owned follow-up, and pipeline reports did not match reality.',
  nodes: [
    { type: 'trigger', label: 'Reply or engagement', tool: 'Lemlist', detail: 'A reply, click or LinkedIn accept fires a webhook.' },
    { type: 'step', label: 'Create or update the contact', tool: 'Make · HubSpot', detail: 'Deduped on email and domain, with source and campaign stamped on the record.' },
    { type: 'gate', label: 'Lifecycle and routing', tool: 'HubSpot workflows', detail: 'Lifecycle stage set by rules, then the owner assigned by segment.' },
    { type: 'step', label: 'Follow-up tasks and sequences', tool: 'HubSpot', detail: 'Tasks and sequences start automatically, with an SLA.' },
    { type: 'output', label: 'Alerts and pipeline', tool: 'Slack · HubSpot', detail: 'The owner gets a Slack alert with a link to the contact, and the deal enters the pipeline.' },
  ],
  decisions: [
    { title: 'One source of truth', why: 'Lemlist stays the sending tool. HubSpot owns status, so reports come from one place.' },
    { title: 'Recycle, not forget', why: 'Leads with no response for 60 to 90 days go back into nurture.' },
  ],
  result: ['[CONFIRM] Speed-to-lead or meetings handled, with source'],
  broke: '[CONFIRM] What broke or what you would change.',
} satisfies System;
