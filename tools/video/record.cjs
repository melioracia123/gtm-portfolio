#!/usr/bin/env node
// Renders a narrated page walkthrough frame by frame, then adds voice and music.
//   node tools/video/record.cjs tools/video/plans/<name>.cjs [--workers 4] [--from 30 --to 45]
// See tools/video/README.md for the plan format.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

if (require.main !== module) { module.exports = { norm, resolveCues }; return; }
const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const planFile = path.resolve(args[0] || '');
if (!args[0] || !fs.existsSync(planFile)) { console.error('Usage: node tools/video/record.cjs <plan.cjs> [--workers 4] [--from s --to s]'); process.exit(1); }
const plan = require(planFile);
const here = path.dirname(planFile);
const rel = (p) => (p ? path.resolve(here, p) : p);
const FPS = plan.fps || 30, W = plan.width || 1920, H = plan.height || 1080, LEN = plan.length;
const OUT = rel(plan.out || '../out/' + plan.name);
fs.mkdirSync(OUT, { recursive: true });

// ── Word cues: `at: 'phrase'` or `at: { say: 'phrase', shift: -0.5 }` resolve to the second the voice says it.
function wordsOf(file) {
  if (!file) return null;
  const j = JSON.parse(fs.readFileSync(rel(file), 'utf8'));
  const list = Array.isArray(j) ? j : j.words || [];
  return list.filter((w) => w.type === undefined || w.type === 'word').map((w) => ({ t: norm(w.text), start: w.start }));
}
function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9%$]+/g, ' ').trim(); }
function resolveCues(steps, words) {
  let from = 0;
  return steps.map((s, n) => {
    let at = s.at;
    if (typeof at === 'string') at = { say: at };
    if (at && typeof at === 'object') {
      if (!words) throw new Error(`step ${n}: "${at.say}" needs plan.transcript`);
      const want = norm(at.say).split(' ');
      let hit = -1;
      for (let i = from; i <= words.length - want.length && hit < 0; i++) if (want.every((w, k) => words[i + k].t === w)) hit = i;
      if (hit < 0) throw new Error(`step ${n}: phrase "${at.say}" not found in the transcript after word ${from}`);
      from = hit + want.length;
      at = words[hit].start + (at.shift || 0);
    }
    return { ...s, at };
  });
}

// ── One worker: renders frames [START, STOP) of the timeline to a part file.
async function render(START, STOP, file) {
  const steps = resolveCues(plan.steps, wordsOf(plan.transcript));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.clock.install({ time: new Date('2026-01-01T10:00:00Z') });
  await p.addInitScript(() => {
    // Same "random" numbers in every worker, so parts join without a seam.
    let sd = 12345; Math.random = () => ((sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648);
    // CSS transitions and animations follow the recording clock, so fades play at the right speed.
    const seen = new WeakMap();
    window.__tick = (t) => {
      for (const a of document.getAnimations()) {
        if (!seen.has(a)) { seen.set(a, t - (a.currentTime || 0)); a.pause(); }
        const ct = t - seen.get(a), end = a.effect?.getComputedTiming().endTime;
        if (Number.isFinite(end) && ct >= end) a.finish(); else a.currentTime = ct;
      }
    };
    addEventListener('DOMContentLoaded', () => {
      const c = document.createElement('div');
      c.style.cssText = 'position:fixed;left:0;top:0;width:26px;height:26px;z-index:2147483647;pointer-events:none;';
      c.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/></svg>';
      document.body.append(c);
      addEventListener('mousemove', (e) => (c.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 2}px)`), true);
      document.documentElement.style.scrollBehavior = 'auto';
      document.querySelectorAll('video').forEach((v) => v.removeAttribute('controls'));
    });
  });
  // Freeze the browser's own animation clock; __tick advances every animation by exactly one frame instead.
  const cdp = await p.context().newCDPSession(p);
  const freeze = async () => { await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: 0 }); };
  await freeze();
  await p.goto(plan.url, { waitUntil: 'load' });
  await freeze();
  await p.clock.runFor(1500);
  await p.evaluate(() => document.fonts.ready);

  const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', file], { stdio: ['pipe', 'inherit', 'inherit'] });

  let F = 0; const now = () => F / FPS;
  const ease = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  let scrollTw = null, mouseTw = null, [mx, my] = plan.cursor || [W * 0.69, H * 0.29];
  const frame = async () => {
    const t = now();
    if (scrollTw) {
      const k = Math.min((t - scrollTw.t0) / scrollTw.d, 1);
      await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrollTw.y0 + (scrollTw.y1 - scrollTw.y0) * ease(k));
      if (k >= 1) scrollTw = null;
    }
    if (mouseTw) {
      const k = Math.min((t - mouseTw.t0) / mouseTw.d, 1), e = ease(k);
      mx = mouseTw.x0 + (mouseTw.x1 - mouseTw.x0) * e; my = mouseTw.y0 + (mouseTw.y1 - mouseTw.y0) * e;
      await p.mouse.move(mx, my);
      if (k >= 1) mouseTw = null;
    }
    await p.clock.runFor(1000 / FPS);
    await p.evaluate((ms) => window.__tick(ms), 1500 + (F + 1) * 1000 / FPS);
    if (t >= START) {
      const img = await p.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(img)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    F++;
    if (F % (FPS * 5) === 0) console.log(`  [${START}s–${STOP}s] at ${now().toFixed(0)}s`);
  };
  const until = async (sec) => { while (now() < sec && now() < STOP) await frame(); };
  const target = (s) => p.evaluate(([sel, i, text]) => {
    let els = [...document.querySelectorAll(sel)].filter((e) => e.getClientRects().length);
    if (text) els = els.filter((e) => e.textContent.includes(text));
    const el = els[i || 0]; if (!el) return null;
    const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top + scrollY };
  }, [s.to, s.i, s.text]);

  let prevEnd = 0;
  for (const [n, s] of steps.entries()) {
    const t = s.at ?? prevEnd + (s.wait || 0);
    await until(t);
    if (now() >= STOP) break;
    const d = s.dur ?? (s.do === 'scroll' ? 1.6 : s.do === 'move' ? 0.5 : 0);
    if (s.do === 'scroll') {
      const y1 = s.to === 'top' ? 0 : (await target(s))?.top - (s.offset ?? 120);
      if (!Number.isFinite(y1)) throw new Error(`step ${n}: nothing matches ${s.to}`);
      scrollTw = { t0: now(), d, y0: await p.evaluate(() => scrollY), y1 };
    } else if (s.do === 'move') {
      const c = await target(s);
      if (!c) throw new Error(`step ${n}: nothing matches ${s.to}${s.text ? ` with "${s.text}"` : ''}`);
      mouseTw = { t0: now(), d, x0: mx, y0: my, x1: c.x, y1: c.y };
    } else if (s.do === 'click') { await p.mouse.down(); await p.mouse.up(); }
    else if (s.do === 'key') await p.keyboard.press(s.key);
    else if (s.do === 'goto') {
      // Cut to another page. The page clock carries on, so later cues keep their timing.
      scrollTw = null; mouseTw = null;
      await p.goto(new URL(s.url, plan.url).href, { waitUntil: 'load' });
      await freeze();
      await p.evaluate(() => document.fonts.ready);
      await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), s.y || 0);
      await p.mouse.move(mx, my);
    }
    else if (s.do !== 'wait') throw new Error(`step ${n}: unknown action ${s.do}`);
    prevEnd = t + d;
  }
  await until(STOP);
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  await b.close();
}

// ── Main: split the timeline across workers, join, add voice and music, make the web copy and poster.
(async () => {
  const part = flag('part');
  if (part) { const [a, z] = part.split(',').map(Number); await render(a, z, path.join(OUT, `part_${String(Math.round(a * FPS)).padStart(6, '0')}.mp4`)); return; }

  const from = Number(flag('from', 0)), to = Number(flag('to', LEN)), workers = Number(flag('workers', 4));
  const t0 = Date.now();
  fs.readdirSync(OUT).filter((f) => f.startsWith('part_')).forEach((f) => fs.unlinkSync(path.join(OUT, f)));
  const cuts = Array.from({ length: workers + 1 }, (_, k) => Math.round((from + (to - from) * k / workers) * FPS) / FPS);
  console.log(`Rendering ${from}s–${to}s with ${workers} workers…`);
  await Promise.all(cuts.slice(0, -1).map((a, k) => new Promise((res, rej) => {
    const c = spawn(process.execPath, [__filename, planFile, '--part', `${a},${cuts[k + 1]}`], { stdio: 'inherit' });
    c.on('close', (code) => (code ? rej(new Error(`worker ${k} failed`)) : res()));
  })));
  const parts = fs.readdirSync(OUT).filter((f) => f.startsWith('part_')).sort();
  fs.writeFileSync(path.join(OUT, 'parts.txt'), parts.map((f) => `file '${f}'`).join('\n'));
  const full = path.join(OUT, `${plan.name}-full.mp4`), web = path.join(OUT, `${plan.name}.mp4`);
  const mv = plan.musicVolume ?? 0.11, len = to - from;
  const audio = plan.voice
    ? ['-ss', String(from), '-i', rel(plan.voice), ...(plan.music ? ['-ss', String(from), '-i', rel(plan.music)] : [])]
    : [];
  const filter = plan.voice && plan.music
    ? `[2:a]atrim=0:${len},volume=${mv},afade=t=in:st=0:d=2,afade=t=out:st=${Math.max(0, len - 5)}:d=5[m];[1:a]apad=pad_dur=4[vo];[vo][m]amix=inputs=2:duration=longest:normalize=0,atrim=0:${len}[a]`
    : plan.voice ? `[1:a]apad=pad_dur=4,atrim=0:${len}[a]` : null;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'parts.txt'), ...audio,
    ...(filter ? ['-filter_complex', filter, '-map', '0:v', '-map', '[a]', '-c:a', 'aac', '-b:a', '160k'] : []),
    '-t', String(len), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', full]);
  // Web copy: small enough for Cloudflare Pages (25 MB per file).
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', full, '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-maxrate', '700k', '-bufsize', '1400k',
    '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', web]);
  if (plan.poster != null && plan.poster >= from && plan.poster < to)
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(plan.poster - from), '-i', full, '-frames:v', '1', '-vf', 'scale=1280:-1', '-q:v', '80', path.join(OUT, `${plan.name}.webp`)]);
  parts.forEach((f) => fs.unlinkSync(path.join(OUT, f))); fs.unlinkSync(path.join(OUT, 'parts.txt'));
  const mb = (f) => (fs.statSync(f).size / 1e6).toFixed(1) + ' MB';
  console.log(`Done in ${((Date.now() - t0) / 60000).toFixed(1)} min\n  ${full} (${mb(full)})\n  ${web} (${mb(web)}, for the site)`);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
