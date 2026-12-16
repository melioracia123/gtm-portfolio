# Facts: Multichannel outbound for an IT services firm (slug `enterprise-multichannel`)

Client name stays OFF the site everywhere (his rule, 2026-12-16). Use "custom software company" / "IT services firm".
Known from CV: Apr 2025 to Nov 2025.

## Round 1 (2026-12-16)
- Role: employee, not contractor.
- Team: about 4 SDRs and a separate PPC specialist (no separate email person). Giorgi was the main GTM person: owned LinkedIn, email and the rest of outbound.
- Market: mostly US. Sold custom software development services to large, complex companies (enterprise deals, enterprise sales cycle).
- Before he joined: no GTM system at all, no multichannel outreach.
- Open: four industries (logistics, healthcare, manufacturing, retail) still to confirm; what they had tried before; cost of the problem.

## Round 1b (2026-12-16)
- Industries confirmed: logistics, healthcare, manufacturing, retail. Targets incl. health tech; logistics buyers needing warehouse/VMS-type systems; manufacturing platforms; healthcare apps (e.g. patient tracking). Client held the compliance certifications needed for healthcare builds.
- Before: deals mainly from referrals, plus inbound form submissions handled by hand. Zero automation in day-to-day processes. One combined marketing + sales team under one head.
- Why hired: expand outbound into new channels, simplify sales processes, run and maintain campaigns.
- First build: Clay tables per region and industry (health tech, logistics...), cleaned; Clay -> HubSpot -> outbound engine (SMS, LinkedIn, email).
- Tools: NO Lemlist. Client insisted on keeping three separate tools (Smartlead email, Expandi LinkedIn, Twilio calls + SMS) instead of one multichannel tool; Giorgi stitched them into one sequence from scratch. He calls this the main blocker.

## Round 2 (2026-12-16)
- Glue: Make.com scenarios + webhooks, triggered by signals.
- HubSpot = orchestrator. A contact property holds the current channel (e.g. LinkedIn). While the lead is on LinkedIn, no email. When the last LinkedIn step finishes, a webhook flips the property to Email, and the email tool gets the lead. Clay variables (enriched contact data, personalised lines) carried through to each tool.
- Scoring: Clay gave the first (cold) score on ICP fit. After that, engagement added weighted points (open, reply, link click; tracked links sent on purpose). Exact weights not remembered -> no numbers on page.
- MQL/SQL: there was internal disagreement on definitions; Giorgi's core job was turning MQLs into SQLs so SDRs got as many warm leads as possible. MQL = interacted with marketing. SQL definition in his answer overlaps (brochure download, sign-up, form) -> asked to clarify in round 3.
- Inbound: every new lead auto-enriched and sent an immediate email on sign-up (automated by him).
