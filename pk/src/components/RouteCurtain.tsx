import { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { readRamp, hash } from '../lib/glyphs';
import { reducedMotion } from '../lib/motion';
import { RAMP } from '../content/silhouettes';

const CELL = 14;
const COVER_MS = 320;
const HOLD_MS = 60;
const REVEAL_MS = 380;
const DPR_CAP = 1.5;

/**
 * The route transition: the plate you are leaving quantises into characters,
 * the swap happens behind them, and the plate you are arriving at resolves
 * out of them. It is the same renderer as the portrait, run over the whole
 * screen, and it is what makes seven pages feel like one instrument.
 *
 * Internal links are intercepted so the cover finishes before the route
 * changes. Without that the new page paints first and the curtain becomes a
 * flash over the wrong content. Back and forward cannot be intercepted, so
 * they get the reveal half only.
 */
export function RouteCurtain() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const phase = useRef<'idle' | 'cover' | 'reveal'>('idle');
  const start = useRef(0);
  const raf = useRef(0);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pending = useRef<string | null>(null);
  const lastPath = useRef(pathname);
  const failsafe = useRef(0);

  const paint = useCallback((progress: number) => {
    const cv = canvas.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const cols = Math.ceil(w / CELL);
    const rows = Math.ceil(h / (CELL * 1.85));
    const ramp = readRamp(cv);
    const cellH = CELL * 1.85;

    ctx.clearRect(0, 0, w, h);
    if (progress <= 0) return;

    for (let y = 0; y < rows; y++) {
      const baseline = y * cellH + cellH / 2;
      let runLevel = -1;
      let runStart = 0;
      let run = '';
      const flush = () => {
        if (runLevel >= 0 && run) {
          ctx.fillStyle = ramp[runLevel];
          ctx.fillText(run, runStart * CELL, baseline);
        }
        run = '';
      };
      for (let x = 0; x < cols; x++) {
        const n = hash(x, y);
        // Cells fill in a rough wipe down the screen, jittered per cell so the
        // edge reads as dissolve rather than as a moving line.
        const threshold = (y / rows) * 0.45 + n * 0.55;
        const l = progress > threshold ? Math.min(7, 2 + Math.round(n * 5)) : -1;
        if (l !== runLevel) {
          flush();
          runLevel = l;
          runStart = x;
        }
        if (l >= 0) run += RAMP[Math.max(1, Math.min(RAMP.length - 1, 3 + Math.round(n * 6)))];
      }
      flush();
    }
  }, []);

  const size = useCallback(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    cv.width = Math.round(window.innerWidth * dpr);
    cv.height = Math.round(window.innerHeight * dpr);
    cv.style.width = `${window.innerWidth}px`;
    cv.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const face = getComputedStyle(cv).getPropertyValue('--font-mono').trim();
    ctx.font = `100px ${face}`;
    const advance = ctx.measureText('M').width / 100 || 0.6;
    ctx.font = `${(CELL / advance).toFixed(2)}px ${face}`;
    ctx.textBaseline = 'middle';
  }, []);

  const run = useCallback(
    (next: 'cover' | 'reveal') => {
      phase.current = next;
      start.current = performance.now();
      const cv = canvas.current;
      if (cv) cv.dataset.on = 'true';

      const tick = (now: number) => {
        const dur = next === 'cover' ? COVER_MS : REVEAL_MS;
        const t = Math.min(1, (now - start.current) / dur);
        paint(next === 'cover' ? t : 1 - t);

        if (t < 1) {
          raf.current = requestAnimationFrame(tick);
          return;
        }
        if (next === 'cover') {
          window.clearTimeout(failsafe.current);
          const to = pending.current;
          pending.current = null;
          if (to) navigate(to);
          window.setTimeout(() => run('reveal'), HOLD_MS);
        } else {
          phase.current = 'idle';
          if (cv) delete cv.dataset.on;
        }
      };
      raf.current = requestAnimationFrame(tick);
    },
    [navigate, paint],
  );

  // Intercept same-origin link clicks so the cover plays before the swap.
  useEffect(() => {
    if (reducedMotion()) return;
    size();
    window.addEventListener('resize', size);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a');
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      const to = url.pathname + url.search + url.hash;
      e.preventDefault();
      pending.current = to;
      cancelAnimationFrame(raf.current);

      // requestAnimationFrame does not run in a background tab, so a click
      // followed by a tab switch would strand the navigation behind a curtain
      // that never finishes. The link must always resolve.
      window.clearTimeout(failsafe.current);
      failsafe.current = window.setTimeout(() => {
        if (pending.current !== to) return;
        pending.current = null;
        cancelAnimationFrame(raf.current);
        phase.current = 'idle';
        const cv = canvas.current;
        if (cv) delete cv.dataset.on;
        navigate(to);
      }, COVER_MS + 600);

      try {
        run('cover');
      } catch {
        window.clearTimeout(failsafe.current);
        pending.current = null;
        navigate(to);
      }
    };

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('resize', size);
      window.clearTimeout(failsafe.current);
      cancelAnimationFrame(raf.current);
    };
  }, [run, size]);

  // Back and forward cannot be intercepted: give them the reveal half only.
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (reducedMotion() || phase.current !== 'idle') return;
    size();
    run('reveal');
  }, [pathname, run, size]);

  return <canvas ref={canvas} className="curtain" aria-hidden="true" />;
}
