import sys
sys.argv=['x']
exec(open('/home/user/gen/gen2.py').read().split("boards = {}")[0])
fonts = [
 ("1 · Inter Tight + JetBrains Mono","Inter Tight","Inter","JetBrains Mono","Current. Sharp, technical, very readable."),
 ("2 · Geist + Geist Mono","Geist","Geist","Geist Mono","Vercel's family. Clean, modern, slightly softer."),
 ("3 · Manrope + IBM Plex Mono","Manrope","Manrope","IBM Plex Mono","Rounder letters; matches the smooth-corner look."),
 ("4 · Instrument Serif + Inter","Instrument Serif","Inter","JetBrains Mono","Serif headlines; more editorial and personal."),
 ("5 · Bricolage Grotesque + DM Mono","Bricolage Grotesque","Inter","DM Mono","Most character; distinctive without being loud."),
]
fam = "family=Inter+Tight:wght@700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono&family=Geist:wght@400;600;800&family=Geist+Mono&family=Manrope:wght@400;600;800&family=IBM+Plex+Mono&family=Instrument+Serif&family=Bricolage+Grotesque:wght@600;800&family=DM+Mono"
bd="rgba(255,255,255,.09)"
def card(h,b,m,acc,bg,accInk="#fff",w=400):
    hw = 400 if h=="Instrument Serif" else 800
    return f'''<div style="background: rgba(255,255,255,.045); border: 1px solid {bd}; border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 10px; width: {w}px; box-shadow: inset 0 1px 0 rgba(255,255,255,.06)">
<span style="font-family: '{m}', monospace; font-size: 11px; color: #8C9099">3 recruitment agencies · 2025</span>
<div style="font-family: '{h}', sans-serif; font-weight: {hw}; font-size: 30px; line-height: 1.05; letter-spacing: -0.02em">Hiring-signal engine</div>
<div style="font-family: '{b}', sans-serif; font-size: 14px; color: #B4B8C0">Finds companies hiring now and hands recruiters the right contact.</div>
<div style="display: flex; gap: 8px"><div style="flex: 1; background: rgba(0,0,0,.3); border: 1px solid {bd}; border-radius: 12px; padding: 8px 10px"><div style="font-family: '{m}', monospace; font-size: 10px; color: #8C9099">REPLY RATE</div><div style="font-family: '{h}', sans-serif; font-weight: {hw}; font-size: 24px">12.4%</div></div><div style="flex: 1; background: rgba(0,0,0,.3); border: 1px solid {bd}; border-radius: 12px; padding: 8px 10px"><div style="font-family: '{m}', monospace; font-size: 10px; color: #8C9099">AGENCIES</div><div style="font-family: '{h}', sans-serif; font-weight: {hw}; font-size: 24px">3</div></div></div>
<div style="display: flex; gap: 8px; align-items: center"><span style="background: {acc}; color: {accInk}; border-radius: 999px; padding: 8px 14px; font-family: '{b}', sans-serif; font-weight: 600; font-size: 13px">Open the case</span><span style="border: 1px solid {acc}; color: {acc}; border-radius: 999px; padding: 6px 12px; font-family: '{m}', monospace; font-size: 11px">AI step</span></div>
</div>'''
rows = "".join(f'<div style="display: flex; gap: 24px; align-items: center"><div style="width: 300px; display: flex; flex-direction: column; gap: 6px"><div style="font-family: \'{h}\', sans-serif; font-size: 22px; font-weight: {400 if h=="Instrument Serif" else 700}">{n}</div><div style="font-family: Inter; font-size: 13px; color: #8C9099">{note}</div></div>{card(h,b,m,"#5B7CFF","#0C0D10")}</div>' for n,h,b,m,note in fonts)
accents=[("Electric blue","#5B7CFF","#fff"),("Acid lime","#C6F432","#0A1020"),("Ice","#7DD3FC","#0E0E0E"),("Signal orange","#FF7A45","#140A05"),("Mint","#5EEAD4","#06201C"),("Plain white","#EDEDED","#0C0D10")]
bgs=[("Graphite","#0C0D10"),("Midnight","#0A1020"),("Smoke","#141414"),("Deep green","#0B1210")]
sw = "".join(f'<div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start"><div style="width: 120px; height: 64px; border-radius: 16px; background: {c}"></div><span style="font-family: Inter; font-size: 13px">{n}</span><span style="font-family: \'JetBrains Mono\'; font-size: 11px; color: #8C9099">{c}</span></div>' for n,c,_ in accents)
bgsw = "".join(f'<div style="display: flex; flex-direction: column; gap: 8px"><div style="width: 160px; height: 64px; border-radius: 16px; background: {c}; border: 1px solid rgba(255,255,255,.12)"></div><span style="font-family: Inter; font-size: 13px">{n}</span><span style="font-family: \'JetBrains Mono\'; font-size: 11px; color: #8C9099">{c}</span></div>' for n,c in bgs)
combos = "".join(f'<div style="background: {bg}; border-radius: 26px; padding: 18px; border: 1px solid rgba(255,255,255,.08)">{card("Inter Tight","Inter","JetBrains Mono",a,bg,ai,340)}<div style="font-family: \'JetBrains Mono\'; font-size: 11px; color: #8C9099; margin-top: 10px">{bn} + {an}</div></div>' for (bn,bg),(an,a,ai) in [(bgs[0],accents[0]),(bgs[1],accents[1]),(bgs[2],accents[2]),(bgs[0],accents[3]),(bgs[3],accents[4]),(bgs[0],accents[5])])
def pg(title,w,h,body):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?{fam.replace('&','&amp;')}&amp;display=swap" rel="stylesheet">
<style>body{{margin:0;background:#0C0D10}}</style>
</helmet>
<div style="min-height: {h}px; background: #0C0D10; color: #F2F3F5; font-family: Inter, sans-serif; padding: 40px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 28px">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
out='/mnt/user-data/outputs/artifacts/abf65f55/project'
open(f'{out}/Fonts.dc.html','w').write(pg('Font pairings',800,1600,f'<div style="font-family: \'JetBrains Mono\'; font-size: 12px; color: #8C9099">FONT PAIRINGS · same card, same colours</div>{rows}'))
open(f'{out}/Colours.dc.html','w').write(pg('Colours',1340,1180,f'<div style="font-family: \'JetBrains Mono\'; font-size: 12px; color: #8C9099">ACCENT · one colour, used only for buttons, links and the selected step</div><div style="display: flex; gap: 20px; flex-wrap: wrap">{sw}</div><div style="font-family: \'JetBrains Mono\'; font-size: 12px; color: #8C9099">BACKGROUND</div><div style="display: flex; gap: 20px">{bgsw}</div><div style="font-family: \'JetBrains Mono\'; font-size: 12px; color: #8C9099">COMBINATIONS ON A REAL CARD</div><div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px">{combos}</div>'))
print('ok')
