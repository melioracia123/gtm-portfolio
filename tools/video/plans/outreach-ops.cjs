// Outreach operations walkthrough (case 02). Voice: 133 s, Melioracia clone, eleven_v4.
// Cues are spoken phrases, matched in order against the Scribe word timings.
// Each phrase is used once and written without apostrophes; the transcript splits "here's" into two words.
const next = (say, shift = 0) => [
  { do: 'move', to: '.fc-modal .wf-go[data-d="1"]', wait: 0.8 },
  { at: { say, shift }, do: 'click' },
];

module.exports = {
  name: 'outreach-ops-walkthrough',
  url: 'http://localhost:4329/systems/outreach-ops-ai-oversight/?video',
  length: 136,
  voice: '../assets/outreach-ops-voice.mp3',
  transcript: '../assets/outreach-ops-words.json',
  music: '../assets/lofi.mp3',
  musicVolume: 0.11,
  poster: 87,
  cursor: [1320, 312],
  steps: [
    // Intro: KPI tiles and the stat strip
    { at: 'eight managers', do: 'scroll', to: '.kt-strip', offset: 220, dur: 1.8 },
    { at: 'two hundred', do: 'move', to: '.kt', i: 1 },
    { at: 'eight percent', do: 'move', to: '.kt', i: 0 },
    { at: 'the sites we contact', do: 'move', to: '.st-strip li', i: 1 },
    // Before and after
    { at: 'when i started', do: 'scroll', to: '.ba', offset: 90 },
    { at: 'searched for sites', do: 'move', to: '.ba-b', i: 0 },
    { at: 'logged in', do: 'move', to: '.ba-b', i: 2 },
    { at: 'copied into', do: 'move', to: '.ba-b', i: 3 },
    { at: 'now each manager', do: 'move', to: '.ba-a', i: 2 },
    { at: 'the crm syncs', do: 'move', to: '.ba-a', i: 3 },
    // The system: each step opens on its words
    { at: { say: 'how it works', shift: -0.7 }, do: 'scroll', to: '.fc-wrap', offset: 110 },
    { do: 'move', to: '.fc-node .fc-card', wait: 0.3 },
    { at: 'and semrush', do: 'click' },
    ...next('then every domain'),
    ...next('next a tool'),
    ...next('every new mailbox'),
    ...next('every night'),
    ...next('so volume never'),
    ...next('when replies come'),
    // The owner's panel
    { at: { say: 'the owner sees', shift: -0.3 }, do: 'key', key: 'Escape' },
    { do: 'scroll', to: '.cp', offset: 110, wait: 0.2 },
    { at: 'every manager', do: 'move', to: '.cp .shot img' },
    // What broke
    { at: { say: 'things still break', shift: -0.2 }, do: 'scroll', to: 'h2', text: 'What broke', offset: 60 },
    { at: 'one evening', do: 'move', to: '.broke-list li', i: 0 },
    // Decisions and next
    { at: { say: 'switching to cheaper', shift: -0.3 }, do: 'scroll', to: 'h2', text: 'Decisions', offset: 60 },
    { at: 'cut the cost', do: 'move', to: '.card h3', text: 'Cheaper senders' },
    { at: { say: 'building a way', shift: -1 }, do: 'scroll', to: '.next', offset: 200 },
    { at: 'move a conversation', do: 'move', to: '.next' },
    // Close: back to the top, the call button
    { at: 'if your outreach', do: 'scroll', to: 'top', dur: 2.2 },
    { at: 'book a call', do: 'move', to: 'a', text: 'Book a call', dur: 0.7 },
  ],
};
