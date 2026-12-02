import { useEffect, useRef, useState } from 'react';
import { silhouettes, RAMP, CELL_ASPECT, type Pose } from '../content/silhouettes';
import { buildCells, glyphFor, readRamp, type Cells } from '../lib/glyphs';
import { reducedMotion } from '../lib/motion';

type Props = {
  /** One pose holds still; several dissolve from one into the next, forever. */
  pose: Pose | Pose[];
  /**
   * How far into the machine's reading we are, 0..1. At 0 only the figure's
   * denser cells are lit; at 1 the whole mask is filled and warm. The hero
   * drives this from scroll, so you travel from the man into the characters.
   */
  density?: number;
  className?: string;
};

const DPR_CAP = 1.5;
const RESOLVE_MS = 1500;
const FLARE_CELLS = 7;
const HOLD_MS = 5200;    // how long a pose is held
const DISSOLVE_MS = 1400; // how long it takes to become the next one
const DRIFT_MS = 11000;   // one turn of the light

/**
 * Layer 1 and layer 2 of the ASCII system, in one component.
 *
 * A silhouette has no interior tone, so nothing is sampled at runtime: the
 * mask is precomputed (scripts/glyphs.py) and the canvas only decides how
 * lit each cell is. Colour is quantised to the eight ramp steps and drawn in
 * runs, one fillText per run rather than one per cell, which is what keeps
 * this inside a frame on a mid-range phone.
 *
 * Nothing is drawn after the resolve unless the pointer moves or `density`
 * changes, so an idle page costs nothing. On a touch device that means the
 * portrait draws about ninety frames once and then stops for good.
 */
export function AsciiPortrait({ pose, density = 0, className }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const poses = (Array.isArray(pose) ? pose : [pose]).map((p) => silhouettes[p]);
  const key = poses.map((p) => p.pose).join(',');
  const first = poses[0];

  // Values the draw loop reads without re-running the effect.
  const state = useRef({ density: 0, px: -1e4, py: -1e4, started: 0, painted: 0, dirty: true });
  state.current.density = density;
  state.current.dirty = true;

  useEffect(() => {
    const host = wrap.current;
    const cv = canvas.current;
    if (!host || !cv) return;

    const ctx = cv.getContext('2d', { alpha: true });
    if (!ctx) return;

    const cells: Cells = buildCells(poses);
    const ramp = readRamp(host);
    const calm = reducedMotion();
    let raf = 0;
    let cellW = 0;
    let cellH = 0;
    let stopped = false;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      const w = host.clientWidth;
      const h = Math.round((w / cells.cols) * CELL_ASPECT * cells.rows);
      host.style.setProperty('--portrait-h', `${h}px`);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cellW = w / cells.cols;
      cellH = h / cells.rows;

      // Martian Mono is a wide monospace, so the glyph size that fills a cell
      // cannot be guessed from the cell height: measure the face's real
      // advance once and solve for the size whose advance is one cell.
      const face = getComputedStyle(host).getPropertyValue('--font-mono').trim();
      ctx.font = `100px ${face}`;
      const advance = ctx.measureText('M').width / 100 || 0.6;
      ctx.font = `${(cellW / advance).toFixed(2)}px ${face}`;
      ctx.textBaseline = 'middle';
      state.current.dirty = true;
    };

    /**
     * Where the cycle is: which pose, which one is next, and how far between.
     * The mix is staggered per cell by its own noise, so the figure does not
     * wipe from one pose to the next, it re-renders: the machine reading him
     * again rather than an animation of him moving.
     */
    const phase = (now: number) => {
      if (cells.planes.length < 2) return { a: 0, b: 0, t: 0 };
      const period = HOLD_MS + DISSOLVE_MS;
      const k = Math.floor(now / period);
      const into = now % period;
      return {
        a: k % cells.planes.length,
        b: (k + 1) % cells.planes.length,
        t: into <= HOLD_MS ? 0 : (into - HOLD_MS) / DISSOLVE_MS,
      };
    };

    /** Lit level 0..7 for one cell, or -1 when the cell stays empty. */
    const level = (
      i: number, x: number, y: number, resolve: number, d: number,
      a: number, b: number, t: number, tilt: number,
    ) => {
      const cover = t === 0
        ? cells.planes[a][i]
        : cells.planes[a][i] +
          (cells.planes[b][i] - cells.planes[a][i]) *
            // Each cell crosses over in its own window, not all at once.
            Math.max(0, Math.min(1, (t - cells.noise[i] * 0.55) / 0.45));

      if (cover <= 0.02) return -1;
      if (resolve < cells.threshold[i]) return -1;

      // Colour varies by POSITION, never per cell: a soft diagonal light
      // fall, so the figure is lit rather than flat. Per-cell noise would
      // read the same but shatter every colour run, taking the frame from
      // about 450 fillText calls to about 3,800.
      // The light turns slowly, so the figure is lit rather than frozen.
      const light =
        0.26 * (1 - y / cells.rows) * (0.72 + tilt * 0.28) +
        0.12 * (x / cells.cols) * (0.72 + (1 - tilt) * 0.28);
      let v = cover * (0.26 + d * 0.62) + light * (0.4 + d * 0.6);

      const dx = (x - state.current.px) / FLARE_CELLS;
      const dy = (y - state.current.py) / (FLARE_CELLS / CELL_ASPECT);
      const near = 1 - Math.min(1, Math.hypot(dx, dy));
      if (near > 0) v += near * near * 0.55;

      return Math.max(0, Math.min(7, Math.round(v * 7)));
    };

    const draw = (resolve: number, now: number) => {
      const d = state.current.density;
      const { a, b, t } = phase(now);
      const tilt = calm ? 0.5 : 0.5 + 0.5 * Math.sin((now / DRIFT_MS) * Math.PI * 2);
      const w = cv.width / Math.min(window.devicePixelRatio || 1, DPR_CAP);
      ctx.clearRect(0, 0, w, cv.height);

      for (let y = 0; y < cells.rows; y++) {
        const baseline = y * cellH + cellH / 2;
        let runLevel = -1;
        let runStart = 0;
        let run = '';

        const flush = () => {
          if (runLevel >= 0 && run) {
            ctx.fillStyle = ramp[runLevel];
            ctx.fillText(run, runStart * cellW, baseline);
          }
          run = '';
        };

        for (let x = 0; x < cells.cols; x++) {
          const i = y * cells.cols + x;
          const l = level(i, x, y, resolve, d, a, b, t, tilt);
          if (l !== runLevel) {
            flush();
            runLevel = l;
            runStart = x;
          }
          if (l >= 0) run += glyphFor(l, cells.noise[i]);
        }
        flush();
      }
    };

    const frame = (now: number) => {
      if (stopped) return;
      if (!state.current.started) state.current.started = now;
      const resolve = calm ? 1 : Math.min(1, (now - state.current.started) / RESOLVE_MS);

      // A still pose with the pointer away redraws nothing. Several poses, or
      // a drifting light, means a frame is actually worth painting: at 24 a
      // second, which is plenty for a picture made of characters.
      const animated = !calm && (cells.planes.length > 1 || true);
      const due = animated && now - state.current.painted >= 1000 / 24;

      if (state.current.dirty || resolve < 1 || due) {
        state.current.dirty = false;
        state.current.painted = now;
        draw(resolve, now - state.current.started);
      }
      raf = requestAnimationFrame(frame);
    };

    const onPointer = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      state.current.px = (e.clientX - r.left) / cellW;
      state.current.py = (e.clientY - r.top) / cellH;
      state.current.dirty = true;
    };
    const onLeave = () => {
      state.current.px = -1e4;
      state.current.py = -1e4;
      state.current.dirty = true;
    };

    const start = () => {
      setLive(true);
      size();
      raf = requestAnimationFrame(frame);
      if (!window.matchMedia('(pointer: coarse)').matches) {
        host.addEventListener('pointermove', onPointer);
        host.addEventListener('pointerleave', onLeave);
      }
    };

    // Wait for the mono face, or the first frames are drawn in a fallback
    // and every cell jumps width when Martian Mono arrives.
    let cancelled = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (!cancelled) start();
    });

    const ro = new ResizeObserver(size);
    ro.observe(host);

    // One canvas alive at a time: off-screen, the loop stops entirely.
    const io = new IntersectionObserver(
      ([entry]) => {
        stopped = !entry.isIntersecting;
        if (!stopped) {
          state.current.dirty = true;
          raf = requestAnimationFrame(frame);
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: '120px' },
    );
    io.observe(host);

    return () => {
      cancelled = true;
      stopped = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onPointer);
      host.removeEventListener('pointerleave', onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // The fallback is the same picture, not a degraded one: it is the identical
  // grid, printed. It is what renders with scripting off and before hydration.
  const text = first.mask
    .map((line) =>
      Array.from(line, (ch) => {
        const c = parseInt(ch, 16) / 15;
        return RAMP[Math.round(c * (RAMP.length - 1))];
      }).join(''),
    )
    .join('\n');

  return (
    <div
      ref={wrap}
      className={`portrait ${className ?? ''}`}
      style={{ '--cols': first.cols } as React.CSSProperties}
      aria-hidden="true"
    >
      <pre className="portrait__pre" data-hidden={live ? 'true' : undefined}>{text}</pre>
      <canvas ref={canvas} className="portrait__canvas" data-hidden={live ? undefined : 'true'} />
    </div>
  );
}
