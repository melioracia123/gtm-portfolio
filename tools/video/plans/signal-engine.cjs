// Signal engine walkthrough (case 01). Voice: 123 s, Melioracia clone, eleven_v4.
// Times here are seconds into the voice. New plans can use phrases instead: at: 'the first one' (needs `transcript`).
const steps = [36.6, 40.1, 45.3, 50.4, 55.3, 61.8, 67.9]; // the seven engine steps, as spoken
const merges = [79.3, 79.9, 82.0];
const hl = [88.5, 90.2, 90.8, 93.6, 95.4, 99.8];

module.exports = {
  name: 'signal-engine-walkthrough',
  url: 'http://localhost:4329/systems/signal-engine/?video',
  length: 126,
  voice: '../assets/signal-engine-voice.mp3',
  music: '../assets/lofi.mp3',
  musicVolume: 0.11,
  poster: 88,
  cursor: [1320, 312],
  steps: [
    // Intro: KPI tiles
    { at: 2.5, do: 'scroll', to: '.kt-strip', offset: 260, dur: 1.8 },
    ...[0, 1, 2, 3].map((i) => ({ do: 'move', to: '.kt', i, wait: i ? 0.9 : 0 })),
    // Signals
    { at: 15, do: 'scroll', to: '[data-sg]', offset: 260 },
    ...['Hiring', 'Funding', 'Leadership change', 'Hiring'].flatMap((text, k) => [
      { do: 'move', to: '.sg-chips .chip', text, wait: k ? 1.4 : 0 },
      { do: 'click', wait: 0.15 },
    ]),
    // Typical outbound column
    { at: 25, do: 'scroll', to: '[data-wf]', offset: 130 },
    ...[0, 3, 5].map((i, k) => ({ do: 'move', to: '.fc-base .fc-card', i, wait: k ? 1.0 : 0 })),
    // The engine: each step's pop-up opens on its word
    { at: 34.6, do: 'move', to: '.fc-node .fc-card' },
    ...steps.flatMap((t, i) => [
      { at: t - 0.6, do: 'move', to: i ? '.fc-modal .wf-go[data-d="1"]' : '.fc-node .fc-card' },
      { at: t, do: 'click' },
    ]),
    // The two emails
    { at: 73.4, do: 'key', key: 'Escape' },
    { do: 'scroll', to: '.fc-inbox', offset: 160, wait: 0.3 },
    { at: 77.3, do: 'move', to: '.fc-mail.is-base .fc-mail-h' },
    ...merges.map((t, i) => ({ at: t - 0.45, do: 'move', to: '.fc-mail.is-base .hl-merge', i, dur: 0.4 })),
    { at: 87.6, do: 'move', to: '.fc-mail.is-engine .fc-mail-h' },
    ...hl.map((t, i) => ({ at: t - 0.5, do: 'move', to: '.fc-mail.is-engine .hl[data-go]', i, dur: 0.45 })),
    { at: 106.4, do: 'move', to: '.fc-mail.is-base .fc-mail-note' },
    { do: 'move', to: '.fc-mail.is-engine .fc-mail-note', wait: 2.1 },
    // Close: back to the top, the call button
    { at: 116.4, do: 'scroll', to: 'top', dur: 2.2 },
    { do: 'move', to: 'a', text: 'Book a call', dur: 0.7 },
  ],
};
