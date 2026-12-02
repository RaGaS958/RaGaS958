import type { MarginNote } from './types';

/**
 * The theoretical lines. One per section, 11px mono in the gutter.
 * A definition, a bound, a caveat, or a joke that only holds if you know
 * the field. The one beside the skills panel does real work.
 */
export const notes: MarginNote[] = [
  { at: 'hero', text: 'quantisation: a map from ℝ³ onto 70 glyphs. lossy by construction.' },
  { at: 'figures', text: 'n = 4. a count, not a distribution.' },
  { at: 'work', text: '41 repositories. 11 worth your afternoon.' },
  { at: 'heimdall', text: 'the arbiter reads attacker text, so the arbiter is untrusted too.' },
  { at: 'roles', text: 'four hats. one head.' },
  {
    at: 'instruments',
    text: 'every bar lands between 83 and 95, which is what a self-reported percentage is worth.',
  },
  { at: 'window', text: 'a palette is a claim about what matters. a ramp is the same claim, cheaper.' },
  { at: 'trace', text: 'seven internships is a sample, not a career.' },
  { at: 'marginalia', text: 'every attribution here was checked against a primary source.' },
  { at: 'signal', text: 'p50 reply latency: under 24h.' },
];

export const noteAt = (at: string) => notes.find((n) => n.at === at)?.text;
