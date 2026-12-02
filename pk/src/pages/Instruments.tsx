import { PlateHead } from '../components/PlateHead';
import { Marginalia } from '../components/Marginalia';
import { AsciiField } from '../components/AsciiField';
import { Reveal } from '../components/Reveal';
import { Meter } from '../components/Meter';
import { epigraph } from '../content/quotes';
import { noteAt } from '../content/marginalia';
import { benches, certifications } from '../content/skills';

export default function Instruments() {
  return (
    <div className="shell">
      <PlateHead
        number="04"
        title="the instruments"
        epigraph={epigraph('dijkstra-simplicity')}
      />


      <section className="band plate has-margin" aria-label="Skills">
        <AsciiField mode="waves" />
        <Marginalia>{noteAt('instruments') ?? ''}</Marginalia>
        <div>
          {benches.map((b) => (
            <div key={b.id} className="bench">
              <Reveal as="h2" kind="up" className="bench__label">{b.label}</Reveal>
              <ul className="bench__list">
                {b.skills.map((s, i) => (
                  <Reveal as="li" kind="left" index={i} key={s.name} className="skill">
                    <span className="skill__name">{s.name}</span>
                    <Meter level={s.level} label={s.name} />
                    <span className="mono skill__note">{s.note}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="band has-margin" aria-label="Certifications">
        <Marginalia>a certificate proves attendance. the work proves the rest.</Marginalia>
        <div>
          <Reveal as="h2" kind="up" className="bench__label">certifications</Reveal>
          <ul className="certs">
            {certifications.map((c, i) => (
              <Reveal as="li" kind="left" index={i} key={c.name} className="cert">
                <span className="cert__name">{c.name}</span>
                <span className="mono cert__by">{c.by} · {c.year}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
