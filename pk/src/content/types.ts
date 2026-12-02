/** Every fact on this site is typed, sourced, and lives in exactly one file. */

/**
 * A number shown on the page. `source` is the repo, certificate or paper it
 * can be checked against — the type requires it, so an unsourced figure
 * cannot be rendered. A figure still being confirmed carries status
 * 'pending' and is filtered out of the page until it is settled.
 */
export type Figure = {
  id: string;
  value: string;
  label: string;
  /** Printed beneath as a `#` comment, the way a tool prints its output. */
  note: string;
  source?: string;
  status: 'verified' | 'pending';
};

export type Quote = {
  id: string;
  text: string;
  author: string;
  work?: string;
  year?: number;
  register: 'representation' | 'attention' | 'making';
  /** Flipped to true only once the attribution is checked against a primary source. */
  verified: boolean;
};

export type Category =
  | 'security'
  | 'agents'
  | 'deep-learning'
  | 'machine-learning'
  | 'full-stack'
  | 'automation'
  | 'tools';

export type Project = {
  slug: string;
  name: string;
  year: number;
  category: Category;
  /** One line. The index shows this and nothing more. */
  summary: string;
  stack: string[];
  repo?: string;
  live?: string;
  /** Only projects with a case study get a /work/<slug> route. */
  caseStudy: boolean;
  /** Numbers that belong to this project, each sourced by the repo above. */
  figures?: Figure[];
};

export type Role = {
  id: string;
  title: string;
  org: string;
  note: string;
  url?: string;
};

export type TimelineEntry = {
  id: string;
  kind: 'internship' | 'role';
  title: string;
  org: string;
  start: string;
  end: string | 'present';
  place: string;
  lines: string[];
  stack: string[];
};

export type MarginNote = {
  /** The section it sits beside. */
  at: string;
  text: string;
};
