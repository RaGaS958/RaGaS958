import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, registerMotion, reducedMotion } from './motion';

/**
 * Smooth scroll, driven by GSAP's ticker so Lenis and ScrollTrigger agree on
 * one clock. Off entirely under reduced motion and on coarse pointers: a
 * hijacked scroll on a phone is the fastest way to lose a reader.
 */
export function useLenis() {
  useEffect(() => {
    registerMotion();

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion() || coarse) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    const raf = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}
