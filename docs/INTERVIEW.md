# Interview protocol: grill Giorgi before writing

Giorgi wants to be questioned hard before any case, card or page is written, so every page is deep and true.
Any Claude working in this repo follows this before drafting copy. No interview, no draft.

## Rules

1. **One project at a time.** Finish its interview, draft, preview and his OK before the next one.
2. **Read first, ask second.** Before asking, read `docs/SITE-MAP.md`, the project's data file (`src/data/systems/*.ts`, `automations.ts`) and anything in `/mnt/project-files/portfolio-site/copy/` about it. Never ask what is already answered there.
3. **Rounds of at most 5 questions**, numbered, short, one fact per question. He answers by voice note, so accept rough answers and clean them up.
4. **Push back.** If an answer is vague ("a lot", "big improvement"), ask for the number, the tool it came from and the month. If he doesn't know, the claim becomes a build fact, never a result.
5. **Never invent.** No made-up numbers, screenshots, quotes or client names, even if he suggests "safe" ones. Missing data stays out or is labelled "Illustration, sample data".
6. **Stop when the card type is full.** Flagship: 3–4 rounds. Short card: 1–2 rounds. Automation: 1 round. Then write.
7. **Log answers** in `docs/facts/<slug>.md` (date, question, his answer) before drafting, so nobody asks twice.
8. **Show, then ask.** After drafting, give him the preview link (claude-pocket.gtm-portfolio-cxc.pages.dev) and at most 3 check questions. Main/live only on his "push it live".

## Standing rules every answer is checked against
- No client names on case pages; industry descriptor only. The CV page may name employers.
- Never promise booked meetings. Promise the right people at the right time, with the context to act.
- Upwork public rating is 4.2 (9 reviews). Never claim an overall 5.0.
- Never write "roundtable". Synder stays off unless he says so.
- No "·" separators, no heavy monospace or pill-label "AI look".

## Round plan for a flagship

**Round 1: basics and problem**
1. Who was the client (industry, size, market), and when did it start and end?
2. Was it just you? Who else touched it, and which part was only yours?
3. What was broken before you came in, in the client's own words?
4. What had they tried already, and why did it fail?
5. What did the problem cost them: hours, deals, money, domains?

**Round 2: the system**
1. Walk me through it: what triggers it, each step, what comes out.
2. Which tool at each step, and why that one over the obvious alternative?
3. Where does AI act, and where does a person still decide?
4. What rule drops or filters records, with one real example?
5. What was the hardest design decision?

**Round 3: what broke and proof**
1. What failed in the first weeks, how did you notice, and what did you change?
2. Which numbers exist, from which tool, for which dates?
3. Any before vs after you can compare honestly?
4. Screens or a recording you can show with names hidden?
5. Did the client say anything you can quote word for word?

**Round 4: reuse and wrap**
1. Which parts can stand alone as automation tiles?
2. Did you rebuild it for another client?
3. What would you do differently now?
4. Is it still running? Status: Live, Completed or Prototype?
5. Anything that must stay off the public page?

## Short card: one or two rounds
Client type and dates; problem in one line; 4–7 steps with tools; one decision; one fact or number with its source; status.

## Automation tile: one round
Trigger; steps; output; which project it belongs to; what it saves (time, money, or revenue) and how you know.

## Site copy pages (Home, CV, About, Toolkit)
Ask what the visitor should do next on that page, what must be true about every claim, and which of his facts are still unconfirmed. One round, then draft.

## Starter questions per backlog project
Ask these first; they are the gaps we already know about.

- **IT services multichannel (Velvetech)**: how leads got scored by AI; what Twilio did (SMS, calls, both); reply or meeting numbers by month; why it ended in Nov 2025.
- **LinkedIn agency automation suite (TrueLeads)**: is "23+ seats" right; which of the 4 builds still run; hours saved per weekly report; can a proposal or report sample be shown blurred.
- **ABM for a software company (Innovecs)**: how many accounts got pages and video; which tool made the pages and the video; any reply or meeting result; can one page be shown with the name hidden.
- **E-signature SaaS multichannel (Signify)**: what WhatsApp and voice notes did; which Google Ads results exist; exact months (LinkedIn says Jan–Jun 2026).
- **Website-visitor engine**: which clients; how fast after a visit the follow-up went out, and proof of it; RB2B vs Albacross and why.
- **Chrome extension and MCP tools**: what each tool does in one line; who uses it daily; screens.
- **Recruitment deep dive (SendSpark, GoHighLevel)**: is this a separate card or a chapter of the signal engine; what the AI video did for reply rates.
- **Hospitality TAM build**: did the agency OK showing it; built or plan only.
- **M&A outbound audit**: yes or no; audit delivered or only drafted.
