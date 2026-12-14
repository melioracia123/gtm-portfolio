// HubSpot revenue engine walkthrough (case 03). Voice: Melioracia clone, eleven_v4.
// Cues are spoken phrases, matched in order against the Scribe word timings.
// Each phrase is used once, without apostrophes, and avoids words Scribe may split (SDRs, do-not-call).
const next = (say, shift = 0) => [
  { do: 'move', to: '.fc-modal .wf-go[data-d="1"]', wait: 0.8 },
  { at: { say, shift }, do: 'click' },
];

module.exports = {
  name: 'hubspot-revenue-engine-walkthrough',
  url: 'http://localhost:4329/systems/hubspot-revenue-engine/?video',
  length: 120,
  voice: '../assets/hubspot-revenue-engine-voice.mp3',
  transcript: '../assets/hubspot-revenue-engine-words.json',
  music: '../assets/lofi.mp3',
  musicVolume: 0.11,
  poster: 64,
  cursor: [1320, 312],
  steps: [
    // Intro: KPI tiles
    { at: 'and email now', do: 'scroll', to: '.kt-strip', offset: 220, dur: 1.8 },
    { at: 'one record', do: 'move', to: '.kt', i: 0 },
    { at: 'becomes a deal', do: 'move', to: '.st-strip li', i: 1 },
    // Before and after
    { at: 'when i started', do: 'scroll', to: '.ba', offset: 90 },
    { at: 'only the calls', do: 'move', to: '.ba-b', i: 0 },
    { at: 'failed to sync', do: 'move', to: '.ba-b', i: 1 },
    { at: 'too few stages', do: 'move', to: '.ba-b', i: 2 },
    { at: 'as a customer', do: 'move', to: '.ba-a', i: 5 },
    // The system: each step opens on its words
    { at: { say: 'how it works now', shift: -0.7 }, do: 'scroll', to: '.fc-wrap', offset: 110 },
    { do: 'move', to: '.fc-node .fc-card', wait: 0.3 },
    { at: 'fresh leads', do: 'click' },
    ...next('email run at'),
    ...next('every call outcome'),
    ...next('every stage has'),
    ...next('when someone shows'),
    ...next('accepting an invite'),
    ...next('attending creates'),
    ...next('when a deal is won'),
    // Dashboards strip
    { at: { say: 'five dashboards', shift: -0.3 }, do: 'key', key: 'Escape' },
    { do: 'scroll', to: '.dstrip', offset: 200, wait: 0.2 },
    { at: 'for managers', do: 'move', to: '.dstrip li', i: 0 },
    // What broke
    { at: { say: 'the hardest part', shift: -0.2 }, do: 'scroll', to: 'h2', text: 'What broke', offset: 60 },
    { at: 'people answering', do: 'move', to: '.broke-list li', i: 3 },
    // Close
    { at: 'if your crm', do: 'scroll', to: 'top', dur: 2.2 },
    { at: 'book a call', do: 'move', to: 'a', text: 'Book a call', dur: 0.7 },
  ],
};
