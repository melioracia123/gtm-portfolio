import type { System } from '../types';
export default {
  slug: 'agentic-gtm-stack',
  tier: 'flagship', order: 4,
  title: 'Agentic GTM stack for an outbound agency',
  oneLine: 'I connected Claude agents through MCP servers to the agency\'s data, sequencer and CRM, so research and campaign setup run with a human approving the key steps.',
  client: 'Outbound GTM agency',
  lenses: ['ai', 'gtm'],
  problems: ['agents', 'lists', 'connect'],
  tools: ['Claude Code', 'MCP servers', 'Clay', 'Prospeo', 'PlusVibe', 'HubSpot'],
  status: 'Completed', period: '2026',
  kpis: [
    { value: '[X]', label: 'client campaigns run on it', source: '[CONFIRM]' },
    { value: '[X] h', label: 'setup time per new client', source: '[CONFIRM]' },
  ],
  shots: ['Agent run log', 'Clay + Prospeo waterfall', 'HubSpot sync'],
  locked: true,
  problem: 'Placeholder. Write the full case here; it is encrypted on the public site and opens with your password.',
  nodes: [
    { type: 'trigger', label: 'New client brief', tool: 'Claude', detail: '[CONFIRM]' },
    { type: 'ai', label: 'Research agent', tool: 'Claude · MCP', detail: '[CONFIRM]' },
    { type: 'step', label: 'Enrich and verify', tool: 'Clay · Prospeo', detail: '[CONFIRM]' },
    { type: 'gate', label: 'Human approval', tool: 'Slack', detail: '[CONFIRM]' },
    { type: 'output', label: 'Campaign live', tool: 'PlusVibe · HubSpot', detail: '[CONFIRM]' },
  ],
  decisions: [{ title: '[CONFIRM]', why: '[CONFIRM]' }],
  result: ['[CONFIRM]'],
  broke: '[CONFIRM]',
} satisfies System;
