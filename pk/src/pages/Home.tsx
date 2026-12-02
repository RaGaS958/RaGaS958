import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { Marginalia } from '../components/Marginalia';
import { AsciiPortrait } from '../components/AsciiPortrait';
import { WakeSlider } from '../components/originkit/WakeSlider';
import { HeroGuides } from '../components/HeroGuides';
import { NowLine } from '../components/NowLine';
import { WorkIndex } from '../components/WorkIndex';
import { LayerDiagram } from '../components/LayerDiagram';
import { SplitFlap } from '../components/SplitFlap';
import { QuoteTrack } from '../components/QuoteTrack';
import { CommandLine } from '../components/CommandLine';
import { useScrollProgress } from '../lib/useScrollProgress';
import { site } from '../content/site';
import { figures, shown } from '../content/figures';
import { roles } from '../content/roles';
import { noteAt } from '../content/marginalia';
import { byRegister, quotes } from '../content/quotes';
import { caseStudies } from '../content/projects';
import { heimdall } from '../content/heimdall';

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const thesis = byRegister('representation')[0];

  // Scrolling the hero raises the glyph density: you travel from the man
  // into the machine's reading of him. One gesture, the whole thesis.
  const progress = useScrollProgress(hero);

  // Until someone touches the control, the scroll owns the resolution. Once
  // they do, they own it: the point of the control is that the quantisation
  // is a choice, so it would be wrong for the page to take it back.
  const [held, setHeld] = useState<number | null>(null);
  const scrolled = Math.round((0.45 + progress * 0.55) * 100);
  const resolution = held ?? scrolled;

  const teaser = [
    quotes.find((q) => q.register === 'attention'),
    quotes.find((q) => q.register === 'representation'),
    quotes.find((q) => q.register === 'making'),
  ].filter(Boolean) as typeof quotes;

  return (
    <div>
      {/* 1 · Hero */}
      <section ref={hero} className="hero shell" aria-labelledby="hero-title">
        <HeroGuides />
        <div className="hero__type">
          <Reveal kind="down" className="mono">plate 00 · the likeness</Reveal>
          <Reveal as="h1" kind="up" className="hero__title">
            <span id="hero-title">{site.headline}</span>
          </Reveal>
          <Reveal kind="up" className="hero__sentence">
            <p>{site.sentence}</p>
          </Reveal>
          <Reveal kind="up" className="hero__actions">
            <Link to="/work">see the work</Link>
            <Link to="/marginalia">read the thinking</Link>
          </Reveal>

          <Reveal kind="up" className="hero__control">
            <WakeSlider
              value={resolution}
              min={12}
              max={100}
              label="Resolution: how much of the figure the renderer resolves"
              onChange={setHeld}
            />
            <span className="mono hero__control-note">resolution</span>
          </Reveal>
          <Reveal kind="up"><NowLine /></Reveal>

          <Reveal kind="up" className="mono hero__strip">
            <span>{site.role}</span>
            <span>{site.place}</span>
            <span>open to roles</span>
          </Reveal>
        </div>
        <div className="hero__figure">
          <AsciiPortrait pose="up" density={resolution / 100} />
        </div>
      </section>

      {/* 2 · The thesis */}
      <section className="band shell has-margin" aria-label="Thesis">
        <Marginalia>{noteAt('hero') ?? ''}</Marginalia>
        <div>
          <Reveal as="blockquote" kind="up" className="thesis">
            <p className="epigraph">{thesis.text.toLowerCase()}</p>
            <p className="mono epigraph__source">
              {thesis.author}{thesis.year ? `, ${thesis.year}` : ''}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3 · Figures, printed the way a tool prints its output */}
      <section className="band shell has-margin" aria-label="By the numbers">
        <Marginalia>{noteAt('figures') ?? ''}</Marginalia>
        <ul className="figures">
          {shown(figures).map((f, i) => (
            <Reveal as="li" kind="up" index={i} key={f.id} className="figure">
              <span className="figure__value">{f.value}</span>
              <span className="figure__label">{f.label}</span>
              <span className="mono figure__note"># {f.note}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* 4 · Selected work: the pointer is the lens */}
      <section className="band shell has-margin" aria-label="Selected work">
        <Marginalia>{noteAt('work') ?? ''}</Marginalia>
        <div>
          <WorkIndex projects={caseStudies} />
          <Reveal kind="up" className="mono band__more">
            <Link to="/work">the whole index</Link>
          </Reveal>
        </div>
      </section>

      {/* 5 · The signature. One project shown properly beats forty listed. */}
      <section className="band shell has-margin signature" aria-label="Heimdall">
        <Marginalia>{noteAt('heimdall') ?? ''}</Marginalia>
        <div>
          <Reveal as="h2" kind="up" className="signature__title">{heimdall.name}</Reveal>
          <Reveal kind="up"><p className="signature__line">{heimdall.line}</p></Reveal>
          <LayerDiagram
            layers={heimdall.gateways}
            caption="Heimdall's eleven detection layers"
            accent="L5"
          />
          <ul className="figures signature__figures">
            {heimdall.figures.map((f, i) => (
              <Reveal as="li" kind="left" index={i} key={f.id} className="figure">
                <span className="figure__value">{f.value}</span>
                <span className="figure__label">{f.of}</span>
                <span className="mono figure__note"># {f.note}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal kind="up" className="signature__caveat">
            <p className="mono">{heimdall.caveat}</p>
            <p className="mono linkrow">
              <Link to="/work/heimdall">the case study</Link>
              <a href={heimdall.repo}>repository</a>
              <a href={heimdall.live}>live</a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6 · The four hats */}
      <section className="band shell has-margin" aria-label="Roles">
        <Marginalia>{noteAt('roles') ?? ''}</Marginalia>
        <ul className="roles">
          {roles.map((r, i) => (
            <Reveal as="li" kind="right" index={i} key={r.id} className="role">
              <span className="role__org"><SplitFlap text={r.org} delay={i * 140} /></span>
              <span className="mono role__title">{r.title}</span>
              <span className="role__note">{r.note}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* 7 · Marginalia teaser */}
      <section className="band shell" aria-label="From the marginalia">
        <QuoteTrack quotes={teaser} />
        <Reveal kind="up" className="mono band__more">
          <Link to="/marginalia">all of it</Link>
        </Reveal>
      </section>

      {/* 8 · The ask. The page ends on its job. */}
      <section className="band shell has-margin" aria-label="Get in touch">
        <Marginalia>{noteAt('signal') ?? ''}</Marginalia>
        <div>
          <Reveal as="h2" kind="up" className="ask__title">work together</Reveal>
          <Reveal kind="up"><CommandLine email={site.email} /></Reveal>
        </div>
      </section>
    </div>
  );
}
