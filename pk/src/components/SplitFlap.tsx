import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion';

const FLAPS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .&';
const STEP_MS = 42;

/**
 * A mechanical board: each tile riffles through its flaps and lands on its
 * letter, tiles cascading left to right so each lands on its own beat.
 * It is text, not canvas, and it steps at about 24 frames a second, so the
 * whole board costs less than one of the ASCII fields.
 */
export function SplitFlap({ text, delay = 0 }: { text: string; delay?: number }) {
  // Starts as the real text, so the prerendered HTML and a no-script
  // visit both read correctly; the flaps only close once the board is in view.
  const [shown, setShown] = useState(text);
  const host = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion()) {
      setShown(text);
      return;
    }
    const el = host.current;
    if (!el) return;

    let timer = 0;
    let started = false;
    const target = text.toUpperCase();

    const run = () => {
      let frame = 0;
      const tick = () => {
        frame += 1;
        let out = '';
        let settled = true;
        for (let i = 0; i < target.length; i++) {
          // Each tile gets a head start, so the board cascades.
          const local = frame - i * 2;
          const ch = target[i];
          const at = FLAPS.indexOf(ch);
          if (local <= 0) {
            out += ' ';
            settled = false;
          } else if (local >= at + 1 || at < 0) {
            out += ch;
          } else {
            out += FLAPS[local % FLAPS.length];
            settled = false;
          }
        }
        setShown(out);
        if (!settled) timer = window.setTimeout(tick, STEP_MS);
      };
      tick();
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true;
          timer = window.setTimeout(run, delay);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [text, delay]);

  return (
    <span ref={host} className="splitflap">
      <span aria-hidden="true">{shown}</span>
      <span className="visually-hidden">{text}</span>
    </span>
  );
}
