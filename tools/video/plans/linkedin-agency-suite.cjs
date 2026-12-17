// LinkedIn agency walkthrough (case 06). Voice: Melioracia clone, eleven_v4.
// Cues are spoken phrases, matched in order against the Scribe word timings.
// The agency is never named, on screen or in the voice.
const next = (say, shift = 0) => [
  { do: 'move', to: '.fc-modal .wf-go[data-d="1"]', wait: 0.8 },
  { at: { say, shift }, do: 'click' },
];

module.exports = {
  name: 'linkedin-agency-suite-walkthrough',
  url: 'http://localhost:4329/systems/linkedin-agency-suite/?video',
  length: 100,
  voice: '../assets/linkedin-agency-suite-voice.mp3',
  transcript: '../assets/linkedin-agency-suite-words.json',
  music: '../assets/lofi.mp3',
  musicVolume: 0.11,
  poster: 60,
  cursor: [1320, 312],
  steps: [
    // Intro: KPI tiles
    { at: { say: 'its own brand', shift: -0.4 }, do: 'scroll', to: '.kt-strip', offset: 220, dur: 1.8 },
    { do: 'move', to: '.kt', i: 0, wait: 0.2 },
    { at: 'done by hand', do: 'move', to: '.kt', i: 1 },
    // The system: onboarding steps open on their words
    { at: { say: 'starts with onboarding', shift: -0.3 }, do: 'scroll', to: '.fc-wrap', offset: 110 },
    { do: 'move', to: '.fc-node .fc-card', wait: 0.3 },
    { at: 'a welcome email', do: 'click' },
    ...next('link', -0.3),
    ...next('a voucher code'),
    ...next('a disconnected'),
    // Replies: the mailbox
    { at: { say: 'then replies', shift: -0.3 }, do: 'key', key: 'Escape' },
    { do: 'scroll', to: '[data-mbx]', offset: 110, wait: 0.2 },
    { at: 'who replied', do: 'move', to: '.mb-quote' },
    { at: 'an answer written', do: 'move', to: '[data-mb-next]' },
    { at: 'edit and send', do: 'click' },
    { at: { say: 'every week', shift: -0.2 }, do: 'move', to: '.mb-row', i: 2 },
    { do: 'click', wait: 0.1 },
    { at: 'six numbers', do: 'move', to: '.mb-kpis' },
    // Sales: back to the last step of the diagram
    { at: { say: 'and sales', shift: -1.2 }, do: 'scroll', to: '.fc-node', i: 7, offset: 260 },
    { do: 'move', to: '.fc-node .fc-card', i: 7, wait: 0.2 },
    { at: 'records the call', do: 'click' },
    // Close
    { at: { say: 'if your agency', shift: -0.2 }, do: 'key', key: 'Escape' },
    { do: 'scroll', to: 'top', dur: 2.2, wait: 0.1 },
    { at: 'book a call', do: 'move', to: 'a', text: 'Book a call', dur: 0.7 },
  ],
};
