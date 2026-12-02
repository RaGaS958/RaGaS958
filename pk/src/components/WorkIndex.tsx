import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../content/types';

/**
 * Screen 4: the pointer is the lens. Every name brightens by how close the
 * cursor sits to it, so the light falls off smoothly down the list rather
 * than snapping on one row. Brightness is written as a CSS custom property
 * on each row, so the paint is the browser's and no row re-renders.
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<string | null>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = list.current;
    if (!el) return;
    const rows = el.querySelectorAll<HTMLElement>('[data-row]');
    rows.forEach((row) => {
      const r = row.getBoundingClientRect();
      const centre = r.top + r.height / 2;
      const d = Math.abs(e.clientY - centre) / (r.height * 2.6);
      row.style.setProperty('--lit', String(Math.max(0, 1 - d)));
    });
  };

  const onLeave = () => {
    list.current?.querySelectorAll<HTMLElement>('[data-row]').forEach((row) => {
      row.style.setProperty('--lit', '0');
    });
    setActive(null);
  };

  return (
    <ul ref={list} className="windex" onPointerMove={onMove} onPointerLeave={onLeave}>
      {projects.map((p, i) => (
        <li
          key={p.slug}
          data-row
          className="windex__row"
          data-reveal="left"
          data-reveal-group=""
          data-reveal-index={String(i)}
          onPointerEnter={() => setActive(p.slug)}
        >
          {p.caseStudy ? (
            <Link to={`/work/${p.slug}`} className="windex__link">
              <span className="windex__name">{p.name}</span>
              <span className="mono windex__year">{p.year} · case</span>
              <span className="mono windex__summary">{p.summary}</span>
            </Link>
          ) : (
            // No case study written, so the row goes where the work actually
            // is rather than to a page that would only repeat this line.
            <a href={p.repo ?? p.live ?? '#'} className="windex__link">
              <span className="windex__name">{p.name}</span>
              <span className="mono windex__year">{p.year}</span>
              <span className="mono windex__summary">{p.summary}</span>
            </a>
          )}
        </li>
      ))}
      <li className="windex__preview mono" aria-hidden="true">
        {active ? projects.find((p) => p.slug === active)?.stack.join('\n') : ''}
      </li>
    </ul>
  );
}
