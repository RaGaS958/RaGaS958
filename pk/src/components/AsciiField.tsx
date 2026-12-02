import { useEffect, useRef } from 'react';
import { readRamp } from '../lib/glyphs';
import { reducedMotion } from '../lib/motion';

export type FieldMode = 'rain' | 'waves' | 'radar';

const CHARS = '01<>[]{}/\\|-=+*:.';
const CELL = 15;
const FPS = 20; // A terminal is stepped. Steppy also costs a third of a frame budget.
const DPR_CAP = 1.5;

/**
 * Layer 3: one quiet ASCII field per plate. One renderer, three modes, so
 * every page shares a code path, a token set and a frame budget rather than
 * pulling three different third-party canvases.
 *
 * Twenty frames a second, paused off-screen and on a hidden tab, and a
 * single still frame under reduced motion. Never above 14% opacity: it is
 * ground, not a picture, and the one-ASCII-moment-per-screen rule means it
 * is never on a screen that already carries the portrait.
 */
export function AsciiField({ mode }: { mode: FieldMode }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = host.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext('2d', { alpha: true });
    if (!ctx) return;

    const ramp = readRamp(el);
    const calm = reducedMotion();
    let cols = 0;
    let rows = 0;
    let raf = 0;
    let last = 0;
    let t = 0;
    let visible = true;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      const w = el.clientWidth;
      const h = el.clientHeight;
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / (CELL * 1.85));
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${CELL}px ${getComputedStyle(el).getPropertyValue('--font-mono')}`;
      ctx.textBaseline = 'middle';
    };

    /** Lit level 0..7 for a cell, by mode. Pure arithmetic, no allocation. */
    const level = (x: number, y: number): number => {
      if (mode === 'rain') {
        const speed = 0.6 + ((x * 37) % 11) / 11;
        const head = (t * speed + ((x * 53) % 23)) % (rows + 14);
        const behind = head - y;
        if (behind < 0 || behind > 12) return -1;
        return Math.max(0, 7 - Math.round(behind * 0.62));
      }
      if (mode === 'waves') {
        const v =
          Math.sin(x * 0.17 + t * 0.09) * 0.5 +
          Math.sin(y * 0.31 - t * 0.06) * 0.3 +
          Math.sin((x + y) * 0.09 + t * 0.04) * 0.2;
        return v > 0.25 ? Math.round((v - 0.25) * 7.5) : -1;
      }
      // radar: rings travelling out from the centre
      const dx = (x - cols / 2) / cols;
      const dy = ((y - rows / 2) / rows) * 0.6;
      const r = Math.hypot(dx, dy) * 6;
      const ring = Math.sin(r * 3 - t * 0.14);
      return ring > 0.72 ? Math.round((ring - 0.72) * 22) : -1;
    };

    const draw = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const cellH = CELL * 1.85;

      for (let y = 0; y < rows; y++) {
        const baseline = y * cellH + cellH / 2;
        let runLevel = -1;
        let runStart = 0;
        let run = '';
        const flush = () => {
          if (runLevel >= 0 && run) {
            ctx.fillStyle = ramp[Math.min(7, runLevel)];
            ctx.fillText(run, runStart * CELL, baseline);
          }
          run = '';
        };
        for (let x = 0; x < cols; x++) {
          const l = level(x, y);
          if (l !== runLevel) {
            flush();
            runLevel = l;
            runStart = x;
          }
          if (l >= 0) run += CHARS[(x * 7 + y * 13 + ((t * 0.5) | 0) * (mode === 'rain' ? 1 : 0)) % CHARS.length];
        }
        flush();
      }
    };

    const frame = (now: number) => {
      if (!visible) return;
      if (now - last >= 1000 / FPS) {
        last = now;
        t += 1;
        draw();
      }
      raf = requestAnimationFrame(frame);
    };

    size();
    if (calm) {
      t = 40;
      draw();
    } else {
      raf = requestAnimationFrame(frame);
    }

    const ro = new ResizeObserver(() => {
      size();
      draw();
    });
    ro.observe(el);

    const onVisibility = () => {
      visible = !document.hidden && !calm;
      if (visible) raf = requestAnimationFrame(frame);
      else cancelAnimationFrame(raf);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [mode]);

  return (
    <div ref={host} className="field" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
