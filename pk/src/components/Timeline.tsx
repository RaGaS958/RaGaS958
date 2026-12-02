import type { TimelineEntry } from '../content/types';

const month = (s: string) => {
  const [y, m] = s.split('-').map(Number);
  return y * 12 + (m - 1);
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const label = (s: string) => {
  const [y, m] = s.split('-').map(Number);
  return `${MONTHS.at(m - 1)} ${y}`;
};

/**
 * One scaled axis, not a list of cards. A bar's length is its real duration,
 * so a four-week internship looks like four weeks next to a two-month one —
 * which is the honest shape of the record and the thing a list hides.
 */
export function Timeline({ entries, now }: { entries: TimelineEntry[]; now: string }) {
  const nowM = month(now);
  const starts = entries.map((e) => month(e.start));
  const ends = entries.map((e) => (e.end === 'present' ? nowM : month(e.end)));
  const lo = Math.min(...starts);
  const hi = Math.max(...ends, nowM);
  const span = Math.max(1, hi - lo);

  const pct = (m: number) => ((m - lo) / span) * 100;

  // A tick each quarter, named only where a year turns over.
  const ticks: { at: number; key: string; name?: string }[] = [];
  for (let m = lo; m <= hi; m++) {
    if (m % 3 !== 0) continue;
    const isYear = m % 12 === 0;
    ticks.push({
      at: pct(m),
      key: String(m),
      name: isYear ? String(Math.floor(m / 12)) : undefined,
    });
  }

  return (
    <div className="tl">
      <div className="tl__axis" aria-hidden="true">
        {ticks.map((t) => (
          <span
            key={t.key}
            className="tl__tick"
            data-year={t.name ? 'true' : undefined}
            style={{ left: `${t.at}%` }}
          >
            {t.name && <i className="mono">{t.name}</i>}
          </span>
        ))}
      </div>

      <ol className="tl__list">
        {entries.map((e, i) => {
          const a = month(e.start);
          const b = e.end === 'present' ? nowM : month(e.end);
          return (
            <li
              key={e.id}
              className="tl__row"
              data-reveal="left"
              data-reveal-group=""
              data-reveal-index={String(i)}
            >
              <div className="tl__head">
                <h2 className="tl__title">{e.title}</h2>
                <p className="mono tl__org">{e.org}</p>
                <p className="mono tl__when">
                  {label(e.start)} to {e.end === 'present' ? 'now' : label(e.end)} · {e.place}
                </p>
              </div>

              <div className="tl__track">
                <span
                  className="tl__bar"
                  style={{ left: `${pct(a)}%`, width: `${Math.max(1.5, pct(b) - pct(a))}%` }}
                />
              </div>

              <ul className="tl__lines">
                {e.lines.map((l) => <li key={l}>{l}</li>)}
              </ul>
              <p className="mono tl__stack linkrow">
                {e.stack.map((tech) => <span key={tech}>{tech}</span>)}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
