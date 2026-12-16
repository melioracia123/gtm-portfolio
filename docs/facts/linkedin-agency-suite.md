# Facts: Automation suite for a LinkedIn outreach agency (slug `linkedin-agency-suite`)

Client name stays OFF the site everywhere. Use "LinkedIn outreach agency" / "white-label LinkedIn automation agency". The client contact's name also stays off.

## Round 1 (2026-12-16)
- Started from Upwork. Worked about a year with the agency's lead, many interactions. Not running today (Status: Completed).
- The agency ran Expandi white-labelled as its own LinkedIn automation platform and sold LinkedIn outreach as a service.
- 23 = the number of client accounts on the white-labelled Expandi (20+ clients). Data pulled with the Expandi API. The agency held each client's email and communication channel.
- Reply alert: every LinkedIn reply triggered a branded HTML email to the client showing who replied and what they said, plus an AI-suggested reply. Works like a reply digest.
- Weekly report by email to every client. Stats: connection requests sent, connections accepted, replies, positive replies, contacts in a sequence, leads left in the running campaigns. Campaign types varied by client (event invitations, soft research-style campaigns, sales).
- Slack was tried as the channel; some clients didn't want Slack, so email became the one channel. Giorgi designed the emails in the agency's brand.
- Two email streams: external (client-facing, branded) and internal reporting for the team.
- Calls recorded in Fireflies. Internal call -> short summary for the whole team with clear next steps. Sales call -> AI fills a PandaDoc proposal template (scope, pricing, details) from the call. Prospect gets the proposal within about 10 minutes of the call and can e-sign it in PandaDoc or ask for changes.
- What broke: no onboarding system at first; clients onboarded reactively with no procedure. LinkedIn accounts got disconnected and the team had to chase clients. Some clients didn't read the notification emails. Campaigns ran dry with no internal alert for low leads. Small issues together hurt the business model, so they had to be fixed.
- No numbers on time saved given.

## Round 2 (2026-12-16)
- Built: voucher self-onboarding and the LinkedIn-disconnected alert. (Low-leads alert not confirmed as built: keep it off.)
- Airtable = admin panel and log: generated voucher codes, logged every step, showed which client was at which onboarding stage.
- Onboarding steps, each automated and logged when the previous one completed: 1) welcome email, 2) sign-up link, 3) onboarding call booked with the sign-up link, 4) voucher code sent after the onboarding call.
- LinkedIn disconnected -> alert to the team -> team alerts the client to reconnect in the tool.
- AI = OpenAI (agency's own credits) called from Make. A person checked each proposal and adjusted pricing or a few keywords; AI did most of the personalisation.
- Call end to proposal: about 15-20 minutes including the check (round 1 said ~10 minutes; use 15-20).
- Period: 2025 to 2026.
