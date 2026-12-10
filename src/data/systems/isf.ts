import type { System } from '../types';
export default {
  slug: 'outreach-ops-ai-oversight',
  tier: 'flagship', order: 2,
  title: 'High-volume outreach ops with AI oversight',
  oneLine: 'I built and run the outreach operation for an SEO link-building company: two teams, dozens of senders, verified data, live reports and agents that watch the system.',
  client: 'SEO link-building company',
  lenses: ['ai', 'gtm', 'revops'],
  problems: ['spam', 'connect', 'numbers', 'agents', 'crm'],
  tools: ['Smartlead', 'Inboxkit', 'MillionVerifier', 'Airtable', 'Make', 'n8n', 'Cloudflare Workers', 'Claude Code'],
  status: 'Live', period: '2026',
  locked: 'detail', // live client: design public, numbers and screens locked
  kpis: [
    { value: '[X]%', label: 'bounce rate', source: '[CONFIRM] Smartlead, month' },
    { value: '[X]', label: 'mailboxes monitored', source: 'settle 68 / 36 / 100+ first' },
    { value: '[X]', label: 'issues caught by agents / week', source: '[CONFIRM]' },
    { value: '2', label: 'teams supported', source: 'project list' },
  ],
  shots: ['Oversight agent alert in Slack / email', 'Airtable CRM view', 'Deliverability dashboard'],
  metric: { value: '[X]%', label: 'bounce rate', source: '[CONFIRM] Smartlead, date' },
  problem: 'Managers in two offices sent outreach by hand with no shared inbox, no lead verification and no view of what was working. One bad list could burn a sending domain.',
  nodes: [
    { type: 'trigger', label: 'New target domains', tool: 'Airtable', detail: 'Managers add publisher domains. Duplicates against the master list are blocked.' },
    { type: 'step', label: 'Find the email', tool: 'n8n · email finders', detail: 'Each domain goes through an email-finding chain.' },
    { type: 'gate', label: 'Verify before sending', tool: 'MillionVerifier', detail: 'Only valid emails move on. This gate exists because one unverified batch once pushed bounce far above normal.' },
    { type: 'step', label: 'Send from healthy inboxes', tool: 'Smartlead · Inboxkit', detail: 'Per-manager campaigns across a fleet of authenticated mailboxes (SPF, DKIM, DMARC), with warm-up and rotation.' },
    { type: 'ai', label: 'Agents watch the system', tool: 'Claude · Cloudflare Workers', detail: 'Agents check bounce, blocklists and lead supply daily and flag what needs a human.' },
    { type: 'output', label: 'Reports and deals', tool: 'Airtable · Make', detail: 'Daily, weekly and monthly reports per team, plus deals tracked in Airtable.' },
  ],
  decisions: [
    { title: 'Verification is a hard gate', why: 'Protecting domains is cheaper than replacing them.' },
    { title: 'Reports link to records', why: 'Every number in a report links back to its Airtable record, so managers trust it.' },
  ],
  result: ['[CONFIRM] Emails per day and reply rate, with date', '[CONFIRM] Bounce rate before and after the verification gate'],
  broke: 'One unverified batch sent bounce sharply up for a day. Alerts caught it, it was back to normal the next day, and verification became a hard gate. [CONFIRM wording]',
} satisfies System;
