import type { Figure } from './types';

/**
 * The home page's six figures. Source documents disagreed on several of
 * these; the values below are the reconciled ones, and anything still
 * unconfirmed stays 'pending' so it cannot reach the page by accident.
 */
export const figures: Figure[] = [
  {
    id: 'experience',
    value: '2+',
    label: 'years building',
    note: 'first shipped project, 2024',
    status: 'verified',
  },
  {
    id: 'projects',
    value: '41',
    label: 'projects',
    note: 'counted from the index, which holds 41 of them',
    source: 'https://github.com/RaGaS958',
    status: 'verified',
  },
  {
    id: 'internships',
    value: '7',
    label: 'internships',
    note: 'IBM, Microsoft Azure, Vodafone, Shell, Mirai',
    status: 'verified',
  },
  {
    id: 'finalist',
    value: '4',
    label: 'hackathon finals',
    note: 'Meta PyTorch OpenEnv, HackHazard, Viveka, GDG',
    status: 'verified',
  },
  {
    id: 'orchestrate',
    value: '28th',
    label: 'of 12,885',
    note: 'HackerRank Orchestrate, May 2026',
    source: 'https://github.com/RaGaS958/Triage_agent',
    status: 'verified',
  },
  {
    id: 'amazon-ml',
    value: 'top 500',
    label: 'Amazon ML Challenge 2026',
    note: 'the placement is the result; no rank is published',
    status: 'verified',
  },
];

export const shown = (list: Figure[]) => list.filter((f) => f.status === 'verified');
