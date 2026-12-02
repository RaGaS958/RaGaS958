export const site = {
  name: 'Pushkar Khattri',
  role: 'AI engineer',
  /** His own line, from LinkedIn. The whole site should sound like this. */
  sentence: 'i build intelligent systems that think, plan and act.',
  headline: 'every model is a smaller world',
  place: 'Lucknow, India',
  email: 'pushkarkhattri111@gmail.com',
  links: {
    github: 'https://github.com/RaGaS958',
    linkedin: 'https://linkedin.com/in/pushkar-khattri',
  },
  publication: {
    title: 'Artificial Neural Network Approach for Intelligent Network Intrusion Detection',
    url: 'https://www.researchgate.net/publication/401541832_Artificial_Neural_Network_Approach_for_Intelligent_Network_Intrusion_Detection',
  },
  /**
   * The one line on the site with a shelf life. It says only what the roles
   * file already establishes, because a "now" line is worthless the moment
   * it says something nobody checked. Edit `text` and `since` when it stops
   * being true; nothing else reads them.
   */
  now: {
    text: 'building agentic systems at Quantaliez, and open to AI engineering roles',
    since: 'December 2026',
  },
} as const;

/** The eight plates. The shell is reachable from any page by typing a tilde. */
export const plates = [
  { number: '00', path: '/', title: 'the likeness', field: null },
  { number: '01', path: '/work', title: 'the index', field: 'ascii-rain' },
  { number: '03', path: '/trace', title: 'the trace', field: 'character-waves' },
  { number: '04', path: '/instruments', title: 'the instruments', field: 'ascii-wave' },
  { number: '05', path: '/marginalia', title: 'marginalia', field: null },
  { number: '06', path: '/window', title: 'the window', field: null },
  { number: '07', path: '/signal', title: 'signal', field: 'ascii-radar' },
] as const;
