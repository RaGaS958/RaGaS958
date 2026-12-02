import { useEffect, useRef, useState } from 'react';

export type RailItem = { id: string; label: string };

/**
 * A hairline rail that marks where you are in a long case study. It reads the
 * real sections by id rather than being told a list twice, so a page that
 * drops its "what went wrong" section drops the entry with it.
 *
 * Sticky, and hidden below the width where there is no margin to put it in.
 */
export function ContentsRail({ items }: { items: RailItem[] }) {
  const [here, setHere] = useState(items[0]?.id ?? '');
  const ticking = useRef(false);

  useEffect(() => {
    if (items.length < 2) return;

    const read = () => {
      ticking.current = false;
      const nodes = items
        .map((i) => ({ id: i.id, el: document.getElementById(i.id) }))
        .filter((n): n is { id: string; el: HTMLElement } => !!n.el);
      if (!nodes.length) return;

      // At the bottom of the page the last section can never be the one
      // nearest the top, so nothing would ever mark it. Bottom means last.
      if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 4) {
        setHere(nodes[nodes.length - 1].id);
        return;
      }

      // Otherwise: the last section whose top has passed a line a third of
      // the way down the viewport. Reading position, not the very top edge.
      const line = window.innerHeight * 0.34;
      let current = nodes[0].id;
      for (const n of nodes) {
        if (n.el.getBoundingClientRect().top <= line) current = n.id;
      }
      setHere(current);
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav className="rail" aria-label="On this page">
      <ul className="rail__list">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              className="rail__link"
              aria-current={i.id === here ? 'true' : undefined}
            >
              <i className="rail__tick" aria-hidden="true" />
              <span className="rail__name">{i.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
