import json, re, os, sys
L = "/home/user/logos/out"
man = json.load(open(f"{L}/manifest.json"))
def logo(tool, size=18):
    m = next((x for x in man if x['tool']==tool), None)
    if not m: return ''
    s = open(f"{L}/svg/{m['file']}").read()
    s = re.sub(r'<title>.*?</title>', '', s)
    return s.replace('<svg ', f'<svg width="{size}" height="{size}" aria-hidden="true" ', 1)

P = {
 'graphite': dict(font="Inter+Tight:wght@500;700;800&family=Inter:wght@400;500&family=JetBrains+Mono", hf="'Inter Tight'", bf="Inter", mf="'JetBrains Mono'", bg="#0C0D10", glow="rgba(76,111,255,.20)", glow2="rgba(76,111,255,.08)", card="rgba(255,255,255,.045)", bd="rgba(255,255,255,.09)", ink="#F2F3F5", mute="#8C9099", acc="#5B7CFF", accInk="#FFFFFF", r="22px"),
 'midnight': dict(font="Geist:wght@400;500;700;800&family=Geist+Mono", hf="Geist", bf="Geist", mf="'Geist Mono'", bg="#0A1020", glow="rgba(198,244,50,.10)", glow2="rgba(80,120,255,.14)", card="rgba(148,163,184,.075)", bd="rgba(148,163,184,.16)", ink="#EEF2F8", mute="#8A97AD", acc="#C6F432", accInk="#0A1020", r="26px"),
 'smoke': dict(font="Manrope:wght@400;500;700;800&family=IBM+Plex+Mono", hf="Manrope", bf="Manrope", mf="'IBM Plex Mono'", bg="#141414", glow="rgba(125,211,252,.10)", glow2="rgba(255,255,255,.05)", card="rgba(255,255,255,.055)", bd="rgba(255,255,255,.10)", ink="#F4F4F2", mute="#9A9A95", acc="#7DD3FC", accInk="#0E0E0E", r="30px"),
}
class K:
    def __init__(s, v):
        s.v=v
        s.card=f"background: {v['card']}; border: 1px solid {v['bd']}; border-radius: {v['r']}; backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: inset 0 1px 0 rgba(255,255,255,.07), 0 20px 40px rgba(0,0,0,.25)"
        s.mono=f"font-family: {v['mf']}, monospace; font-size: 12px; color: {v['mute']}"
        s.h=f"font-family: {v['hf']}, sans-serif; font-weight: 700; letter-spacing: -0.02em; margin: 0"
        s.pill=f"display: inline-flex; align-items: center; gap: 6px; border: 1px solid {v['bd']}; border-radius: 999px; padding: 5px 11px; font-size: 12px; color: {v['ink']}; background: rgba(255,255,255,.04)"
        s.pillOn=f"display: inline-flex; align-items: center; gap: 6px; border: 1px solid {v['acc']}; border-radius: 999px; padding: 5px 11px; font-size: 12px; color: {v['accInk']}; background: {v['acc']}; font-weight: 600"
        s.btn=f"background: {v['acc']}; color: {v['accInk']}; padding: 12px 20px; border-radius: 999px; font-weight: 600; font-size: 14px"
    def tools(s, ts, size=14): return "".join(f'<span style="{s.pill}">{logo(t,size)}{t}</span>' for t in ts)
    def panel(s, label, val, note=''):
        v=s.v; n=f'<div style="font-size: 11px; color: {v["mute"]}; margin-top: 2px">{note}</div>' if note else ''
        return f'<div style="flex: 1 1 100px; background: rgba(0,0,0,.25); border: 1px solid {v["bd"]}; border-radius: 14px; padding: 10px 12px"><div style="{s.mono}">{label}</div><div style="font-weight: 700; font-size: 20px; margin-top: 2px">{val}</div>{n}</div>'
    def ph(s, label, h=160, extra=''):
        v=s.v
        return f'<div style="height: {h}px; border: 1.5px dashed {v["bd"]}; border-radius: 16px; background: repeating-linear-gradient(135deg, rgba(255,255,255,.025) 0 10px, transparent 10px 20px); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center; padding: 10px; {extra}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="{v["mute"]}" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/></svg><span style="{s.mono}">{label}</span></div>'
    def step(s, t, l, on=False):
        v=s.v; b = v['acc'] if on else v['bd']; bg = 'rgba(91,124,255,.12)' if on else 'rgba(255,255,255,.03)'
        return f'<div style="flex: 1 1 110px; border: 1px solid {b}; border-radius: 14px; padding: 10px 12px; background: {bg}"><div style="{s.mono}">{t}</div><div style="font-size: 14px; font-weight: 500; margin-top: 2px">{l}</div></div>'
    def arrow(s): return f'<span aria-hidden="true" style="color: {s.v["mute"]}; align-self: center">→</span>'
    def nav(s, active='Systems'):
        v=s.v; items="".join(f'<a href="#" style="color: {v["ink"] if i==active else v["mute"]}">{i}</a>' for i in ['Problems','Systems','Toolkit','About','CV'])
        return f'<nav style="{s.card}; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding: 10px 12px 10px 20px; border-radius: 999px"><span style="display: flex; align-items: center; gap: 10px">{s.avatar(30)}<span style="font-family: {v["hf"]}, sans-serif; font-weight: 800; font-size: 17px">Giorgi M<span style="color: {v["mute"]}">elikishvili</span></span></span><div style="display: flex; gap: 22px; align-items: center; flex-wrap: wrap; font-size: 14px">{items}<a href="#" style="{s.btn}; padding: 9px 16px">Book a call</a></div></nav>'
    def avatar(s, n):
        v=s.v; return f'<span title="Your photo" style="width: {n}px; height: {n}px; border-radius: 999px; border: 1.5px dashed {v["mute"]}; display: inline-flex; align-items: center; justify-content: center; font-size: {max(9,n//3)}px; color: {v["mute"]}; font-family: {v["mf"]}, monospace; flex: none">GM</span>'

def page(title, v, w, h, body):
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
<link href="https://fonts.googleapis.com/css2?family={v['font'].replace('&','&amp;')}&amp;display=swap" rel="stylesheet">
<style>
body{{margin:0;background:{v['bg']}}}
a{{color:{v['ink']};text-decoration:none}}
</style>
</helmet>
<div style="min-height: {h}px; background: radial-gradient(900px 500px at 85% -10%, {v['glow']}, transparent 60%), radial-gradient(700px 500px at 0% 60%, {v['glow2']}, transparent 60%), {v['bg']}; color: {v['ink']}; font-family: {v['bf']}, sans-serif">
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
boards = {}
exec(open('/home/user/gen/boards.py').read()); exec(open('/home/user/gen/boards2.py').read())
out = '/mnt/user-data/outputs/artifacts/abf65f55/project'
for name,(title,w,h,html) in boards.items():
    open(f"{out}/{name}.dc.html","w").write(html); print(name, len(html))
