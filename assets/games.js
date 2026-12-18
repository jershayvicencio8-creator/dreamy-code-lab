// The order here determines the collection and the opening feature.
const games = [
  {
    id: 'sandstorm', title: 'Sandstorm', test: '03', genre: 'Destruction sandbox',
    description: 'Tear through the towers of Dust Basin with a power gauntlet and bring entire city blocks crashing down.',
    alt: 'An amber gauntlet aimed at a high-rise on a dusty city street.'
  },
  {
    id: 'lunar-collapse', title: 'Lunar Collapse', test: '02', genre: 'Sci-fi sandbox',
    description: 'Fly above a lunar colony and cut through its blue towers to trigger a chain of collapses.',
    alt: 'A blue energy glove faces a colony skyline beneath a giant planet.'
  },
  {
    id: 'fractura', title: 'Fractura', test: '01', genre: 'Action sandbox',
    description: 'Take apart a neon skyline at sunset. Explore freely or chain hits for a high score in 60 seconds.',
    alt: 'A glowing glove over a neon street lined with glass towers at sunset.'
  }
];

// iPadOS can identify as a Mac. Window width alone also matches narrow desktops.
const directPlay = navigator.userAgentData?.mobile === true
  || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  || matchMedia('(pointer: coarse) and (hover: none)').matches;

const gamePath = game => `games/${game.id}/index.html`;
