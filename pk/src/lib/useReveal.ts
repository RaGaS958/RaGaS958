import { useEffect, useRef } from 'react';
import { registerMotion, reducedMotion, ScrollTrigger } from './motion';

/**
 * Marks children carrying [data-reveal] as shown when they enter the view.
 * The CSS owns the transition, so with scripting off everything is already
 * visible and under reduced motion nothing moves.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(deps: unknown[] = []) {
  const scope = useRef<T>(null);

  useEffect(() => {
    const root = scope.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!targets.length) return;

    if (reducedMotion()) {
      targets.forEach((el) => el.setAttribute('data-shown', 'true'));
      return;
    }

    registerMotion();

    const triggers = targets.map((el, i) => {
      const group = el.dataset.revealGroup;
      const index = group ? Number(el.dataset.revealIndex ?? i) : 0;
      const delay = index * 0.06;

      return ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          el.style.transitionDelay = `${delay}s`;
          el.setAttribute('data-shown', 'true');
        },
      });
    });

    return () => triggers.forEach((t) => t.kill());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}
