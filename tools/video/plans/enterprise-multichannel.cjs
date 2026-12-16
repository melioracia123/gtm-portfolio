// Enterprise multichannel walkthrough (case 05). Voice: Melioracia clone, eleven_v4.
// Cues are spoken phrases, matched in order against the Scribe word timings.
// The client is never named, on screen or in the voice.
const next = (say, shift = 0) => [
  { do: 'move', to: '.fc-modal .wf-go[data-d="1"]', wait: 0.8 },
  { at: { say, shift }, do: 'click' },
];

module.exports = {
  name: 'enterprise-multichannel-walkthrough',
  url: 'http://localhost:4329/systems/enterprise-multichannel/?video',
  length: 104,
  voice: '../assets/enterprise-multichannel-voice.mp3',
  transcript: '../assets/enterprise-multichannel-words.json',
  music: '../assets/lofi.mp3',
  musicVolume: 0.11,
  poster: 62,
  cursor: [1320, 312],
  steps: [
    // Intro: KPI tiles
    { at: { say: 'three separate tools', shift: -0.6 }, do: 'scroll', to: '.kt-strip', offset: 220, dur: 1.8 },
    { at: 'now run as one', do: 'move', to: '.kt', i: 0 },
    { at: 'exactly one channel', do: 'move', to: '.kt', i: 3 },
    // Before and after
    { at: { say: 'when i joined', shift: -0.3 }, do: 'scroll', to: '.ba', offset: 90 },
    { at: 'from referrals', do: 'move', to: '.ba-b', i: 0 },
    { at: 'they wanted linkedin', do: 'move', to: '.ba-b', i: 2 },
    { at: 'not switching', do: 'move', to: '.ba-a', i: 2 },
    // The system: each step opens on its words
    { at: { say: 'so i made', shift: -0.2 }, do: 'scroll', to: '.fc-wrap', offset: 110 },
    { do: 'move', to: '.fc-node .fc-card', wait: 0.3 },
    { at: 'starts in clay', do: 'click' },
    ...next('clay enriches'),
    ...next('make pushes'),
    ...next('linkedin runs first'),
    ...next('smartlead picks'),
    ...next('every open'),
    ...next('warmest leads'),
    ...next('then they land'),
    // What broke
    { at: { say: 'the hardest part', shift: -0.3 }, do: 'key', key: 'Escape' },
    { do: 'scroll', to: 'h2', text: 'What broke', offset: 60, wait: 0.2 },
    { at: 'sales and marketing', do: 'move', to: '.broke-list li', i: 1 },
    // Close
    { at: 'if your tools', do: 'scroll', to: 'top', dur: 2.2 },
    { at: 'book a call', do: 'move', to: 'a', text: 'Book a call', dur: 0.7 },
  ],
};
