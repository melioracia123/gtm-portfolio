// Price list the "Plan my fix" AI must use for tool costs. Edit freely: the
// numbers here are what visitors see in their report.
// Approximate list prices in USD, checked Dec 2026. Vendors change plans often;
// re-check before a big send and keep ranges, not exact quotes.

export type ToolPrice = {
  tool: string;
  category: string;
  plans: string;        // plan names and monthly prices
  usage: string;        // what a credit / task / send means, rules of thumb
  typical: string;      // what a small B2B team usually ends up paying per month
};

export const toolPricing: ToolPrice[] = [
  // Data and enrichment
  { tool: 'Clay', category: 'Enrichment', plans: 'Free (100 credits); Starter ~$135–150 (2–3k credits); Explorer ~$315–350 (10k credits); Pro ~$720–800 (50k credits)', usage: 'A full waterfall (company + person + verified email) is ~5–15 credits per lead; phone numbers 10–20+ credits. AI columns use credits or your own OpenAI key.', typical: '$150–350' },
  { tool: 'Apollo', category: 'Data / prospecting', plans: 'Free; Basic ~$50–60/user; Professional ~$80–100/user', usage: 'Email reveal ~1 credit, mobile ~8 credits. Good as a cheap first source in a waterfall.', typical: '$0–100' },
  { tool: 'Prospeo / Findymail / LeadMagic', category: 'Email finding', plans: '~$40–100 for 1–5k finds', usage: 'Pay only for found emails; used as fallback steps in Clay.', typical: '$40–100' },
  { tool: 'MillionVerifier / ZeroBounce', category: 'Email verification', plans: 'MillionVerifier ~$37 per 10k; ZeroBounce ~$0.008–0.01 per email', usage: 'Verify every list before sending; catch-all checks cost extra.', typical: '$10–50' },
  { tool: 'LinkedIn Sales Navigator', category: 'Prospecting', plans: 'Core ~$100/seat; Advanced ~$150–180/seat', usage: 'Account and lead lists, job-change and hiring signals.', typical: '$100–180 per seat' },
  { tool: 'RB2B', category: 'Website visitor ID', plans: 'Free (limited, US only); Pro ~$80–150', usage: 'Identifies US website visitors at person level; pairs with Clay for enrichment.', typical: '$0–150' },

  // Outreach
  { tool: 'Smartlead', category: 'Cold email sequencer', plans: 'Basic ~$39 (2k leads); Pro ~$94 (30k leads); Custom ~$174+', usage: 'Unlimited mailboxes and warm-up included.', typical: '$39–94' },
  { tool: 'Instantly', category: 'Cold email sequencer', plans: 'Growth ~$37 (1k contacts); Hypergrowth ~$97 (25k contacts); Light Speed ~$358', usage: 'Unlimited mailboxes and warm-up included.', typical: '$37–97' },
  { tool: 'Lemlist', category: 'Multichannel sequencer', plans: 'Email ~$60–70/user; Multichannel ~$100/user', usage: 'Email + LinkedIn steps in one sequence; per sender seat.', typical: '$70–200' },
  { tool: 'Expandi / HeyReach', category: 'LinkedIn automation', plans: 'Expandi ~$99/seat; HeyReach ~$79/seat or ~$799 agency', usage: 'One seat per LinkedIn profile; ~100–200 connection requests a week per profile.', typical: '$80–300' },
  { tool: 'Sending mailboxes + domains', category: 'Deliverability', plans: 'Google Workspace ~$7–8.50/mailbox; pre-warmed or reseller mailboxes ~$3–5/mailbox; domains ~$10–15/year', usage: 'Rule of thumb: 30–50 cold emails per mailbox per day, 2–3 mailboxes per domain, 2–3 weeks warm-up. 500 emails/day ≈ 12–15 mailboxes on 5–6 domains.', typical: '$40–150' },
  { tool: 'SendSpark', category: 'AI video', plans: '~$40–130', usage: 'Personalised video at scale for LinkedIn/email steps.', typical: '$40–130' },

  // CRM and ops
  { tool: 'HubSpot', category: 'CRM', plans: 'Free CRM; Starter ~$15–20/seat; Sales Hub Pro ~$90–100/seat (+ ~$1,500 one-off onboarding)', usage: 'Workflows, sequences and lead routing need Pro.', typical: '$0–500' },
  { tool: 'Pipedrive', category: 'CRM', plans: '~$15–100/seat by tier', usage: 'Simple pipeline CRM for small sales teams.', typical: '$30–300' },
  { tool: 'Salesforce', category: 'CRM', plans: 'Starter ~$25/user; Pro Suite ~$100/user; Enterprise ~$165+/user', usage: 'Usually already in place at larger teams; work with it, rarely add it.', typical: 'existing' },
  { tool: 'Airtable', category: 'Database / ops', plans: 'Free; Team ~$20–24/seat', usage: 'Lightweight CRM, lead tables, review queues.', typical: '$0–100' },
  { tool: 'Slack', category: 'Alerts', plans: 'Free; Pro ~$8.75/user', usage: 'Lead and signal alerts to the sales channel.', typical: 'existing' },

  // Automation and AI
  { tool: 'Make', category: 'Automation', plans: 'Free (1k ops); Core ~$10–11 (10k ops); Pro ~$19', usage: 'Each module run = 1 operation; a 6-step scenario on 1,000 leads ≈ 6,000 ops.', typical: '$10–60' },
  { tool: 'n8n', category: 'Automation', plans: 'Cloud Starter ~$20–25 (2.5k executions); Pro ~$50–60 (10k); self-hosted ~$5–20 server', usage: 'Billed per workflow run, not per step, so long workflows are cheaper than Make.', typical: '$5–60' },
  { tool: 'Zapier', category: 'Automation', plans: 'Pro ~$20–30 (750 tasks), scales with tasks', usage: 'Every action step = 1 task; gets expensive at volume.', typical: '$20–100' },
  { tool: 'OpenAI / Claude API', category: 'AI', plans: 'Pay per use', usage: 'Personalisation or classification of a few thousand rows a month is usually $5–50.', typical: '$5–50' },
  { tool: 'Looker Studio', category: 'Reporting', plans: 'Free', usage: 'Dashboards on HubSpot/Sheets data.', typical: '$0' },
  { tool: 'Cal.com / Calendly', category: 'Booking', plans: 'Free; paid ~$10–16/seat', usage: 'Booking links and routing forms.', typical: '$0–16' },
];

// Giorgi's own work, so the AI prices the build consistently. [CONFIRM] these are placeholder rates: set your real ones.
export const buildPricing = `Giorgi's build work (one-off, USD):
- Small fix (one workflow, one integration, deliverability audit): $500–1,500, 3–7 days.
- One full system (e.g. enrichment waterfall + sequencer + CRM sync, or inbound capture + routing): $2,000–5,000, 2–4 weeks.
- Multi-part GTM build (signals + outbound + CRM + reporting, AI steps): $6,000–15,000, 4–8 weeks.
- Ongoing support after launch: $500–2,000 per month.`;

export const pricingForPrompt = () =>
  toolPricing.map((t) => `- ${t.tool} (${t.category}): ${t.plans}. ${t.usage} Typical: ${t.typical}/month.`).join('\n') + '\n\n' + buildPricing;
