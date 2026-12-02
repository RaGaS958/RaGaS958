import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { CustomEase } from 'gsap/CustomEase';

let registered = false;

/** Register once, on the client only. Safe to call from any component. */
export function registerMotion() {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, CustomEase);
  CustomEase.create('plate', '0.22, 1, 0.36, 1');
  registered = true;
}

/** True when the visitor has asked for less motion. */
export const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The scroll grammar, in one object. Each direction means one thing:
 *   up    — the default, something arriving
 *   left  — a record being written (lists, rows, tables)
 *   right — a response (role cards, the contact panel)
 *   down  — an authority (plate numbers, the route curtain); twice a page max
 *   wipe  — something being developed (images and ASCII plates only)
 */
export type RevealKind = 'up' | 'left' | 'right' | 'down' | 'wipe';

export const reveal: Record<RevealKind, { duration: number; stagger: number }> = {
  up:    { duration: 0.6, stagger: 0.06 },
  left:  { duration: 0.7, stagger: 0.08 },
  right: { duration: 0.7, stagger: 0.08 },
  down:  { duration: 0.6, stagger: 0.06 },
  wipe:  { duration: 0.9, stagger: 0.08 },
};

export { gsap, ScrollTrigger, SplitText, ScrambleTextPlugin };
