import { Link, useParams } from 'react-router-dom';
import { PlateHead } from '../components/PlateHead';
import { Marginalia } from '../components/Marginalia';
import { Reveal } from '../components/Reveal';
import { LayerDiagram } from '../components/LayerDiagram';
import { CasePager } from '../components/CasePager';
import { ContentsRail, type RailItem } from '../components/ContentsRail';
import { bySlug } from '../content/projects';
import { caseFor } from '../content/cases';
import NotFound from './NotFound';

export default function Case() {
  const { slug } = useParams();
  const project = slug ? bySlug(slug) : undefined;
  const study = slug ? caseFor(slug) : undefined;

  if (!project || !study) return <NotFound />;

  // Built from what this study actually has, so a page without a "what went
  // wrong" section gets no entry for one.
  const rail: RailItem[] = [
    { id: 'case-problem', label: 'the problem' },
    { id: 'case-built', label: 'how it is built' },
    ...(study.numbers ? [{ id: 'case-numbers', label: 'the numbers' }] : []),
    ...(study.broke ? [{ id: 'case-broke', label: 'what went wrong' }] : []),
    ...(study.limits ? [{ id: 'case-limits', label: 'known limits' }] : []),
  ];

  return (
    <div className="shell case">
      <PlateHead number="02" title={project.name.toLowerCase()} />

      <ContentsRail items={rail} />

      <section id="case-problem" className="band has-margin" aria-label="The problem">
        <Marginalia>{project.stack.join(', ')}</Marginalia>
        <div>
          <Reveal kind="up"><p className="case__problem">{study.problem}</p></Reveal>
        </div>
      </section>

      <section id="case-built" className="band has-margin" aria-label="How it is built">
        <Marginalia>how it is built</Marginalia>
        <div>
          <LayerDiagram layers={study.stages} caption={study.stagesCaption} accent={study.accent} />
        </div>
      </section>

      {study.numbers && (
        <section id="case-numbers" className="band has-margin" aria-label="The numbers">
          <Marginalia>every figure comes from the repository, not from here.</Marginalia>
          <ul className="figures">
            {study.numbers.map((n, i) => (
              <Reveal as="li" kind="left" index={i} key={n.value + n.of} className="figure">
                <span className="figure__value">{n.value}</span>
                <span className="figure__label">{n.of}</span>
                <span className="mono figure__note"># {n.note}</span>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {study.broke && (
        <section id="case-broke" className="band has-margin" aria-label="What went wrong">
          <Marginalia>the parts worth reading.</Marginalia>
          <div>
            <Reveal as="h2" kind="up" className="case__head">what went wrong</Reveal>
            <ul className="broke">
              {study.broke.map((b, i) => (
                <Reveal as="li" kind="up" index={i} key={b.title} className="broke__item">
                  <h3 className="broke__title">{b.title}</h3>
                  <p>{b.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {study.limits && (
        <section id="case-limits" className="band has-margin" aria-label="Known limits">
          <Marginalia>stated, not buried.</Marginalia>
          <div>
            <Reveal as="h2" kind="up" className="case__head">known limits</Reveal>
            <ul className="limits">
              {study.limits.map((l, i) => (
                <Reveal as="li" kind="left" index={i} key={l}>{l}</Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="band has-margin" aria-label="Links">
        <Marginalia>go and read it.</Marginalia>
        <Reveal kind="right" className="mono case__links linkrow">
          {project.repo && <a href={project.repo}>repository</a>}
          {project.live && <a href={project.live}>live</a>}
          <Link to="/work">back to the index</Link>
        </Reveal>
      </section>

      <CasePager slug={project.slug} />
    </div>
  );
}
