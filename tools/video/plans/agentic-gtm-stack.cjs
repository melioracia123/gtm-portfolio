// Multi-client outbound run by AI agents (case 04). Voice: Melioracia clone, eleven_v4.
// Cues are spoken phrases, matched in order against the Scribe word timings. Each is used once, without apostrophes.
const next = (say, shift = 0) => [
  { do: 'move', to: '.fc-modal .wf-go[data-d="1"]', wait: 0.8 },
  { at: { say, shift }, do: 'click' },
];

module.exports = {
  name: 'agentic-gtm-stack-walkthrough',
  url: 'http://localhost:4329/systems/agentic-gtm-stack/?video',
  length: 115,
  voice: '../assets/agentic-gtm-stack-voice.mp3',
  transcript: '../assets/agentic-gtm-stack-words.json',
  music: '../assets/lofi.mp3',
  musicVolume: 0.11,
  poster: 69,
  cursor: [1320, 312],
  steps: [
    // Intro: the campaign numbers
    { at: 'one campaign for', do: 'scroll', to: '.kt-strip', offset: 220, dur: 1.8 },
    { at: 'eight meetings', do: 'move', to: '.kt', i: 2 },
    { at: 'founders', do: 'move', to: '.st-strip li', i: 0 },
    // The problem
    { at: 'most of these', do: 'scroll', to: 'h2', text: 'The problem', offset: 90 },
    { at: 'by hand', do: 'move', to: '.block .lead', i: 0 },
    { at: 'deliverability and trust', do: 'move', to: '.agentic' },
    // The system
    { at: { say: 'how it works', shift: -0.7 }, do: 'scroll', to: '.fc-wrap', offset: 110 },
    { do: 'move', to: '.fc-node .fc-card', wait: 0.3 },
    { at: 'a written', do: 'click' },
    ...next('the agents research'),
    ...next('the right contact'),
    ...next('and then i step'),
    ...next('the agents write'),
    // The copy card: switch variant, show the variables, approve for a placement test
    { at: 'versions of the copy', do: 'key', key: 'Escape' },
    { do: 'scroll', to: '.ui-ed', offset: 140, dur: 1.0 },
    { do: 'move', to: '.ui-ed__tones button', i: 1, wait: 0.1 },
    { at: { say: 'every variable', shift: -0.4 }, do: 'click' },
    { do: 'move', to: '.ui-ed__view button', i: 1, wait: 0.3 },
    { at: 'in the system', do: 'click' },
    { at: 'the name from', do: 'move', to: '.ui-ed__var', i: 1 },
    { at: 'the company from', do: 'move', to: '.ui-ed__var', i: 3 },
    { at: 'the sector from', do: 'move', to: '.ui-ed__var', i: 0 },
    { at: 'inbox placement', do: 'move', to: '.ui-ed__primary' },
    { at: 'before anything scales', do: 'click' },
    // Back to the diagram for volume and replies
    { at: { say: 'when a campaign', shift: -0.3 }, do: 'scroll', to: '.fc-node .fc-card', i: 5, offset: 320, dur: 1.1 },
    { do: 'move', to: '.fc-node .fc-card', i: 5, wait: 0.1 },
    { at: 'starts before', do: 'click' },
    ...next('replies are labelled'),
    // What broke
    { at: { say: 'things still broke', shift: -0.2 }, do: 'key', key: 'Escape' },
    { do: 'scroll', to: 'h2', text: 'What broke', offset: 60, wait: 0.1 },
    { at: 'right people', do: 'move', to: '.broke-list li', i: 0 },
    // Decisions
    { at: 'agents do the work', do: 'scroll', to: 'h2', text: 'Decisions', offset: 60 },
    { at: 'i own the judgment', do: 'move', to: '.card h3', text: 'A person approves' },
    // Close
    { at: 'if you want', do: 'scroll', to: 'top', dur: 2.2 },
    { at: 'book a call', do: 'move', to: 'a', text: 'Book a call', dur: 0.7 },
  ],
};
