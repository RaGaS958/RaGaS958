import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { reducedMotion } from '../lib/motion';

/**
 * The framing guides: thin registration lines that draw themselves around the
 * portrait on load, the way a camera's framing overlay or a print's crop marks
 * do. This is the one thing worth taking from the reference reel — guides
 * constructing themselves around a held subject — built here rather than
 * borrowed, since the reel itself is another studio's work.
 *
 * Purely decorative: aria-hidden, behind the content, and under
 * prefers-reduced-motion it simply arrives drawn.
 */
export function HeroGuides() {
  const root = useRef<SVGSVGElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const svg = root.current;
    const box = wrap.current;
    if (!svg || !box) return;

    const lines = svg.querySelectorAll<SVGLineElement>('[data-draw]');
    const marks = box.querySelectorAll<HTMLElement>('[data-mark]');

    if (reducedMotion()) {
      gsap.set([...lines, ...marks], { opacity: 1, strokeDashoffset: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // Each line carries its own length, so one dashoffset tween draws it
      // regardless of orientation.
      lines.forEach((l) => {
        const len = l.getTotalLength();
        gsap.set(l, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      });
      gsap.set(marks, { opacity: 0 });

      const tl = gsap.timeline({ delay: 0.5 });
      tl.to(lines, {
        strokeDashoffset: 0,
        duration: 1.1,
        ease: 'power2.inOut',
        stagger: { each: 0.09, from: 'start' },
      })
        // The crop marks land after the lines meet: the frame closing.
        .to(marks, { opacity: 1, duration: 0.3, stagger: 0.05 }, '-=0.35')
        // Then the whole overlay settles back to a whisper, so it frames the
        // portrait instead of competing with it.
        .to(box, { opacity: 0.5, duration: 0.9, ease: 'power1.out' }, '-=0.1');
    }, box);

    return () => ctx.revert();
  }, []);

  return (
    <div className="hero__guides" ref={wrap} aria-hidden="true">
      <svg ref={root} viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        {/* Thirds, the framing a camera draws. */}
        <line data-draw x1="33.3" y1="0" x2="33.3" y2="100" vectorEffect="non-scaling-stroke" />
        <line data-draw x1="66.6" y1="0" x2="66.6" y2="100" vectorEffect="non-scaling-stroke" />
        <line data-draw x1="0" y1="33.3" x2="100" y2="33.3" vectorEffect="non-scaling-stroke" />
        <line data-draw x1="0" y1="66.6" x2="100" y2="66.6" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* Crop marks. Square arms, so they live in CSS rather than in a viewBox
          that is deliberately stretched. */}
      <i data-mark /><i data-mark /><i data-mark /><i data-mark />
    </div>
  );
}
