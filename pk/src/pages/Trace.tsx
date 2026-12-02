import { PlateHead } from '../components/PlateHead';
import { Marginalia } from '../components/Marginalia';
import { AsciiField } from '../components/AsciiField';
import { AsciiPortrait } from '../components/AsciiPortrait';
import { Reveal } from '../components/Reveal';
import { Timeline } from '../components/Timeline';
import { noteAt } from '../content/marginalia';
import { timeline, education } from '../content/timeline';
import { roles } from '../content/roles';

export default function Trace() {
  return (
    <div className="shell">
      <div className="plate-head-split">
        <PlateHead
          number="03"
          title="the trace"
        />
        <div className="plate-head-split__figure">
          {/* The working portrait: smaller, quiet, set beside the type. */}
          <AsciiPortrait pose="level" density={0.55} />
        </div>
      </div>

      <section className="band has-margin" aria-label="Internships">
        <Marginalia>{noteAt('trace') ?? ''}</Marginalia>
        <div>
          <Timeline entries={timeline} now="2026-12" />
        </div>
      </section>

      <section className="band plate has-margin" aria-label="Roles">
        <AsciiField mode="waves" />
        <Marginalia>four hats, all of them current.</Marginalia>
        <div>
          <Reveal as="h2" kind="up" className="bench__label">roles</Reveal>
          <ul className="roles">
            {roles.map((r, i) => (
              <Reveal as="li" kind="right" index={i} key={r.id} className="role">
                <span className="role__org">{r.org}</span>
                <span className="mono role__title">{r.title}</span>
                <span className="role__note">{r.note}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="band has-margin" aria-label="Education">
        <Marginalia>where it started.</Marginalia>
        <Reveal kind="up">
          <p className="tl__title">{education.degree}</p>
          <p className="mono">{education.school} · from {education.from}</p>
        </Reveal>
      </section>
    </div>
  );
}
