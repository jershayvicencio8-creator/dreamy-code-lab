// The order here determines the collection and the opening feature.
const games = [
  {
    id: 'dead-district', title: 'Dead District', category: '3D Survival Horror', genre: 'First-person survival',
    description: 'Search a fogbound district for three antenna parts. Send an SOS and survive the final 60 seconds until the helicopter arrives. Spanish UI.',
    alt: 'A zombie approaches between a corner pharmacy and a yellow school bus beneath a radio tower.'
  },
  {
    id: 'frostline', title: 'Frostline', category: '3D Snowboarding', genre: 'Sports / Arcade',
    description: 'Carve through alpine landscapes, launch off ramps and combine aerial tricks across three spectacular mountain courses.',
    alt: 'A snowboarder in a red jacket carving down a snowy mountain at sunrise.'
  },
  {
    id: 'sandstorm', title: 'Sandstorm', category: '3D Destruction', genre: 'Destruction sandbox',
    description: 'Tear through the towers of Dust Basin with a power gauntlet and bring entire city blocks crashing down.',
    alt: 'An amber gauntlet aimed at a high-rise on a dusty city street.'
  },
  {
    id: 'lunar-collapse', title: 'Lunar Collapse', category: '3D Sci-Fi', genre: 'Sci-fi sandbox',
    description: 'Fly above a lunar colony and cut through its blue towers to trigger a chain of collapses.',
    alt: 'A blue energy glove faces a colony skyline beneath a giant planet.'
  },
  {
    id: 'fractura', title: 'Fractura', category: '3D Action', genre: 'Action sandbox',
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

