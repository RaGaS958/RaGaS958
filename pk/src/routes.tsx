import type { RouteObject } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Work from './pages/Work';
import Case from './pages/Case';
import Trace from './pages/Trace';
import Instruments from './pages/Instruments';
import MarginaliaPage from './pages/MarginaliaPage';
import Signal from './pages/Signal';
import Terminal from './pages/Terminal';
import Window from './pages/Window';
import NotFound from './pages/NotFound';
import { caseStudies } from './content/projects';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'work', element: <Work /> },
      { path: 'work/:slug', element: <Case /> },
      { path: 'trace', element: <Trace /> },
      { path: 'instruments', element: <Instruments /> },
      { path: 'marginalia', element: <MarginaliaPage /> },
      { path: 'window', element: <Window /> },
      { path: 'signal', element: <Signal /> },
      { path: 'terminal', element: <Terminal /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

/**
 * Every address the build writes a real HTML file for, with the title and
 * description that file carries. One list, so a route cannot exist without
 * metadata or appear in the sitemap without existing.
 */
export const staticPages: { path: string; title: string; description: string }[] = [
  {
    path: '/',
    title: 'Pushkar Khattri, AI engineer',
    description:
      'AI engineer in Lucknow. Agentic systems, RAG pipelines and production machine learning. 41 projects, seven internships, one published paper.',
  },
  {
    path: '/work',
    title: 'The index. Pushkar Khattri',
    description: 'Forty-two projects: agents, deep learning, security, full stack and the tools in between.',
  },
  {
    path: '/trace',
    title: 'The trace. Pushkar Khattri',
    description: 'Seven internships and four roles on one scaled axis: IBM, Microsoft Azure, Vodafone, Shell and Mirai.',
  },
  {
    path: '/instruments',
    title: 'The instruments. Pushkar Khattri',
    description: 'What he reaches for first, by domain, and what a self-reported percentage is actually worth.',
  },
  {
    path: '/marginalia',
    title: 'Marginalia. Pushkar Khattri',
    description: 'Quotations on representation, attention and making, each attribution checked against a primary source.',
  },
  {
    path: '/window',
    title: 'The window, scenes in colour',
    description:
      'Animated ASCII scenes in full colour: a coral reef, the Andaman shallows, boats at Varanasi. Switch the alphabet or collapse the palette onto a grey ramp and watch what a reading costs.',
  },
  {
    path: '/signal',
    title: 'Signal. Pushkar Khattri',
    description: 'Open to AI and machine-learning engineering roles, full-stack positions and research collaborations.',
  },
  {
    path: '/terminal',
    title: 'The shell. Pushkar Khattri',
    description: 'A working shell over the same content the pages use. Press the tilde key on any plate.',
  },
  ...caseStudies.map((p) => ({
    path: `/work/${p.slug}`,
    title: `${p.name}. Pushkar Khattri`,
    description: p.summary,
  })),
];

export const staticPaths = staticPages.map((p) => p.path);
