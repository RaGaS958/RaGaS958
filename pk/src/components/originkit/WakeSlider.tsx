import { useEffect, useRef, useState } from 'react';

/**
 * Wake Slider, from the Origin Kit library (originkit.com), adapted:
 * the Framer wrapper, its own background frame, the `zoom` property and the
 * Google Fonts injection are gone, and every colour now comes from a token.
 * The physics and the keyboard handling are theirs and are the reason to use
 * it rather than an <input type="range">.
 *
 * A range with no thumb: a row of thin bars, solid up to the value and faint
 * after it. Drag slowly and the bars simply fill; drag fast and every bar the
 * value sweeps past springs up, taller the faster you went, then settles back.
 * Each bar holds a little energy that decays at a fixed rate, so the bars
 * crossed longest ago have fallen furthest. Nothing draws the wake; it is what
 * the falloff looks like.
 *
 * Arrow keys step, Shift steps by ten, Home and End jump.
 */

const H = 16;
const GAP = 4;
const BAR = 2;
const RISE = 1.6;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

type Props = {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  bars?: number;
  /** How much a fast drag throws the bars up. */
  wake?: number;
  label: string;
  onChange: (value: number) => void;
};

export function WakeSlider({
  value, min = 0, max = 100, step = 1, bars = 40, wake = 60, label, onChange,
}: Props) {
  const n = Math.round(clamp(bars, 12, 64));
  const span = max > min ? max - min : 1;
  const toFrac = (v: number) => clamp((v - min) / span, 0, 1);
  const snap = (f: number) => {
    const raw = min + clamp(f, 0, 1) * span;
    const s = step > 0 ? step : 1;
    return clamp(Math.round((raw - min) / s) * s + min, min, max);
  };

  const [current, setCurrent] = useState(() => snap(toFrac(value)));
  const [dpr, setDpr] = useState(1);
  const track = useRef<HTMLDivElement | null>(null);
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const st = useRef({
    energy: new Float32Array(n),
    down: false, lastX: 0, lastT: 0, speed: 0, raf: 0,
    at: toFrac(value), value: snap(toFrac(value)),
  });
  const live = useRef({ wake, onChange });
  live.current = { wake, onChange };

  useEffect(() => {
    const read = () => setDpr(clamp(window.devicePixelRatio || 1, 1, 4));
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, []);

  useEffect(() => { st.current.energy = new Float32Array(n); }, [n]);

  // The value prop is the source of truth whenever it changes.
  useEffect(() => {
    const v = snap(toFrac(value));
    st.current.at = toFrac(v);
    st.current.value = v;
    setCurrent(v);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, min, max, step]);

  useEffect(() => () => cancelAnimationFrame(st.current.raf), []);

  const loop = () => {
    const s = st.current;
    if (s.raf) return;
    let prev = performance.now();
    const run = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      let alive = false;
      const fall = Math.exp(-dt * 6.5);
      for (let i = 0; i < s.energy.length; i++) {
        s.energy[i] *= fall;
        if (s.energy[i] < 0.002) s.energy[i] = 0;
        else alive = true;
        const b = els.current[i];
        // Cleared at rest, so the bar paints on the pixel grid again
        // instead of as a blurred, scaled copy.
        if (b) b.style.transform = s.energy[i] ? `scaleY(${(1 + s.energy[i] * RISE).toFixed(3)})` : '';
      }
      s.raf = alive || s.down ? requestAnimationFrame(run) : 0;
    };
    s.raf = requestAnimationFrame(run);
  };

  /** Move the value to a fraction, waking every bar it passes. */
  const to = (f: number, speed: number) => {
    const s = st.current;
    const next = snap(f);
    const frac = toFrac(next);
    const from = s.at;
    s.at = frac;
    const a = Math.round(from * (n - 1));
    const b = Math.round(frac * (n - 1));
    const push = (1 - Math.exp(-speed / 900)) * (live.current.wake / 60);
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) {
      s.energy[i] = Math.max(s.energy[i], push);
    }
    if (next !== s.value) {
      s.value = next;
      setCurrent(next);
      live.current.onChange?.(next);
    }
    loop();
  };

  const geometry = (clientX: number) => {
    const el = track.current!;
    const r = el.getBoundingClientRect();
    const k = el.offsetWidth ? r.width / el.offsetWidth : 1;
    return { f: (clientX - r.left) / r.width, k };
  };

  const lit = Math.round(toFrac(current) * (n - 1));
  const dev = (v: number) => Math.round(v * dpr) / dpr;
  const barW = Math.max(1 / dpr, dev(BAR));
  const barH = Math.max(1 / dpr, dev(H));
  const pitch = dev(BAR + GAP);
  const trackH = H * (1 + RISE);

  return (
    <div className="wake">
      <div
        ref={track}
        className="wake__track"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={current}
        aria-valuetext={`${current} of ${max}`}
        style={{ width: (n - 1) * pitch + barW, height: trackH }}
        onPointerDown={(e) => {
          const s = st.current;
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* scripted pointer */ }
          s.down = true;
          s.lastX = e.clientX;
          s.lastT = performance.now();
          s.speed = 0;
          to(geometry(e.clientX).f, 0);
        }}
        onPointerMove={(e) => {
          const s = st.current;
          if (!s.down) return;
          const now = performance.now();
          const dt = Math.max(0.008, (now - s.lastT) / 1000);
          const { f, k } = geometry(e.clientX);
          // Smoothed, so one jittery frame cannot fake a fling.
          const v = Math.abs(e.clientX - s.lastX) / k / dt;
          s.speed = s.speed * 0.5 + v * 0.5;
          s.lastX = e.clientX;
          s.lastT = now;
          to(f, s.speed);
        }}
        onPointerUp={(e) => {
          st.current.down = false;
          try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* never captured */ }
        }}
        onPointerCancel={() => { st.current.down = false; }}
        onKeyDown={(e) => {
          const s = step > 0 ? step : 1;
          const big = e.shiftKey ? 10 : 1;
          let next: number | null = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = current + s * big;
          if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = current - s * big;
          if (e.key === 'Home') next = min;
          if (e.key === 'End') next = max;
          if (next === null) return;
          e.preventDefault();
          to(toFrac(clamp(next, min, max)), 600);
        }}
      >
        {Array.from({ length: n }, (_, i) => (
          <span
            key={i}
            ref={(b) => { els.current[i] = b; }}
            className="wake__bar"
            data-on={current > min && i <= lit ? 'true' : undefined}
            style={{
              // Placed from the track edge individually, so rounding never
              // accumulates along the row the way flex spacing would.
              left: i * pitch, top: dev((trackH - barH) / 2), width: barW, height: barH,
            }}
          />
        ))}
      </div>
      <span className="mono wake__read" aria-hidden="true">{current}</span>
    </div>
  );
}
