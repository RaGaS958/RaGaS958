import { useEffect, useRef, useState } from 'react';
import { PlateHead } from '../components/PlateHead';
import { Marginalia } from '../components/Marginalia';
import { Reveal } from '../components/Reveal';
import { AsciiMagic, LOOKS, type Look } from '../components/AsciiMagic';
import { WakeSlider } from '../components/originkit/WakeSlider';
import { epigraph } from '../content/quotes';
import { scenes, sceneGroups } from '../content/scenes';
import { reducedMotion } from '../lib/motion';

/**
 * The one plate that is in colour.
 *
 * Everywhere else on this site the palette is two tokens and a ramp, because
 * the argument is about what a reading keeps. Here the argument is shown
 * rather than made: a reef carries seven palettes for its fish alone, and the
 * mono control collapses all of them into the grey ramp the rest of the site
 * is built from. The loss is the exhibit.
 *
 * The alphabet control is the same point one level down. The same frame read
 * as ascii, as blocks, as binary: the scene does not change, the reading does.
 */
export default function Window() {
  const [piece, setPiece] = useState(scenes[0].piece);
  const [mono, setMono] = useState(false);
  const [look, setLook] = useState<Look>('ascii');
  const [contrast, setContrast] = useState(0);
  const [playing, setPlaying] = useState(true);
  const calm = useRef(false);

  // A scene that moves is the whole point, so reduced motion gets the first
  // frame and the control to start it rather than a silent still.
  useEffect(() => {
    calm.current = reducedMotion();
    if (calm.current) setPlaying(false);
  }, []);

  // Left and right step through the scenes, so the plate can be browsed
  // without aiming at a chip. Typing in the shell must still work, so an
  // open input or a modifier gives the key back.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.closest('input, textarea, [contenteditable], [role="slider"]'))) return;
      e.preventDefault();
      setPiece((cur) => {
        const i = scenes.findIndex((s) => s.piece === cur);
        const n = e.key === 'ArrowRight' ? i + 1 : i - 1;
        return scenes[(n + scenes.length) % scenes.length].piece;
      });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const current = scenes.find((s) => s.piece === piece) ?? scenes[0];

  return (
    <div className="shell">
      <PlateHead number="06" title="the window" epigraph={epigraph('box-models')} />

      <section className="band has-margin" aria-label="A scene, read live">
        <Marginalia>
          every other plate is two colours and a ramp. this one is not, so you
          can watch what the ramp costs.
        </Marginalia>

        <div className="window">
          <Reveal kind="up" className="window__frame">
            <AsciiMagic
              key={`${piece}-${look}-${mono}`}
              piece={piece}
              label={current.label}
              look={look}
              mono={mono}
              contrast={contrast}
              still={!playing}
              size={14}
              className="window__art"
            />
          </Reveal>

          <Reveal kind="up" className="window__caption">
            <p className="mono window__note"># {current.note}</p>
            <p className="mono window__hint">
              <kbd>&larr;</kbd> <kbd>&rarr;</kbd> to move through the scenes
            </p>
          </Reveal>

          <div className="window__controls">
            <fieldset className="ctl">
              <legend className="mono ctl__legend">the scene</legend>
              {sceneGroups.map((g) => (
                <div key={g.id} className="ctl__group">
                  <p className="mono ctl__sub">{g.name}</p>
                  <div className="chips">
                    {scenes.filter((s) => s.group === g.id).map((s) => (
                      <button
                        key={s.piece}
                        type="button"
                        className="chip"
                        aria-pressed={s.piece === piece}
                        onClick={() => setPiece(s.piece)}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>

            <fieldset className="ctl">
              <legend className="mono ctl__legend">the alphabet</legend>
              <p className="mono ctl__sub">the scene does not change. the reading does.</p>
              <div className="chips">
                {LOOKS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    className="chip"
                    aria-pressed={l === look}
                    onClick={() => setLook(l)}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="ctl">
              <legend className="mono ctl__legend">what is kept</legend>
              <div className="ctl__row">
                <button
                  type="button"
                  className="chip"
                  aria-pressed={mono}
                  onClick={() => setMono((m) => !m)}
                >
                  {mono ? 'grey ramp' : 'full colour'}
                </button>
                <button
                  type="button"
                  className="chip"
                  aria-pressed={!playing}
                  onClick={() => setPlaying((p) => !p)}
                >
                  {playing ? 'hold a frame' : 'let it run'}
                </button>
              </div>
              <div className="ctl__row">
                <WakeSlider
                  value={contrast}
                  min={0}
                  max={100}
                  bars={28}
                  label="Contrast: how hard the scene is pushed onto the ramp"
                  onChange={setContrast}
                />
                <span className="mono ctl__sub">contrast</span>
              </div>
            </fieldset>
          </div>
        </div>
      </section>

      <section className="band has-margin" aria-label="On the pieces">
        <Marginalia>none of these are his. the renderer reading them is the point.</Marginalia>
        <div className="prose">
          <Reveal as="h2" kind="up" className="bench__label">where these come from</Reveal>
          <Reveal kind="up">
            <p>
              The scenes are pieces from the ASCII Magic library, which is MIT
              licensed and served from this site rather than from theirs, so the
              plate works whether or not ascii-magic.com is reachable. They are
              procedural: the fish are placed by the piece on every frame, not
              replayed from a recording.
            </p>
          </Reveal>
          <Reveal kind="up">
            <p>
              Five of the eleven are Indian coast and river scenes. That is not a
              neutral choice.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
