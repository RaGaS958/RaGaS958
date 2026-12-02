import { PlateHead } from '../components/PlateHead';
import { AsciiPortrait } from '../components/AsciiPortrait';
import { Reveal } from '../components/Reveal';
import { byRegister } from '../content/quotes';
import { notes } from '../content/marginalia';
import { site } from '../content/site';

const registers = [
  { id: 'representation', label: 'representation', line: 'what a model loses on the way in.' },
  { id: 'attention', label: 'attention', line: 'what the mind does with what is left.' },
  { id: 'making', label: 'making', line: 'what to do about it.' },
] as const;

/**
 * The quiet plate. No field, no track, no counter: it is the one page that
 * stops moving, which only reads as deliberate because the other six do not.
 */
export default function MarginaliaPage() {

  return (
    <div className="shell">
      <div className="plate-head-split">
        <PlateHead number="05" title="marginalia" />
        <div className="plate-head-split__figure">
          {/* The reading pose. */}
          <AsciiPortrait pose="bowed" density={0.5} />
        </div>
      </div>

      {registers.map((r) => (
        <section key={r.id} className="band has-margin" aria-label={r.label}>
          <p className="marginalia">{r.line}</p>
          <div>
            <Reveal as="h2" kind="up" className="bench__label">{r.label}</Reveal>
            <ul className="quotes">
              {byRegister(r.id).map((q, i) => (
                <Reveal as="li" kind="up" index={i} key={q.id} className="quote">
                  <p className="epigraph">{q.text.toLowerCase()}</p>
                  <p className="mono quote__source">
                    {q.author}
                    {q.work ? `, ${q.work}` : ''}
                    {q.year ? `, ${q.year}` : ''}
                    {q.verified ? '' : ' · attribution to verify'}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="band has-margin" aria-label="The margin notes">
        <p className="marginalia">the lines in the gutters, collected.</p>
        <div>
          <Reveal as="h2" kind="up" className="bench__label">margin notes</Reveal>
          <ul className="notes">
            {notes.map((n, i) => (
              <Reveal as="li" kind="left" index={i} key={n.at} className="mono note">
                <span className="note__at">{n.at}</span>
                <span className="note__text">{n.text}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="band has-margin" aria-label="Colophon">
        <p className="marginalia">what this page is made of.</p>
        <div>
          <Reveal as="h2" kind="up" className="bench__label">colophon</Reveal>
          <ul className="limits">
            <li>
              Set in Instrument Serif, Martian Mono and Geist, all under the SIL
              Open Font License and served from this domain.
            </li>
            <li>
              The silhouettes are precomputed into character grids at build time, so
              the version you see with scripting off is the same picture, not a
              lesser one.
            </li>
            <li>
              Three animated pieces come from the{' '}
              <a href="https://www.ascii-magic.com/ascii">ASCII Magic library</a>, MIT
              licensed, served from this domain rather than theirs.
            </li>
            <li>
              Motion by GSAP and Lenis. Built with Vite and React, prerendered to one
              HTML file per page.
            </li>
            <li>No analytics, no cookies, no fonts or scripts fetched from anywhere else.</li>
          </ul>
        </div>
      </section>

      <section className="band has-margin" aria-label="Publication">
        <p className="marginalia">peer-reviewed, which is a different kind of margin.</p>
        <Reveal kind="up">
          <h2 className="bench__label">publication</h2>
          <p className="case__problem">
            <a href={site.publication.url}>{site.publication.title}</a>
          </p>
        </Reveal>
      </section>
    </div>
  );
}
