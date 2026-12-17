# melobuilds.com site map

What every page shows, in order, which card type goes where, and where each project lands.
Checked against the code on `claude/pocket` (16 Dec 2026). Update this file when a page changes.

Every path on the site ends in one of three actions: **Book a call** (Calendly popup), **Plan my fix** (form) or **Download the CV**.

---

## 1. Pages, section by section

### Home `/`
| # | Section | Card type | Fed by |
|---|---|---|---|
| 1 | Intro: hook + rotating second line | text | `site.hook`, `site.hookRotate` |
| 2 | Pocket profile: name, role, status, voice intro, facts strip, services, **project list** (4 shown, "All systems" opens the rest), stack marquee, Book a call | profile card + project rows | `site.ts`, `flagships` + `cards` |
| 3 | Companies I've worked with: logo grid + "Your team next" | client logo | company list in `index.astro`, `public/logos/companies/` |
| 4 | Automation library strip: picked tiles + "See all" | automation tile (design A "product window") | `automations.ts` entries with `ui` |
| 5 | Sound familiar? 10 problems, each tagged revenue / time / cost, click opens Systems filtered | problem row | `problems`, `outcomes` |
| 6 | Plan my fix: 5-question form, gives a first plan plus 1–3 links to the closest case or automation | form | `PlanForm`, `problems`, `work-catalogue.ts` (add a new flagship there when it goes live) |
| 7 | Sign-off card + footer links | CTA | `site` |

### Systems `/systems/`
| # | Section | Card type |
|---|---|---|
| 1 | "Pick a problem. See what I built." | text |
| 2 | Explorer: problem + lens filters, list left, preview panel right | case row + preview panel (cover art, client/period/status, title, one line, steps, link) |

Flagships open their own page. Short cards only open the preview panel today (see section 4).

### Case page `/systems/<slug>/` (flagships only)
Order on the page:
1. Hero: title, one line, client / period / status, tool chips, problem chips, **video slot** (empty until he records)
2. KPI tiles, small stats strip, conversion charts, market benchmark (benchmarks never presented as his results)
3. The problem, then Before and after
4. **The system**: clickable node diagram (what, rule, example, why, drops)
5. Signals panel / copy-test email card / "What the owner sees" panel (only where the case has one)
6. Numbers, Decisions that mattered, Result
7. What broke, and what I changed
8. What's next, related card, Screens
9. Lock box if `locked` is `true` (all) or `'detail'` (numbers and screens behind the password)

### Automations `/automations/`
Hero, filters (platform, outcome), tiles grouped by project ("Other clients" for one-offs), "Need one of these?" CTA. 16 tiles today.

### Toolkit `/toolkit/`
6 layers (Signals & data, Outreach, Infrastructure, CRM, Automation & AI, Analytics & ads). Each tool: logo, depth 1–3, and the systems that used it.

### CV `/cv/`
Photo + name card, Experience (LinkedIn dates), Education, Upwork reviews word for word, CV PDF download (`Giorgi-Melikishvili-CV-2027.pdf`).

### Hidden or unlisted
- `/about/` hidden, redirects home. Needs his call: finish (photo at work, voice, "how a project runs") or delete.
- `/lab/` test page for 21st components, not linked.
- `404`.

---

## 2. Card types: what each one must carry

Design work should start from these seven shapes. Every new project is one of them.

| Type | Where it shows | Required fields | Visual must-haves |
|---|---|---|---|
| **Flagship case** | Home project list, Systems, own page, Toolkit, CV | problem, 5–10 `nodes`, 2–4 sourced `kpis`, 3–5 `decisions`, `broke`, `result`, video slot | cover art, diagram, big numbers with source, "what broke" story |
| **Short card** | Home project list, Systems preview | title, oneLine, client descriptor, tools, status, period, problems, lenses; optional `nodes`, 1–2 facts | cover art, step rail if it has nodes, status chip |
| **Automation tile** | Automations, Home strip | name, platform, trigger, 3–5 steps, outcome (revenue/time/cost), project | product-window frame, trigger → steps → output, platform logos |
| **Problem** | Home "Sound familiar?", Systems filter | buyer's words, outcome, one-line fix | quote style, outcome tag, tool badges |
| **Tool** | Toolkit, chips everywhere | layer, depth 1–3, logo | logo tile, depth marker |
| **Client logo** | Home grid | name, logo, permission | wordmark or icon + name |
| **Review** | CV page | exact Upwork text, job title, "Upwork client, 5.0" | quote card, no names, never an overall 5.0 |

---

## 3. Where a new project goes

1. One trigger, a few steps, one output → **Automation tile**. Link it to its parent project if there is one.
2. A whole system, but no diagram or proof yet → **Short card**. Upgrade later.
3. Diagram + 2 or more real, dated numbers + something that broke and got fixed → **Flagship**.
4. Sensitive client → industry descriptor only ("E-signature SaaS"); lock numbers with `locked: 'detail'` if needed.
5. Solves something the 10 problems don't cover → add a problem so Home and filters pick it up.
6. Never present unbuilt work as built. Plans and audits are labelled **Blueprint** or **Audit**.

Target mix: 5–6 flagships, 8–12 short cards, 20–30 automations. Today: 6 / 4 / 16.

---

## 4. Inventory

| Project | Now | Next step |
|---|---|---|
| Signal-based prospecting engine | Flagship | video; monthly numbers if he finds them |
| Outreach ops with AI oversight (SEO link-building company) | Flagship, part locked | video; 300+ vs 200+ mailboxes |
| HubSpot revenue engine (B2B cybersecurity consultancy) | Flagship | video |
| Multi-client outbound run by AI agents | Flagship | video; 3–4 vs 7–8 clients |
| Automation suite, LinkedIn agency | Flagship (case 06, `/systems/linkedin-agency-suite/`), facts in `docs/facts/linkedin-agency-suite.md` | video |
| Multichannel outbound, IT services | Short card | flagship candidate (backlog #1) |
| Hyper-personalised ABM, software company | Short card | flagship if landing pages or video can be shown |
| Multichannel growth, e-signature SaaS | Short card | short card with page |
| Inbound and website-visitor engine | Short card | short card with page |
| Chrome extension and MCP tools | Short card | short card with page + screens |
| Recruitment SendSpark / GoHighLevel deep dive | Not on site | interview first: own card or part of signal engine? |
| Hospitality TAM build (shift-scheduling SaaS) | Not on site | needs his and the agency's OK |
| M&A outbound audit | Not on site | needs his yes; label as Audit |
| Synder | Off | stays off unless he says otherwise |

Open PR #1 (`claude/project-thread-2118dj`) already gives the six short cards a problem, diagram, build facts, decisions and their own pages. Merging it moves them to "short card with page". It waits on his OK.
