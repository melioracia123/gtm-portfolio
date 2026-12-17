# Case walkthrough videos

A narrated, scripted walk through a case page: your cloned voice, a quiet lofi bed, and a cursor that scrolls and opens things on the right word.

## The recipe

| Step | What happens | Credits |
|---|---|---|
| 1. Script | Write it in plain words, about 2 minutes (about 1,700 characters). Get it approved before anything is generated. | 0 |
| 2. Price it | Ask ElevenLabs for an estimate first (`estimate_only`). | 0 |
| 3. Voice | One take, voice **Melioracia** (`nBsljPRDBOREubyWp6kv`). Never regenerate to "try again": each take costs the full price. | ~1,000 per 2 min on `eleven_v4` |
| 4. Word timings | Transcribe the voice with Scribe and save the words as `assets/<name>-words.json`. | 0 |
| 5. Music | Reuse `assets/lofi.mp3`. Don't generate a new track, and don't transcribe music. | 0 |
| 6. Plan | Copy a plan in `plans/` and list the actions: scroll, move, click, key, each on a phrase from the script. | 0 |
| 7. Render | `node tools/video/record.cjs tools/video/plans/<name>.cjs` | 0 |
| 8. Check | Look at a few frames against the script, then copy the web copy and poster into `public/video/`. | 0 |

To spend less: test a cheaper voice model (Flash/Turbo) on 2–3 sentences of the clone once. If it sounds right, use it for every video. A 90-second script costs about a quarter less than a 2-minute one.

## Before rendering

```bash
npx astro build
```

```bash
npx astro preview --port 4329
```

The plan's URL must end in `?video`. That turns on video mode: the background light holds still and ignores the cursor, so it doesn't pull attention, and rendering is many times faster.

## Plan format (`plans/<name>.cjs`)

```js
module.exports = {
  name: 'outreach-ops-walkthrough',              // output file name
  url: 'http://localhost:4329/systems/<slug>/?video',
  length: 120,                                     // seconds of video
  voice: '../assets/<name>-voice.mp3',
  music: '../assets/lofi.mp3', musicVolume: 0.11,
  transcript: '../assets/<name>-words.json',       // Scribe words, for phrase cues
  poster: 60,                                      // second used for the poster image
  cursor: [1320, 312],                             // where the cursor starts
  steps: [
    { at: 'eight managers', do: 'scroll', to: '.kt-strip', offset: 260 },
    { do: 'move', to: '.kt', i: 1, wait: 0.9 },     // no `at`: starts after the previous one ends, plus `wait`
    { at: { say: 'warms for about three weeks', shift: -0.5 }, do: 'move', to: '.fc-node .fc-card', i: 3 },
    { do: 'click', wait: 0.15 },
    { at: 73.4, do: 'key', key: 'Escape' },        // plain seconds work too
    { at: 'book a call', do: 'scroll', to: 'top', dur: 2.2 },
  ],
};
```

Actions:
- `scroll`: `to` is a CSS selector or `'top'`. `offset` is the gap above it in px (default 120). `dur` defaults to 1.6 s.
- `move`: moves the cursor to the centre of an element. `i` picks the nth match, and `text` keeps only elements containing that text. `dur` defaults to 0.5 s. Hover effects fire.
- `click`: clicks where the cursor is.
- `key`: presses a key, e.g. `Escape`.
- `goto`: cuts to another page (`url`, relative to the plan's URL; keep `?video`). `y` sets where it opens scrolled. Used by `plans/upwork-intro.cjs`.
- `wait`: does nothing (use it with `dur` to hold).

Timing: `at` is seconds, a phrase from the script (`'the first one'`), or `{ say, shift }` to land slightly before the word. Phrases are matched in order, so a repeated phrase matches its next appearance. Without `at`, a step starts when the previous one ends, plus `wait`.

## Render options

- `--workers 4` renders four parts at the same time (default 4, one per CPU core).
- `--from 30 --to 45` renders only that stretch, to check one part quickly.

Output goes to `tools/video/out/<name>/` (not committed): `<name>-full.mp4` (high quality), `<name>.mp4` (web copy, under Cloudflare's 25 MB limit) and `<name>.webp` (poster).

## How it works

The page's clock is frozen. For every frame (30 per second) the tool moves the scroll and cursor a little, advances the page clock, CSS animations and the background by exactly 1/30 s, and takes a screenshot. Nothing depends on how fast the machine is, so scrolling is smooth and every action lands on its word. Random numbers are seeded, so the four parts join without a seam.
