# ---------- D: Dense bento (Graphite) ----------
v=P['graphite']; k=K(v)
grid = lambda cols, inner, gap=14: f'<div style="display: grid; grid-template-columns: {cols}; gap: {gap}px">{inner}</div>'
c = lambda inner, extra='': f'<div style="{k.card}; padding: 22px; display: flex; flex-direction: column; gap: 12px; {extra}">{inner}</div>'
marq = "".join(f'<span style="display: inline-flex; align-items: center; gap: 8px; font-size: 14px; color: {v["mute"]}; white-space: nowrap">{logo(t,18)}{t}</span>' for t in ['Clay','HubSpot','Airtable','Make','n8n','Smartlead','Lemlist','Claude Code','Cloudflare Workers','Apollo','Instantly','Zapier'])
D = f'''<div style="max-width: 1200px; margin: 0 auto; padding: 24px 32px 48px; display: flex; flex-direction: column; gap: 14px">
{k.nav()}
{grid('2fr 1fr 1fr', c(f'<span style="{k.mono}">GTM engineer · Tbilisi · available for 2 projects</span><h1 style="{k.h}; font-weight: 800; font-size: 60px; line-height: 1; letter-spacing: -0.035em">The right buyers,<br><span style="color: {v["mute"]}">at the right moment.</span></h1><p style="margin: 0; color: {v["mute"]}; font-size: 16px; max-width: 520px">Signal, data, outreach and CRM systems that put the right people in front of your team, with the context to act.</p><div style="display: flex; gap: 10px"><a href="#" style="{k.btn}">See the systems</a><a href="#" style="{k.pill}; padding: 11px 18px; font-size: 14px">Download CV</a></div>', 'grid-row: span 2; padding: 30px; justify-content: space-between')
 + c(f'{k.ph("Your photo · 4:5, natural light",170)}<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-weight: 600">Giorgi Melikishvili</span><span style="{k.mono}">GTM engineer</span></div>', 'grid-row: span 2')
 + c(f'<span style="{k.mono}">Hear it from me</span><div style="display: flex; align-items: center; gap: 12px"><span style="width: 44px; height: 44px; border-radius: 999px; background: {v["acc"]}; color: {v["accInk"]}; display: flex; align-items: center; justify-content: center">▶</span><div style="flex: 1; height: 28px; background: repeating-linear-gradient(90deg, {v["mute"]} 0 2px, transparent 2px 6px); opacity: .5; border-radius: 4px"></div></div><span style="font-size: 13px; color: {v["mute"]}">0:25 intro · your ElevenLabs voice</span>')
 + c(f'<span style="{k.mono}">Upwork</span><div style="font-family: {v["hf"]}, sans-serif; font-weight: 800; font-size: 38px">5.0 ★</div><span style="font-size: 13px; color: {v["mute"]}">[X] jobs · Top Rated [CONFIRM]</span>'))}
<div style="{k.card}; padding: 14px 22px; display: flex; gap: 34px; overflow: hidden; border-radius: 999px">{marq}</div>
{grid('repeat(4, 1fr)', c(f'<span style="{k.mono}">Bounce rate</span><div style="{k.h}; font-size: 34px; font-weight: 800">[X]%</div><span style="font-size: 12px; color: {v["mute"]}">source, date</span>') + c(f'<span style="{k.mono}">Hours saved / week</span><div style="{k.h}; font-size: 34px; font-weight: 800">[X]</div><span style="font-size: 12px; color: {v["mute"]}">source, date</span>') + c(f'<span style="{k.mono}">Systems shipped</span><div style="{k.h}; font-size: 34px; font-weight: 800">20+</div><span style="font-size: 12px; color: {v["mute"]}">since 2023</span>') + c(f'<span style="{k.mono}">Industries</span><div style="{k.h}; font-size: 34px; font-weight: 800">6</div><span style="font-size: 12px; color: {v["mute"]}">recruitment, SaaS, agencies…</span>'))}
<div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center"><span style="{k.mono}; margin-right: 6px">What hurts?</span><span style="{k.pillOn}">My tools don't talk</span><span style="{k.pill}">I want AI agents that work</span><span style="{k.pill}">I don't trust the numbers</span><span style="{k.pill}">Inbound goes nowhere</span><span style="{k.pill}">We land in spam</span><span style="{k.pill}">Lists are manual</span></div>
{grid('1.4fr 1fr 1fr', c(f'{k.ph("Diagram or screenshot · 16:9",150)}<div style="display: flex; justify-content: space-between"><span style="{k.mono}">Flagship · 3 recruitment agencies</span><span style="{k.mono}">2025</span></div><h3 style="{k.h}; font-size: 22px">Hiring-signal prospecting engine</h3><div style="display: flex; gap: 6px; flex-wrap: wrap">{k.tools(["Clay","Apollo","Instantly","Expandi"])}</div>', 'grid-row: span 2')
 + c(f'<span style="{k.mono}">Flagship · SEO link-building co.</span><h3 style="{k.h}; font-size: 19px">Outreach ops with AI oversight</h3><div style="display: flex; gap: 8px">{k.panel("Bounce","[X]%")}{k.panel("Agents","3")}</div>')
 + c(f'<span style="{k.mono}">Flagship · B2B consultancy</span><h3 style="{k.h}; font-size: 19px">HubSpot revenue engine</h3><div style="display: flex; gap: 8px">{k.panel("Speed to lead","[X] min")}{k.panel("Stages","6")}</div>')
 + c(f'<div style="display: flex; align-items: center; gap: 10px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="{v["ink"]}" stroke-width="1.6"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span style="font-weight: 700">Locked, <span style="color: {v["mute"]}">for now.</span></span></div><span style="font-size: 13px; color: {v["mute"]}">Agentic GTM stack for a marketing agency</span><a href="#" style="{k.pill}; align-self: flex-start">Ask for the key</a>')
 + c(f'<span style="{k.mono}">Client review · Upwork · 5.0</span><p style="margin: 0; font-size: 16px; line-height: 1.45">“Creative and proactive in finding solutions to our request.”</p>'))}
{grid('repeat(3, 1fr)', "".join(c(f'<span style="{k.mono}">Build card</span><div style="font-weight: 600">{t}</div><div style="display: flex; gap: 6px; flex-wrap: wrap">{k.tools(ts,12)}</div>') for t,ts in [("Weekly client reports, automated",["Make","n8n","HubSpot"]),("Per-account ABM landing pages",["Clay","Webflow" if False else "HubSpot"]),("Visitor-ID inbound engine",["RB2B","Albacross","Slack"])]))}
<p style="{k.mono}; margin: 2px 0 0">D · Dense bento: more cards, photo + voice cards, logo marquee, problem picker. Graphite palette.</p>
</div>'''
boards['GlassBento'] = ('D · Dense bento', 1280, 1500, page('D · Dense bento', v, 1280, 1500, D))

# ---------- E: Console / explorer (Midnight) ----------
v=P['midnight']; k=K(v)
c = lambda inner, extra='': f'<div style="{k.card}; padding: 20px; display: flex; flex-direction: column; gap: 12px; {extra}">{inner}</div>'
side = lambda title, items, on: f'<div style="display: flex; flex-direction: column; gap: 6px"><span style="{k.mono}; margin-bottom: 4px">{title}</span>' + "".join(f'<span style="{k.pillOn if i==on else k.pill}; justify-content: space-between"><span>{i}</span><span style="opacity: .7">{n}</span></span>' for i,n in items) + '</div>'
rowcard = lambda t, who, ts, m, active=False: f'<div style="{k.card}; padding: 16px 18px; display: grid; grid-template-columns: 1fr auto; gap: 10px; {"border-color: "+v["acc"]+";" if active else ""}"><div style="display: flex; flex-direction: column; gap: 6px"><span style="{k.mono}">{who}</span><span style="font-weight: 600; font-size: 16px">{t}</span><div style="display: flex; gap: 6px; flex-wrap: wrap">{k.tools(ts,12)}</div></div><div style="text-align: right"><div style="{k.mono}">{m[0]}</div><div style="font-weight: 700; font-size: 22px">{m[1]}</div></div></div>'
E = f'''<div style="max-width: 1240px; margin: 0 auto; padding: 24px 28px 40px; display: flex; flex-direction: column; gap: 16px">
{k.nav()}
<div style="display: flex; justify-content: space-between; align-items: end; padding: 14px 4px 0"><div><span style="{k.mono}">Systems explorer</span><h1 style="{k.h}; font-size: 44px; font-weight: 800">Pick a problem. See what I built for it.</h1></div><span style="{k.mono}">11 systems · 4 locked</span></div>
<div style="display: grid; grid-template-columns: 230px 1fr 380px; gap: 16px; align-items: start">
<div style="{k.card}; padding: 18px; display: flex; flex-direction: column; gap: 18px">{side("Problem",[("Tools don't talk",4),("AI agents",3),("Untrusted numbers",3),("Inbound leaks",2),("Spam",2)],"AI agents")}{side("Role",[("GTM",9),("RevOps",5),("AI / automation",6),("Growth",4)],"")}</div>
<div style="display: flex; flex-direction: column; gap: 12px">
{rowcard("Outreach ops with AI oversight","SEO link-building co. · 2026",["Smartlead","Airtable","n8n","Claude Code"],("Bounce","[X]%"),True)}
{rowcard("Agentic GTM stack","Marketing agency · locked",["Clay","Prospeo","HubSpot","MCP servers"],("Status","🔒"))}
{rowcard("Chrome extension + MCP tools","Internal · 2026",["Chrome extensions","Cloudflare Workers","Claude Code"],("Users","[X]"))}
<div style="{k.card}; padding: 14px 18px; opacity: .55"><span style="{k.mono}">3 more match "AI agents" with Role = all</span></div>
</div>
{c(f'<div style="display: flex; justify-content: space-between"><span style="{k.mono}">Detail panel · opens on click</span><span style="{k.mono}">esc ✕</span></div><h3 style="{k.h}; font-size: 22px">Outreach ops with AI oversight</h3><p style="margin: 0; font-size: 14px; color: {v["mute"]}; line-height: 1.5">High-volume outreach for two teams, with agents that watch bounce, reply and inbox health and flag problems before they cost a domain.</p>{k.ph("Screenshot: oversight dashboard",130)}<div style="display: flex; gap: 8px; flex-wrap: wrap">{k.panel("Bounce","[X]%","Smartlead · [date]")}{k.panel("Mailboxes","[X]","settle 68/36/100+ first")}{k.panel("Alerts / wk","[X]")}</div><div style="display: flex; gap: 6px; flex-wrap: wrap"><span style="{k.mono}">Steps:</span><span style="{k.pill}">Send</span><span style="{k.pill}">Monitor</span><span style="{k.pillOn}">AI review</span><span style="{k.pill}">Fix / pause</span></div><a href="#" style="{k.btn}; text-align: center">Open the full case →</a>', 'position: sticky; top: 0')}
</div>
<p style="{k.mono}; margin: 0">E · Console: filters on the left, compact system rows, a detail drawer with data panels. Answers "how do projects interact with panels and cards". Midnight palette.</p>
</div>'''
boards['GlassConsole'] = ('E · Systems explorer', 1280, 1000, page('E · Systems explorer', v, 1280, 1000, E))

# ---------- F: Case page (Smoke) ----------
v=P['smoke']; k=K(v)
c = lambda inner, extra='': f'<div style="{k.card}; padding: 24px; display: flex; flex-direction: column; gap: 14px; {extra}">{inner}</div>'
F = f'''<div style="max-width: 1180px; margin: 0 auto; padding: 24px 32px 48px; display: flex; flex-direction: column; gap: 18px">
{k.nav()}
<div style="display: grid; grid-template-columns: 1.3fr 1fr; gap: 18px; align-items: end; padding-top: 18px">
<div style="display: flex; flex-direction: column; gap: 12px"><span style="{k.mono}">← All systems · Flagship 01 · Recruitment · 2025</span><h1 style="{k.h}; font-weight: 800; font-size: 54px; line-height: 1.02">Hiring-signal prospecting engine</h1><p style="margin: 0; color: {v["mute"]}; font-size: 17px; line-height: 1.55">When a company posts a role, the agencies' recruiters hear about it first, with the hiring manager, the context and a first message ready.</p><div style="display: flex; gap: 6px; flex-wrap: wrap">{k.tools(["Clay","Apollo","Instantly","Expandi","SendSpark","HubSpot"])}</div></div>
{c(f'{k.ph("Loom walkthrough · 2–3 min",150)}<div style="display: flex; justify-content: space-between"><span style="{k.mono}">Narrated by me</span><span style="{k.mono}">▶ 0:40 audio</span></div>', 'padding: 16px')}
</div>
<div style="display: flex; gap: 10px; flex-wrap: wrap">{k.panel("Reply rate","[X]%","Instantly · [date]")}{k.panel("Research time","−[X] hrs/wk","client estimate")}{k.panel("Agencies","3","same engine")}{k.panel("Channels","Email + LinkedIn + video")}</div>
{c(f'<div style="display: flex; justify-content: space-between"><span style="{k.mono}">How it works · click a step</span><span style="{k.mono}">5 steps</span></div><div style="display: flex; gap: 8px; flex-wrap: wrap">{k.step("Trigger","Job post detected")}{k.arrow()}{k.step("Step","Find hiring manager")}{k.arrow()}{k.step("Gate","Fit + not in CRM", True)}{k.arrow()}{k.step("AI","Write the opener")}{k.arrow()}{k.step("Output","Sequence + CRM")}</div><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; background: rgba(0,0,0,.25); border: 1px solid {v["bd"]}; border-radius: 18px; padding: 16px"><div style="display: flex; flex-direction: column; gap: 8px"><span style="{k.mono}">Selected · Gate</span><div style="font-weight: 600; font-size: 18px">Fit + not in CRM</div><p style="margin: 0; font-size: 14px; color: {v["mute"]}; line-height: 1.5">Drops companies outside size and region, and anyone already in an open deal, so recruiters never double-contact a client.</p><div style="display: flex; gap: 6px">{k.tools(["Clay","HubSpot"],12)}</div></div>{k.ph("Screenshot: Clay table, filters visible (blur names)",140)}</div>')}
<div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px">
{c(f'<span style="{k.mono}">Decision</span><div style="font-weight: 600">Signals over static lists</div><p style="margin: 0; font-size: 14px; color: {v["mute"]}">Why: a posted role is a dated reason to talk.</p>')}
{c(f'<span style="{k.mono}">What broke</span><div style="font-weight: 600">Duplicate roles across boards</div><p style="margin: 0; font-size: 14px; color: {v["mute"]}">Fix: hash on company + title + week.</p>')}
{c(f'<span style="{k.mono}">Client review · 5.0</span><p style="margin: 0; font-size: 15px; line-height: 1.45">“Talented, and I highly recommend anyone needing help using Clay.”</p>')}
</div>
<div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px">{k.ph("Screenshot 2 · sequence",120)}{k.ph("Screenshot 3 · CRM view",120)}{k.ph("Screenshot 4 · result chart",120)}</div>
<p style="{k.mono}; margin: 0">F · Case page: Loom + audio top right, dated metric panels, clickable diagram with a detail panel, decisions and what broke, screenshot slots. Smoke palette.</p>
</div>'''
boards['GlassCase'] = ('F · Case page', 1280, 1420, page('F · Case page', v, 1280, 1420, F))

# ---------- G: Toolkit with logos (Graphite) ----------
v=P['graphite']; k=K(v)
layers = [('Signals & data',['Clay','Apollo','Prospeo','Sales Navigator','RB2B','Albacross','MillionVerifier','Semrush']),('Outreach',['Smartlead','Lemlist','Instantly','Expandi','PlusVibe','SendSpark','Twilio','Amplemarket']),('Infrastructure',['Inboxkit','Cloudflare Workers','Google Workspace','Microsoft 365']),('CRM',['HubSpot','Airtable','GoHighLevel','Kommo','Zoho','Salesforce']),('Automation & AI',['Make','n8n','Zapier','Claude Code','MCP servers','OpenAI']),('Analytics & ads',['GA4','Looker Studio','Google Ads','Meta Ads','LinkedIn Ads'])]
tile = lambda t, on=False: f'<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px 8px; border-radius: 16px; border: 1px solid {v["acc"] if on else v["bd"]}; background: {"rgba(91,124,255,.12)" if on else "rgba(255,255,255,.03)"}; text-align: center">{logo(t,28)}<span style="font-size: 12px">{t}</span></div>'
G = f'''<div style="max-width: 1200px; margin: 0 auto; padding: 24px 32px 48px; display: flex; flex-direction: column; gap: 16px">
{k.nav('Toolkit')}
<div style="padding: 12px 4px 0"><span style="{k.mono}">Toolkit · click a tool to see where I used it</span><h1 style="{k.h}; font-weight: 800; font-size: 44px">The stack, by layer.</h1></div>
<div style="display: grid; grid-template-columns: 1fr 340px; gap: 16px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 12px">''' + "".join(f'<div style="{k.card}; padding: 18px"><div style="{k.mono}; margin-bottom: 10px">{n}</div><div style="display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px">' + "".join(tile(t, t=='Clay') for t in ts) + '</div></div>' for n,ts in layers) + f'''</div>
<div style="{k.card}; padding: 22px; display: flex; flex-direction: column; gap: 12px"><div style="display: flex; align-items: center; gap: 10px">{logo('Clay',30)}<h3 style="{k.h}; font-size: 22px">Clay</h3></div><span style="{k.mono}">Used in 5 systems · since 2023</span><div style="display: flex; flex-direction: column; gap: 8px">''' + "".join(f'<div style="border: 1px solid {v["bd"]}; border-radius: 14px; padding: 10px 12px; display: flex; justify-content: space-between"><span style="font-size: 14px">{a}</span><span style="{k.mono}">{b}</span></div>' for a,b in [("Hiring-signal engine","flagship"),("Agentic GTM stack","🔒"),("ABM for a software agency","card"),("Inbound visitor engine","card"),("E-sign multichannel","card")]) + f'''</div><p style="margin: 0; font-size: 13px; color: {v["mute"]}">Dashed squares = logo still to drop into Drive “01 Tool logos”.</p></div>
</div>
<p style="{k.mono}; margin: 0">G · Toolkit: real logos where I could get them (Simple Icons), dashed monograms where you need to add one.</p>
</div>'''
boards['GlassToolkit'] = ('G · Toolkit with logos', 1280, 1180, page('G · Toolkit with logos', v, 1280, 1180, G))

# ---------- H: Mobile (Graphite) ----------
v=P['graphite']; k=K(v)
c = lambda inner, extra='': f'<div style="{k.card}; padding: 18px; display: flex; flex-direction: column; gap: 10px; {extra}">{inner}</div>'
H = f'''<div style="padding: 16px; display: flex; flex-direction: column; gap: 12px">
<div style="{k.card}; border-radius: 999px; padding: 8px 8px 8px 14px; display: flex; justify-content: space-between; align-items: center">{k.avatar(28)}<span style="font-weight: 700">Giorgi M.</span><span style="{k.btn}; padding: 8px 14px; font-size: 13px">Book</span></div>
<span style="{k.mono}; padding-top: 10px">GTM engineer · Tbilisi</span>
<h1 style="{k.h}; font-weight: 800; font-size: 40px; line-height: 1.02">The right buyers,<br><span style="color: {v["mute"]}">at the right moment.</span></h1>
<div style="display: flex; gap: 8px; overflow: hidden"><span style="{k.pillOn}">Tools don't talk</span><span style="{k.pill}">AI agents</span><span style="{k.pill}">Spam</span></div>
{c(f'{k.ph("Diagram · 16:9",120)}<span style="{k.mono}">Flagship · recruitment</span><div style="font-weight: 700; font-size: 18px">Hiring-signal engine</div><div style="display: flex; gap: 8px">{k.panel("Reply","[X]%")}{k.panel("Agencies","3")}</div>')}
{c(f'<span style="{k.mono}">Flagship · SEO link-building</span><div style="font-weight: 700; font-size: 18px">Outreach ops + AI oversight</div>')}
{c(f'<div style="font-weight: 700">🔒 Locked, <span style="color: {v["mute"]}">for now.</span></div>')}
</div>'''
boards['GlassMobile'] = ('H · Mobile', 390, 900, page('H · Mobile', v, 390, 900, H))
