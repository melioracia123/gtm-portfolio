// Edit this file to change site-wide copy.
export const site = {
  name: 'Giorgi Melikishvili',
  role: 'Senior GTM Engineer & Growth Hacker',
  location: 'Tbilisi, Georgia',
  hook: ['The right buyers,', 'at the right moment.'],
  // The second half of the hook rotates through these; each reads as one sentence with "The right buyers,". Keep them short so they fit one line on a phone.
  hookRotate: ['at the right moment.', 'in your CRM.', 'in your inbox.', 'on your calendar.', 'in your pipeline.'],
  subShort: 'Signal, data, outreach and CRM systems. Built, automated, handed over.',
  sub: 'I build the signal, data, outreach and CRM systems that put the right people in front of your team, with the context to act. Then I automate the busywork around them.',
  bookingUrl: 'mailto:giorgiimeliqishvilii@gmail.com?subject=Intro%20call', // [CONFIRM] swap for your Cal.com or Calendly link
  email: 'giorgiimeliqishvilii@gmail.com',
  linkedin: 'https://www.linkedin.com/in/giorgi-melikishvili-/',
  upwork: 'https://www.upwork.com/freelancers/~01efee09bdd13f88ec',
  cv: '/Giorgi-Melikishvili-CV.pdf', // replace the PDF in public/ to update
  // Media slots. Leave '' to show a dashed placeholder.
  ogImage: '',     // full URL of the 1200x630 share image once you have it (GPT prompt 1 in the design doc)
  photo: '/media/giorgi-portrait.webp', // home page portrait (square)
  photoCv: '/media/giorgi-cv.webp',     // CV page portrait (square)
  photoWork: '',    // e.g. '/media/at-work.jpg' (4:3, desk / whiteboard / call)
  voiceIntro: '/media/intro-home.mp3',   // e.g. '/media/intro.mp3' (ElevenLabs clone, 25-45 s)
  voiceTranscript: "Hi, I'm Giorgi. I'm a GTM engineer based in Tbilisi. I build the systems behind a sales pipeline: finding the right companies, enriching them, sending outreach that lands in the inbox, and making sure no lead sits unassigned. I've done this for recruitment firms, agencies and SaaS teams. If your pipeline feels stuck, scroll down, tell me where, and I'll show you how I'd fix it.",
  spotify: '',      // a Spotify embed URL, e.g. 'https://open.spotify.com/embed/playlist/<id>'
  now: [
    { k: 'Now', v: 'Building AI oversight agents for outbound ops.' },
    { k: 'Learning', v: 'MCP servers and Claude Code agents.' },
    { k: 'Community', v: 'Clay Club Europe [CONFIRM]' },
    { k: 'Off the clock', v: '[Your band / sport / book]' },
  ],
  rules: ['Signals before volume.', 'Every number gets a source and a date.', 'Automate the boring step, never the judgment.', 'Leave docs and a Loom behind.'],
  // Proof strip: only numbers you can defend on a call. All [CONFIRM].
  proof: [
    { value: '6+', label: 'years building B2B GTM systems', note: '' },
    { value: '15+', label: 'B2B companies across SaaS, IT services, recruitment and agencies', note: '' },
    { value: '[X]%', label: 'bounce rate held across high-volume sending', note: '[CONFIRM] source + date' },
    { value: '[X] hrs', label: 'manual work removed per week', note: '[CONFIRM] source + date' },
  ],
};

export const lenses = [
  { id: 'all', label: 'Everything' },
  { id: 'gtm', label: 'GTM engineer' },
  { id: 'revops', label: 'RevOps' },
  { id: 'ai', label: 'AI automation' },
  { id: 'growth', label: 'Growth' },
] as const;

// Problems in the buyer's words. Order = demand from the Dec 2026 buyer research.
// outcome: what the fix mainly does for the client. revenue = more money in, time = hours back, cost = money saved.
export const outcomes = { revenue: 'More revenue', time: 'Time back', cost: 'Lower cost' } as const;
export const problems = [
  { id: 'connect', outcome: 'cost', title: "Our tools don't talk to each other", fix: 'One integration layer between CRM, enrichment, sequencers and the rest, with error handling.' },
  { id: 'agents', outcome: 'cost', title: 'We want AI agents doing parts of the work', fix: 'AI steps inside real workflows, with guardrails and a human in the loop where it matters.' },
  { id: 'numbers', outcome: 'time', title: "Leadership can't trust the numbers", fix: 'Reports built from clean source data, sent on a schedule, with alerts when something breaks.' },
  { id: 'inbound', outcome: 'revenue', title: "Inbound leads aren't captured or worked", fix: 'Visitor and form capture, enrichment with phone, email and context, then routing and personalised follow-up.' },
  { id: 'crm', outcome: 'time', title: 'Our CRM is a mess', fix: 'Lifecycle stages, properties, dedupe and ownership rules your team actually follows.' },
  { id: 'lists', outcome: 'time', title: 'Reps build lists and research leads by hand', fix: 'Enrichment waterfalls and research agents that hand reps a ready list.' },
  { id: 'signals', outcome: 'revenue', title: "We can't tell who's in-market right now", fix: 'Signals like hiring, funding and website visits, turned into timed outreach.' },
  { id: 'spam', outcome: 'revenue', title: 'Our emails land in spam', fix: 'Domains, mailboxes, SPF, DKIM, DMARC, warm-up and blocklist monitoring.' },
  { id: 'generic', outcome: 'revenue', title: 'Our messaging is generic', fix: 'Personalisation from real research: first lines, landing pages, video and voice.' },
  { id: 'speed', outcome: 'revenue', title: 'New leads sit unassigned', fix: 'Routing rules, SLAs and instant alerts so nobody waits.' },
] as const;

export type ProblemId = (typeof problems)[number]['id'];

// Tools by layer. level: 3 = owned in production, 2 = regular use, 1 = familiar.
export const toolLayers = [
  { layer: 'Signals & data', tools: [['Clay', 3], ['Apollo', 3], ['Prospeo', 2], ['Sales Navigator', 3], ['RB2B', 2], ['Albacross', 2], ['MillionVerifier', 3], ['Majestic', 2], ['Semrush', 2]] },
  { layer: 'Outreach', tools: [['Smartlead', 3], ['Lemlist', 3], ['Instantly', 2], ['Expandi', 3], ['PlusVibe', 2], ['SendSpark', 2], ['Twilio', 2], ['Amplemarket', 2]] },
  { layer: 'Infrastructure', tools: [['Inboxkit', 3], ['Cloudflare Workers', 2], ['Google Workspace', 3], ['Microsoft 365', 2]] },
  { layer: 'CRM', tools: [['HubSpot', 3], ['Airtable', 3], ['GoHighLevel', 2], ['Kommo', 2], ['Zoho', 1], ['Salesforce', 1]] },
  { layer: 'Automation & AI', tools: [['Make', 3], ['n8n', 3], ['Zapier', 2], ['Claude Code', 3], ['MCP servers', 2], ['OpenAI', 2]] },
  { layer: 'Analytics & ads', tools: [['GA4', 2], ['Looker Studio', 2], ['Google Ads', 2], ['Meta Ads', 2], ['LinkedIn Ads', 2]] },
] as const;

// Upwork reviews, word for word as Giorgi supplied them (2026-12-10). Client and company names withheld.
// Do not state an overall Upwork rating anywhere: the public profile average is not 5.0.
export const quotes = [
  { text: "...His ability to dissect complex business processes, pinpoint inefficiencies, and deploy tailor-made AI solutions is simply mind-blowing...", who: 'Upwork client · 5.0', project: 'AI Specialist for Personalized Business Development Automations', date: 'Mar 2025' },
  { text: "Giorgi was both creative and proactive in finding solutions to our request. He's talented and I highly recommend anyone needing help using Clay.com", who: 'Upwork client · 5.0', project: 'Clay Jobs With LinkedIn and Email Sequencing', date: 'Mar 2025' },
  { text: "...We've barely started, and we're already seeing tangible, measurable results that exceed our expectations...", who: 'Upwork client · 5.0', project: 'AI Specialist for Personalized Business Development Automations', date: 'Mar 2025' },
  { text: 'Giorgi has a lot of knowledge and has helped us a lot. We can recommend him to everybody.', who: 'Upwork client · 5.0', project: 'Clay + Airtable + Make data enrichment', date: 'Mar 2025' },
  { text: 'Work completed as requested with no issues. Communication was clear and concise.', who: 'Upwork client · 5.0', project: 'GTM Engineer for a creative campaign', date: 'Sep 2025' },
];

export const offers = [
  { name: 'Signal & data engine', time: '2-week sprint', what: 'Find who is in-market, enrich them and hand your team a ready list, wired into your CRM.' },
  { name: 'Sending infrastructure', time: '1 to 2 weeks', what: 'Domains, mailboxes, authentication, warm-up and monitoring that keep you out of spam.' },
  { name: 'CRM & revenue architecture', time: '2 to 4 weeks', what: 'HubSpot or Airtable lifecycle, routing, workflows and reports people trust.' },
  { name: 'Automation & AI agents', time: 'scoped per workflow', what: 'Make, n8n and Claude agents that remove a named manual process, with docs and a handover Loom.' },
];
