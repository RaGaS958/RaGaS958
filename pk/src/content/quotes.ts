import type { Quote } from './types';

/**
 * Three registers, one per kind of page.
 *
 * `verified` means the attribution was checked against a primary source or a
 * reliable scholarly one, not that it sounded right. Two of these six were
 * wrong when first written down:
 *
 *  - Box's full aphorism is Box and Draper 1987. The 1976 paper has only
 *    "all models are wrong"; the "but some are useful" form came later.
 *  - Dijkstra wrote "Simplicity is prerequisite for reliability" — no
 *    article. EWD498, 18 June 1975.
 *
 * Anything still unverified renders with a note saying so, rather than
 * quietly passing as checked.
 */
export const quotes: Quote[] = [
  {
    id: 'korzybski-map',
    text: 'A map is not the territory.',
    author: 'Alfred Korzybski',
    work: 'A Non-Aristotelian System and Its Necessity for Rigour in Mathematics and Physics',
    year: 1931,
    register: 'representation',
    verified: true,
  },
  {
    id: 'wittgenstein-limits',
    text: 'The limits of my language mean the limits of my world.',
    author: 'Ludwig Wittgenstein',
    work: 'Tractatus Logico-Philosophicus, 5.6',
    year: 1922,
    register: 'representation',
    verified: true,
  },
  {
    id: 'box-models',
    text: 'All models are wrong, but some are useful.',
    author: 'George Box and Norman Draper',
    work: 'Empirical Model-Building and Response Surfaces, p. 424',
    year: 1987,
    register: 'representation',
    verified: true,
  },
  {
    id: 'james-attention',
    text: 'My experience is what I agree to attend to.',
    author: 'William James',
    work: 'The Principles of Psychology, ch. XI',
    year: 1890,
    register: 'attention',
    verified: true,
  },
  {
    id: 'dijkstra-simplicity',
    text: 'Simplicity is prerequisite for reliability.',
    author: 'Edsger W. Dijkstra',
    work: 'EWD498',
    year: 1975,
    register: 'making',
    verified: true,
  },
  {
    id: 'kay-future',
    text: 'The best way to predict the future is to invent it.',
    author: 'Alan Kay',
    work: 'at Xerox PARC',
    year: 1971,
    register: 'making',
    verified: true,
  },
];

export const byRegister = (r: Quote['register']) => quotes.filter((q) => q.register === r);
export const quoteById = (id: string) => quotes.find((q) => q.id === id);

/** An epigraph, built from the one source so a plate cannot drift from it. */
export const epigraph = (id: string) => {
  const q = quoteById(id);
  if (!q) return undefined;
  return {
    text: q.text.toLowerCase(),
    source: [q.author, q.work, q.year].filter(Boolean).join(', '),
  };
};
