import { PlateHead } from '../components/PlateHead';
import { Marginalia } from '../components/Marginalia';
import { AsciiField } from '../components/AsciiField';
import { Reveal } from '../components/Reveal';
import { CommandLine } from '../components/CommandLine';
import { epigraph } from '../content/quotes';
import { noteAt } from '../content/marginalia';
import { site } from '../content/site';

export default function Signal() {
  return (
    <div className="shell">
      <PlateHead
        number="07"
        title="signal"
        epigraph={epigraph('kay-future')}
      />

      <section className="band plate has-margin" aria-label="Get in touch">
        <AsciiField mode="radar" />
        <Marginalia>{noteAt('signal') ?? ''}</Marginalia>
        <div>
          <Reveal kind="up">
            <p className="case__problem">
              Open to AI and machine-learning engineering roles, full-stack positions,
              research collaborations and hackathon teams.
            </p>
          </Reveal>
          <Reveal kind="up"><CommandLine email={site.email} /></Reveal>
        </div>
      </section>

      <section className="band has-margin" aria-label="Elsewhere">
        <Marginalia>the work is the argument. these are where it lives.</Marginalia>
        <ul className="elsewhere">
          <Reveal as="li" kind="right" index={0}>
            <a href={site.links.github}>github.com/RaGaS958</a>
            <span className="mono"> 41 repositories</span>
          </Reveal>
          <Reveal as="li" kind="right" index={1}>
            <a href={site.links.linkedin}>linkedin.com/in/pushkar-khattri</a>
            <span className="mono"> the longer record</span>
          </Reveal>
          <Reveal as="li" kind="right" index={2}>
            <a href={site.publication.url}>the publication</a>
            <span className="mono"> neural networks for intrusion detection</span>
          </Reveal>
        </ul>
      </section>


      <section className="band has-margin" aria-label="Where">
        <Marginalia>UTC+05:30.</Marginalia>
        <Reveal kind="up">
          <p className="mono">{site.place} · remote, or on a train to somewhere</p>
        </Reveal>
      </section>
    </div>
  );
}
