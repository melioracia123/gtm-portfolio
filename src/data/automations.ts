// Automation library: small builds that run every day. All 16 confirmed by Giorgi.
// No client names (project labels only). `saves` only where Giorgi gave a figure: never invent one.
export type Platform = 'Make' | 'n8n' | 'Cloudflare Workers' | 'HubSpot' | 'Claude' | 'Node.js' | 'Airtable' | 'Clay';
export type Outcome = 'More leads' | 'Saved time' | 'Cut cost' | 'Cleaner data' | 'Faster replies';
export type Automation = {
  id: string; title: string;
  trigger: string; steps: string[]; result: string;
  platform: Platform[];
  outcome: Outcome;
  project: string;          // anonymous label
  caseLink?: string;        // slug of the related case
  saves?: string;           // only when confirmed
  headline?: string;        // headline tiles span 2 columns and carry this one-line description
};

export const automations: Automation[] = [
  // LinkedIn agency
  { id: 'onboarding', title: 'Self-serve client onboarding',
    trigger: 'Client redeems a voucher', steps: ['Connect LinkedIn', 'Fill in ICP form', 'Workspace + first campaign created'], result: 'Live without a kickoff call',
    platform: ['Make'], outcome: 'Saved time', project: 'LinkedIn outreach agency', caseLink: 'trueleads-automation',
    headline: 'A new client redeems a voucher, connects LinkedIn and fills in the ICP form. The workspace and first campaign build themselves.' },
  { id: 'weekly-reports', title: 'Weekly client reports',
    trigger: 'Every Monday', steps: ['Pull campaign stats per seat', 'Build the report', 'Send to each client'], result: 'Every client gets a report, nobody builds one',
    platform: ['Make', 'n8n'], outcome: 'Saved time', project: 'LinkedIn outreach agency', caseLink: 'trueleads-automation' },
  { id: 'proposal-gen', title: 'Meeting → report and proposal',
    trigger: 'Sales meeting ends', steps: ['Take the notes', 'AI drafts a meeting report', 'AI drafts the proposal'], result: 'Proposal ready the same day',
    platform: ['Make', 'Claude'], outcome: 'Faster replies', project: 'LinkedIn outreach agency', caseLink: 'trueleads-automation' },
  { id: 'seq-to-crm', title: 'Sequencer replies → CRM',
    trigger: 'A prospect replies on LinkedIn', steps: ['Match or create the contact', 'Write the reply and stage'], result: 'The CRM always shows the latest conversation',
    platform: ['Make'], outcome: 'Cleaner data', project: 'LinkedIn outreach agency', caseLink: 'trueleads-automation' },
  { id: 'expandi-mcp', title: 'LinkedIn automation MCP server',
    trigger: 'A request in Claude', steps: ['Call the LinkedIn automation API', 'Read stats, campaigns and inbox'], result: 'Campaigns managed from a chat',
    platform: ['Node.js', 'Claude'], outcome: 'Saved time', project: 'LinkedIn outreach agency', caseLink: 'trueleads-automation' },

  // Outreach ops
  { id: 'sender-sync', title: 'Nightly sender sync',
    trigger: 'Every night', steps: ['Read every mailbox from the sequencer', 'Status, health, warm-up → Airtable'], result: 'One live table of 200+ senders',
    platform: ['Cloudflare Workers', 'Make', 'Airtable'], outcome: 'Cleaner data', project: 'SEO link-building company', caseLink: 'outreach-ops-ai-oversight',
    headline: 'Every night each mailbox in the sequencer is read and its status, health and warm-up land in one Airtable table.' },
  { id: 'blacklist', title: 'Daily blacklist check',
    trigger: 'Every morning', steps: ['Check each domain on Spamhaus, SURBL and others', 'Flag listed domains Doomed'], result: 'A bad domain is caught in a day, not a month',
    platform: ['Cloudflare Workers'], outcome: 'Cut cost', project: 'SEO link-building company', caseLink: 'outreach-ops-ai-oversight' },
  { id: 'auto-assign', title: 'Warm mailbox → campaign',
    trigger: 'Warm-up finishes with a high score', steps: ['Flag the mailbox as ready', 'Assign it to a manager’s campaign'], result: 'Sending volume never drops',
    platform: ['Airtable', 'Make'], outcome: 'Saved time', project: 'SEO link-building company', caseLink: 'outreach-ops-ai-oversight' },
  { id: 'dedupe', title: 'Dedupe against 100k+ domains',
    trigger: 'New target domains added', steps: ['Check the master list', 'Block domains already contacted or owned by another manager'], result: 'No webmaster gets two pitches',
    platform: ['n8n'], outcome: 'Cleaner data', project: 'SEO link-building company', caseLink: 'outreach-ops-ai-oversight' },
  { id: 'reply-ai', title: 'AI reply labelling',
    trigger: 'A publisher replies', steps: ['Label interest', 'Pull the price', 'Draft a suggested reply'], result: 'Managers negotiate instead of sorting',
    platform: ['Claude'], outcome: 'Faster replies', project: 'SEO link-building company', caseLink: 'outreach-ops-ai-oversight',
    headline: 'Each publisher reply gets an interest label, the quoted price and a suggested answer before a manager opens it.' },
  { id: 'daily-reports', title: 'Daily technical and marketing reports',
    trigger: 'Every morning', steps: ['Collect yesterday’s sending and infrastructure data', 'Email two reports', 'Urgent issues to Slack'], result: 'The owner knows yesterday by 9am',
    platform: ['Make', 'Cloudflare Workers'], outcome: 'Saved time', project: 'SEO link-building company', caseLink: 'outreach-ops-ai-oversight' },

  // HubSpot
  { id: 'slack-alerts', title: 'Slack alert with a CRM link',
    trigger: 'Interested reply or booked call', steps: ['Find the owner', 'Post to Slack with a link to the contact'], result: 'The right SDR acts the same day',
    platform: ['Make', 'HubSpot'], outcome: 'Faster replies', project: 'Cybersecurity consultancy', caseLink: 'hubspot-revenue-engine' },
  { id: 'stale-sweep', title: 'Stale-lead sweep',
    trigger: 'A stage clock runs out', steps: ['Warn at 3 days', 'Top of queue at 5', 'Recycle after the full sequence, back in 60–90 days'], result: 'No lead dead-ends',
    platform: ['HubSpot'], outcome: 'More leads', project: 'Cybersecurity consultancy', caseLink: 'hubspot-revenue-engine' },
  { id: 'event-timing', title: 'Event lead-time check',
    trigger: 'Invite accepted', steps: ['Count days to the event', 'Too close → hold for the next one'], result: 'Fewer last-minute no-shows',
    platform: ['Make', 'HubSpot'], outcome: 'More leads', project: 'Cybersecurity consultancy', caseLink: 'hubspot-revenue-engine' },

  // Other
  { id: 'clay-airtable', title: 'Clay + Airtable enrichment pipeline',
    trigger: 'New records land in Airtable', steps: ['Send to Clay', 'Enrich company and contact', 'Write back to Airtable'], result: 'Every record arrives complete',
    platform: ['Clay', 'Airtable', 'Make'], outcome: 'Cleaner data', project: 'Upwork client' },
  { id: 'visitor-id', title: 'Website visitor → follow-up',
    trigger: 'A company visits the site', steps: ['Identify the company', 'Find the right person in Clay', 'Send a personal follow-up'], result: 'Anonymous traffic becomes named leads',
    platform: ['Clay', 'HubSpot'], outcome: 'More leads', project: 'Several B2B clients', caseLink: 'inbound-visitor-engine' },
];

// Filter rows. Cloudflare matches 'Cloudflare Workers'.
export const platformFilters: { label: string; key: string }[] = [
  { label: 'Make', key: 'make' }, { label: 'n8n', key: 'n8n' }, { label: 'Cloudflare', key: 'cloudflare' }, { label: 'HubSpot', key: 'hubspot' }, { label: 'Claude', key: 'claude' },
];
export const outcomeFilters: Outcome[] = ['More leads', 'Saved time', 'Cut cost', 'Cleaner data', 'Faster replies'];
export const platformKey = (p: Platform) => p === 'Cloudflare Workers' ? 'cloudflare' : p.toLowerCase().replace(/[^a-z0-9]/g, '');
export const outcomeKey = (o: Outcome) => o.toLowerCase().replace(/\s+/g, '-');
export const platformLabel = (p: Platform) => p === 'Cloudflare Workers' ? 'Cloudflare' : p;
// The teaser strip on /systems/ and home: one per project group.
export const teaserIds = ['onboarding', 'sender-sync', 'reply-ai', 'slack-alerts'];
