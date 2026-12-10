# ---------- I: CV page (Graphite) ----------
v=P['graphite']; k=K(v)
c = lambda inner, extra='': f'<div style="{k.card}; padding: 22px; display: flex; flex-direction: column; gap: 12px; {extra}">{inner}</div>'
job = lambda when, role, org, line, ts, conf=False: f'<div style="display: grid; grid-template-columns: 130px 1fr; gap: 16px; padding: 14px 0; border-top: 1px solid {v["bd"]}"><span style="{k.mono}">{when}</span><div style="display: flex; flex-direction: column; gap: 6px"><div style="font-weight: 600; font-size: 16px">{role} <span style="color: {v["mute"]}; font-weight: 400">· {org}</span>{" <span style=\"color: #F5B83D; font-size: 12px\">[CONFIRM]</span>" if conf else ""}</div><span style="font-size: 14px; color: {v["mute"]}">{line}</span><div style="display: flex; gap: 6px; flex-wrap: wrap">{k.tools(ts,12)}</div></div></div>'
I = f'''<div style="max-width: 1200px; margin: 0 auto; padding: 24px 32px 48px; display: flex; flex-direction: column; gap: 16px">
{k.nav('CV')}
<div style="display: grid; grid-template-columns: 300px 1fr; gap: 16px; align-items: start; padding-top: 12px">
<div style="display: flex; flex-direction: column; gap: 14px">
{c(f'{k.ph("Headshot · square",220)}<div style="font-weight: 700; font-size: 20px">Giorgi Melikishvili</div><span style="{k.mono}">GTM engineer · Tbilisi, Georgia · UTC+4</span><a href="#" style="{k.btn}; text-align: center">⤓ Download CV (PDF)</a><div style="display: flex; gap: 8px"><a href="#" style="{k.pill}">LinkedIn</a><a href="#" style="{k.pill}">{logo("Upwork",12)} Upwork</a><a href="#" style="{k.pill}">Email</a></div>')}
{c(f'<span style="{k.mono}">Languages</span><span style="font-size: 14px">Georgian · English · Russian [CONFIRM]</span><span style="{k.mono}">Education</span><span style="font-size: 14px">Agricultural University of Georgia, 2017–2021</span>')}
{c(f'<span style="{k.mono}">Upwork record</span><div style="display: flex; gap: 8px">{k.panel("Score","5.0")}{k.panel("Jobs","[X]")}{k.panel("Hours","[X]")}</div>')}
</div>
<div style="display: flex; flex-direction: column; gap: 16px">
{c(f'<span style="{k.mono}">Summary</span><p style="margin: 0; font-size: 18px; line-height: 1.5">I build the systems behind outbound and RevOps: signals, data, sending infrastructure, CRM and the AI agents that keep them honest. Recruitment, software and marketing agencies, B2B SaaS.</p>')}
{c(f'<span style="{k.mono}">Experience</span>' + job("2026 – now","GTM engineer (contract)","B2B accounting SaaS","HubSpot workflows and Clay campaigns for the sales team.",["HubSpot","Clay","Lemlist","n8n"],True) + job("2025 – now","GTM & outreach ops","SEO link-building company","High-volume outreach, deliverability, Airtable CRM, oversight agents.",["Smartlead","Airtable","Make","Claude Code"],True) + job("2024 – 2025","Growth / outbound","Signify","Google Ads, Lemlist, WhatsApp and voice-note sequences.",["Google Ads","Lemlist","WhatsApp"]) + job("2023 – now","Freelance GTM engineer","Upwork","Clay, Make and CRM builds for 20+ clients.",["Clay","Make","HubSpot","Airtable"]) + job("earlier","Velvetech · Innovecs · Social Boost · Gegidze","","Outbound, ABM and lead generation roles.",["Expandi","Smartlead","Twilio"]))}
{c(f'<span style="{k.mono}">What clients say</span><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px"><p style="margin: 0; font-size: 15px; line-height: 1.45">“Doesn\'t just deliver; he over-delivers.”</p><p style="margin: 0; font-size: 15px; line-height: 1.45">“Has a lot of knowledge and has helped us a lot.”</p></div>')}
</div></div>
<p style="{k.mono}; margin: 0">I · CV page: sticky profile column with download, record panels; timeline with tools per role. Client names shown only where you confirm.</p>
</div>'''
boards['GlassCV'] = ('I · CV page', 1280, 1240, page('I · CV page', v, 1280, 1240, I))

# ---------- J: About / personal (Smoke) ----------
v=P['smoke']; k=K(v)
c = lambda inner, extra='': f'<div style="{k.card}; padding: 22px; display: flex; flex-direction: column; gap: 12px; {extra}">{inner}</div>'
spotify = f'<div style="background: #1d1d1d; border-radius: 14px; padding: 12px; display: flex; gap: 12px; align-items: center; border: 1px solid {v["bd"]}"><div style="width: 64px; height: 64px; border-radius: 8px; border: 1.5px dashed {v["mute"]}; display: flex; align-items: center; justify-content: center; {k.mono}">art</div><div style="flex: 1; display: flex; flex-direction: column; gap: 4px"><span style="font-weight: 600">[Your playlist / band]</span><span style="font-size: 12px; color: {v["mute"]}">Spotify embed · iframe goes here</span><div style="height: 4px; background: rgba(255,255,255,.12); border-radius: 4px"><div style="width: 35%; height: 4px; background: #1DB954; border-radius: 4px"></div></div></div><span style="width: 34px; height: 34px; border-radius: 999px; background: #1DB954; color: #000; display: flex; align-items: center; justify-content: center">▶</span></div>'
J = f'''<div style="max-width: 1180px; margin: 0 auto; padding: 24px 32px 48px; display: flex; flex-direction: column; gap: 16px">
{k.nav('About')}
<div style="padding: 12px 4px 0"><span style="{k.mono}">About · how I think</span><h1 style="{k.h}; font-weight: 800; font-size: 48px; line-height: 1.05">I build the plumbing,<br><span style="color: {v["mute"]}">so your team can have the conversations.</span></h1></div>
<div style="display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 14px">
{c(f'{k.ph("Photo at work · desk, whiteboard, or a call · 4:3",230)}<span style="{k.mono}">Tbilisi · working with EU/US teams</span>', 'grid-row: span 2')}
{c(f'<span style="{k.mono}">Voice intro · 0:45</span><div style="display: flex; align-items: center; gap: 12px"><span style="width: 44px; height: 44px; border-radius: 999px; background: {v["acc"]}; color: {v["accInk"]}; display: flex; align-items: center; justify-content: center">▶</span><div style="flex: 1; height: 30px; background: repeating-linear-gradient(90deg, {v["mute"]} 0 2px, transparent 2px 5px); opacity: .45; border-radius: 4px"></div></div><span style="font-size: 13px; color: {v["mute"]}">“Hi, I\'m Giorgi. Here\'s how I approach a new GTM stack…” · transcript below</span>')}
{c(f'<span style="{k.mono}">Off the clock</span>{spotify}<span style="font-size: 12px; color: {v["mute"]}">What I\'m listening to while building.</span>')}
{c(f'<span style="{k.mono}">My operating rules</span><ol style="margin: 0; padding-left: 18px; font-size: 14px; line-height: 1.7"><li>Signals before volume.</li><li>Every number gets a source and a date.</li><li>Automate the boring step, never the judgment.</li><li>Leave docs and a Loom behind.</li></ol>', 'grid-column: span 2')}
</div>
<div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px">
{c(f'<span style="{k.mono}">Now</span><span style="font-size: 14px">Building agent oversight for outbound ops.</span>')}
{c(f'<span style="{k.mono}">Learning</span><span style="font-size: 14px">MCP servers, Claude Code agents.</span>')}
{c(f'<span style="{k.mono}">Community</span><span style="font-size: 14px">Clay Club Europe [CONFIRM]</span>')}
{c(f'<span style="{k.mono}">Reading</span><span style="font-size: 14px">[Your book]</span>')}
</div>
<p style="{k.mono}; margin: 0">J · About: voice intro, photo, operating rules, a small Spotify card. Personal, but kept to one row so it never outweighs the work.</p>
</div>'''
boards['GlassAbout'] = ('J · About + personal', 1280, 1000, page('J · About + personal', v, 1280, 1000, J))

# ---------- K: KPI-first homepage (Midnight) ----------
v=P['midnight']; k=K(v)
c = lambda inner, extra='': f'<div style="{k.card}; padding: 22px; display: flex; flex-direction: column; gap: 10px; {extra}">{inner}</div>'
bars = "".join(f'<div style="flex: 1; display: flex; flex-direction: column; justify-content: end; align-items: center; gap: 6px"><div style="width: 100%; height: {hgt}px; border-radius: 8px 8px 4px 4px; background: {v["acc"] if i==5 else "rgba(148,163,184,.25)"}"></div><span style="{k.mono}; font-size: 10px">W{i+1}</span></div>' for i,hgt in enumerate([40,52,48,70,88,112]))
K_ = f'''<div style="max-width: 1200px; margin: 0 auto; padding: 24px 32px 48px; display: flex; flex-direction: column; gap: 16px">
{k.nav()}
<div style="display: grid; grid-template-columns: 1.1fr 1fr; gap: 16px; padding-top: 18px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 14px"><span style="{k.mono}">GTM engineer · signals, data, outreach, CRM, AI</span><h1 style="{k.h}; font-weight: 800; font-size: 58px; line-height: 1">Numbers first.<br><span style="color: {v["mute"]}">Then how I got them.</span></h1><div style="display: flex; gap: 10px"><a href="#" style="{k.btn}">See the systems</a><a href="#" style="{k.pill}; padding: 11px 18px; font-size: 14px">▶ 30-sec intro</a></div></div>
{c(f'<div style="display: flex; justify-content: space-between"><span style="{k.mono}">Positive replies · hiring-signal engine</span><span style="{k.mono}">[date range]</span></div><div style="display: flex; gap: 8px; height: 140px; align-items: end">{bars}</div><span style="font-size: 12px; color: {v["mute"]}">Placeholder chart · your real weekly data goes here</span>')}
</div>
<div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px">''' + "".join(c(f'<span style="{k.mono}">{a}</span><div style="{k.h}; font-weight: 800; font-size: 38px">{b}</div><span style="font-size: 12px; color: {v["mute"]}">{d}</span><span style="font-size: 12px; color: {v["acc"]}">↗ {e}</span>') for a,b,d,e in [("Bounce rate","[X]%","Smartlead · [month]","Outreach ops case"),("Speed to lead","[X] min","HubSpot · [month]","Revenue engine case"),("Hours saved / wk","[X]","client estimate","Reporting card"),("Reply rate","[X]%","Instantly · [month]","Hiring-signal case")]) + f'''</div>
<div style="{k.card}; padding: 22px; display: flex; flex-direction: column; gap: 14px"><div style="display: flex; justify-content: space-between"><span style="{k.mono}">Every system, one pipeline · hover a stage to light the cases that touch it</span></div><div style="display: flex; gap: 8px">{k.step("1 · Signal","Who is in-market")}{k.arrow()}{k.step("2 · Data","Enrich + verify")}{k.arrow()}{k.step("3 · Send","Infra + sequences", True)}{k.arrow()}{k.step("4 · CRM","Route + track")}{k.arrow()}{k.step("5 · AI","Watch + fix")}</div><div style="display: flex; gap: 8px; flex-wrap: wrap"><span style="{k.mono}">Lit by stage 3:</span><span style="{k.pillOn}">Outreach ops + AI oversight</span><span style="{k.pillOn}">Hiring-signal engine</span><span style="{k.pill}; opacity: .45">HubSpot revenue engine</span><span style="{k.pill}; opacity: .45">Visitor-ID inbound</span></div></div>
<p style="{k.mono}; margin: 0">K · KPI-first: a chart and 4 dated KPIs above the fold, each linked to its case; the GTM pipeline as the site\'s spine. Midnight palette.</p>
</div>'''
boards['GlassKPI'] = ('K · KPI-first home', 1280, 1000, page('K · KPI-first home', v, 1280, 1000, K_))
