import { Link } from 'react-router-dom';
import { caseStudies } from '../content/projects';

/**
 * Prev and next across the case studies, in the order the index lists them.
 * Eleven studies and the only way out of one used to be the back button.
 *
 * The list wraps, so neither end is a dead stop: from the last study, next is
 * the first. A reader who keeps clicking gets a loop rather than a wall.
 */
export function CasePager({ slug }: { slug: string }) {
  const i = caseStudies.findIndex((p) => p.slug === slug);
  if (i < 0 || caseStudies.length < 2) return null;

  const n = caseStudies.length;
  const prev = caseStudies[(i - 1 + n) % n];
  const next = caseStudies[(i + 1) % n];

  return (
    <nav className="pager" aria-label="Other case studies">
      <Link to={`/work/${prev.slug}`} className="pager__side">
        <span className="mono pager__dir">&larr; previous</span>
        <span className="pager__name">{prev.name.toLowerCase()}</span>
        <span className="mono pager__sum">{prev.summary}</span>
      </Link>
      <Link to={`/work/${next.slug}`} className="pager__side pager__side--next">
        <span className="mono pager__dir">next &rarr;</span>
        <span className="pager__name">{next.name.toLowerCase()}</span>
        <span className="mono pager__sum">{next.summary}</span>
      </Link>
    </nav>
  );
}
