import { useEffect, useRef, useState } from 'react';
import { site } from '../content/site';
import { reducedMotion } from '../lib/motion';

const KEY = 'pk.opening.seen';
const RUN_MS = 2600;

/**
 * Screen 0, taken from the reel: the construction guides draw themselves
 * across an empty sheet, their measurements printing as each line lands,
 * then the greeting arrives at poster size and the sheet lifts onto the hero.
 *
 * It runs once per session, skips on any key or click, and does not run at
 * all under reduced motion. Nothing on the page waits for it: the hero is
 * already in the DOM underneath, so this is theatre, never a gate.
 */
export function Opening() {
  const [state, setState] = useState<'idle' | 'running' | 'done'>('idle');
  const [count, setCount] = useState(0);
  const [measure, setMeasure] = useState({ w: 0, h: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const seen = sessionStorage.getItem(KEY);
    if (seen || reducedMotion()) {
      setState('done');
      return;
    }

    setMeasure({ w: Math.round(window.innerWidth), h: Math.round(window.innerHeight) });
    setState('running');
    document.body.dataset.opening = 'true';

    const started = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - started) / (RUN_MS * 0.8));
      setCount(Math.round(p * 100));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    const finish = () => {
      sessionStorage.setItem(KEY, '1');
      delete document.body.dataset.opening;
      setState('done');
    };
    const timer = window.setTimeout(finish, RUN_MS);
    const skip = () => {
      window.clearTimeout(timer);
      finish();
    };
    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('pointerdown', skip, { once: true });

    return () => {
      cancelAnimationFrame(raf.current);
      window.clearTimeout(timer);
      delete document.body.dataset.opening;
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, []);

  if (state === 'done') return null;

  return (
    <div className="opening" data-state={state} aria-hidden="true">
      <div className="opening__guides">
        {/* Real measurements, read off the window, the way a drawing labels itself. */}
        <span className="opening__guide opening__guide--v" style={{ left: '22%' }}>
          <i className="mono">{Math.round(measure.w * 0.22)}px</i>
        </span>
        <span className="opening__guide opening__guide--v" style={{ left: '78%' }}>
          <i className="mono">{Math.round(measure.w * 0.78)}px</i>
        </span>
        <span className="opening__guide opening__guide--h" style={{ top: '46%' }}>
          <i className="mono">{Math.round(measure.h * 0.46)}px</i>
        </span>
      </div>

      <p className="opening__hello">hello</p>
      <p className="mono opening__name">{site.name}</p>
      <p className="mono opening__count">{String(count).padStart(3, '0')}</p>
      <p className="mono opening__skip">press any key</p>
    </div>
  );
}
