import { useEffect, useState } from 'react';

/**
 * How far the element has travelled through the viewport, 0 at rest and 1
 * once its bottom reaches the top of the screen. Passive listener, state
 * only when the value actually changes by a visible step.
 */
export function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let last = -1;

    const read = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const span = r.height || 1;
      const p = Math.min(1, Math.max(0, -r.top / span));
      const stepped = Math.round(p * 60) / 60;
      if (stepped !== last) {
        last = stepped;
        setProgress(stepped);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref]);

  return progress;
}
