import { useMemo, useRef, useState } from 'react';
import { PlateHead } from '../components/PlateHead';
import { Marginalia } from '../components/Marginalia';
import { AsciiField } from '../components/AsciiField';
import { WorkIndex } from '../components/WorkIndex';
import { useReveal } from '../lib/useReveal';
import { epigraph } from '../content/quotes';
import { noteAt } from '../content/marginalia';
import { projects, categories, countIn } from '../content/projects';

export default function Work() {
  const [filter, setFilter] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const box = useRef<HTMLInputElement>(null);

  // The query reads the name, the summary and the stack, because people
  // search for the tool as often as for the project.
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter && p.category !== filter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.slug.includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.includes(q) ||
        p.stack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  // Re-running the reveal on either change means new rows animate in too.
  const scope = useReveal<HTMLDivElement>([filter, query]);

  return (
    <div ref={scope} className="shell">
      <PlateHead
        number="01"
        title="the index"
        epigraph={epigraph('box-models')}
      />
      <section className="band plate has-margin" aria-label="Project index">
        <AsciiField mode="rain" />
        <Marginalia>{noteAt('work') ?? ''}</Marginalia>
        <div>
          <div className="find">
            <label className="find__box">
              <span className="mono find__slash" aria-hidden="true">/</span>
              <input
                ref={box}
                type="search"
                className="mono find__input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Escape') { setQuery(''); e.currentTarget.blur(); } }}
                placeholder={`filter ${projects.length} projects`}
                aria-label="Filter projects by name, summary or stack"
              />
            </label>
            <p className="mono find__count" role="status">
              {shown.length === projects.length
                ? `${projects.length} projects`
                : `${shown.length} of ${projects.length}`}
            </p>
          </div>

          <div className="filters" role="group" aria-label="Filter by kind">
            <button
              type="button"
              className="mono filters__chip"
              aria-pressed={filter === null}
              onClick={() => setFilter(null)}
            >
              everything <span className="filters__n">{projects.length}</span>
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className="mono filters__chip"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(filter === c.id ? null : c.id)}
              >
                {c.label} <span className="filters__n">{countIn(c.id)}</span>
              </button>
            ))}
          </div>
          {shown.length === 0 ? (
            <p className="mono find__empty">
              nothing matches <span className="find__q">{query}</span>. the index holds{' '}
              {projects.length} projects; try a tool name, or{' '}
              <button type="button" className="find__clear" onClick={() => { setQuery(''); setFilter(null); }}>
                clear it
              </button>
              .
            </p>
          ) : (
            <WorkIndex projects={shown} />
          )}
        </div>
      </section>
    </div>
  );
}
