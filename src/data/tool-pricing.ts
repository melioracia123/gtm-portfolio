// Price list the "Plan my fix" AI must use for tool costs. Edit freely: the
// numbers here are what visitors see in their report.
// Approximate list prices in USD, checked Dec 2026 (17 tools added 17 Dec 2026 from vendor pages and pricing round-ups). Vendors change plans often;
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
  { tool: 'ZoomInfo', category: 'Data / prospecting', plans: 'Lite free (10 credits/month); paid plans are annual contracts only, ~$15k–40k+/year', usage: 'Enterprise-grade data; only worth it at larger teams. Never add it for a small team, use Apollo + Clay instead.', typical: 'existing (if they have it)' },
  { tool: 'Lusha', category: 'Data / prospecting', plans: 'Free (40 credits/month); paid from ~$37/user (~400 credits/month); Scale custom', usage: 'Email ~1 credit, phone ~10 credits. Good for direct dials in small volumes.', typical: '$40–150' },
  { tool: 'Hunter', category: 'Email finding', plans: 'Free (50 credits/month); paid from ~$34–49 (2k credits)', usage: 'Find = 1 credit, verify = 0.5 credit; unlimited team members.', typical: '$35–100' },
  { tool: 'Apify', category: 'Scraping', plans: 'Free ($5 usage); Starter $19 (incl. $19 usage); Scale $199', usage: 'Pay per actor run/result; scraping job boards or directories for a few thousand rows a month is usually under $50.', typical: '$19–60' },

  // Outreach
  { tool: 'Smartlead', category: 'Cold email sequencer', plans: 'Basic ~$39 (2k leads); Pro ~$94 (30k leads); Custom ~$174+', usage: 'Unlimited mailboxes and warm-up included.', typical: '$39–94' },
  { tool: 'Instantly', category: 'Cold email sequencer', plans: 'Growth ~$37 (1k contacts); Hypergrowth ~$97 (25k contacts); Light Speed ~$358', usage: 'Unlimited mailboxes and warm-up included.', typical: '$37–97' },
  { tool: 'PlusVibe', category: 'Cold email sequencer', plans: 'Personal ~$37 (25k emails); Business ~$77 (150k emails); Agency ~$497', usage: 'Unlimited mailboxes and warm-up included.', typical: '$37–77' },
  { tool: 'Outreach / Salesloft', category: 'Sales engagement', plans: 'Outreach ~$100–160/user (annual contract); Salesloft ~$125–150/user annual, ~$165–198 monthly', usage: 'Enterprise sequencers for in-house SDR teams; usually kept if already in place, rarely added for cold outbound.', typical: 'existing' },
  { tool: 'Lemlist', category: 'Multichannel sequencer', plans: 'Email ~$60–70/user; Multichannel ~$100/user', usage: 'Email + LinkedIn steps in one sequence; per sender seat.', typical: '$70–200' },
  { tool: 'Expandi / HeyReach', category: 'LinkedIn automation', plans: 'Expandi ~$99/seat; HeyReach ~$79/seat or ~$799 agency', usage: 'One seat per LinkedIn profile; ~100–200 connection requests a week per profile.', typical: '$80–300' },
  { tool: 'Dripify / PhantomBuster', category: 'LinkedIn automation / scraping', plans: 'Dripify ~$39–79/user; PhantomBuster Start ~$56–69, Grow ~$128–159', usage: 'Dripify: one seat per LinkedIn profile. PhantomBuster: billed on execution hours; good for scraping lists and profile data.', typical: '$40–160' },
  { tool: 'Sending mailboxes + domains', category: 'Deliverability', plans: 'Google Workspace ~$7–8.50/mailbox; pre-warmed or reseller mailboxes ~$3–5/mailbox; domains ~$10–15/year', usage: 'Rule of thumb: 30–50 cold emails per mailbox per day, 2–3 mailboxes per domain, 2–3 weeks warm-up. 500 emails/day ≈ 12–15 mailboxes on 5–6 domains.', typical: '$40–150' },
  { tool: 'SendSpark', category: 'AI video', plans: '~$40–130', usage: 'Personalised video at scale for LinkedIn/email steps.', typical: '$40–130' },

  // CRM and ops
  { tool: 'HubSpot', category: 'CRM', plans: 'Free CRM; Starter ~$15–20/seat; Sales Hub Pro ~$90–100/seat (+ ~$1,500 one-off onboarding)', usage: 'Workflows, sequences and lead routing need Pro.', typical: '$0–500' },
  { tool: 'Pipedrive', category: 'CRM', plans: '~$15–100/seat by tier', usage: 'Simple pipeline CRM for small sales teams.', typical: '$30–300' },
  { tool: 'Zoho CRM', category: 'CRM', plans: 'Free (3 users); Standard ~$14–20/user; Professional ~$23–35/user; Enterprise ~$40–50/user', usage: 'Workflows and blueprints from Professional up.', typical: '$30–250' },
  { tool: 'Close', category: 'CRM', plans: 'Essentials ~$35/user; Growth ~$99/user (annual)', usage: 'Built-in calling, SMS and email sequences; good for small inside-sales teams.', typical: '$70–400' },
  { tool: 'Attio', category: 'CRM', plans: 'Free (3 users); Plus ~$29–40/user; Pro ~$69–86/user', usage: 'Flexible data model; good for startups that want a light CRM with enrichment.', typical: '$0–300' },
  { tool: 'GoHighLevel', category: 'CRM / marketing (agencies)', plans: 'Starter ~$97; Unlimited ~$297; Agency Pro ~$497 (flat, not per seat)', usage: 'SMS, WhatsApp, calls and AI billed on top by usage.', typical: '$97–300' },
  { tool: 'Salesforce', category: 'CRM', plans: 'Starter ~$25/user; Pro Suite ~$100/user; Enterprise ~$165+/user', usage: 'Usually already in place at larger teams; work with it, rarely add it.', typical: 'existing' },
  { tool: 'Airtable', category: 'Database / ops', plans: 'Free; Team ~$20–24/seat', usage: 'Lightweight CRM, lead tables, review queues.', typical: '$0–100' },
  { tool: 'Slack', category: 'Alerts', plans: 'Free; Pro ~$8.75/user', usage: 'Lead and signal alerts to the sales channel.', typical: 'existing' },
  { tool: 'Aircall', category: 'Calling', plans: 'Essentials ~$30/license; Professional ~$50/license (annual, min 3 licenses; monthly ~25% more)', usage: 'One license per caller; logs calls to the CRM.', typical: '$90–300' },
  { tool: 'Twilio', category: 'Calls / SMS API', plans: 'Pay per use: US voice ~$0.014/min; SMS ~$0.008–0.01 plus carrier fees; numbers ~$1–2/month', usage: 'Used for dialers, SMS steps and call routing built in Make/n8n.', typical: '$10–80' },
  { tool: 'Intercom', category: 'Chat / support', plans: 'Essential ~$29–39/seat; Advanced ~$85–99/seat; Fin AI ~$0.99 per resolution', usage: 'Website chat and inbound qualification; Fin lead qualification ~$9.99 each.', typical: 'existing' },
  { tool: 'Microsoft 365 mailboxes', category: 'Deliverability', plans: 'Business Basic ~$6–7/user; reseller Outlook mailboxes ~$3–5', usage: 'Same sending rules as Google mailboxes; mixing providers helps reach Outlook-heavy lists.', typical: '$30–150' },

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
