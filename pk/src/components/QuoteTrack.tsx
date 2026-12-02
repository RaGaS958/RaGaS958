import { useRef } from 'react';
import { useScrollProgress } from '../lib/useScrollProgress';
import type { Quote } from '../content/types';

/**
 * Screen 7: three cards on a track that travels left as the page scrolls
 * down. No pinning — a pinned section fights a smooth-scroll library and
 * costs a layout thrash on every frame; a transform tied to progress reads
 * the same and costs one composited property.
 */
export function QuoteTrack({ quotes }: { quotes: Quote[] }) {
  const host = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(host);

  return (
    <div ref={host} className="qtrack">
      <ul
        className="qtrack__rail"
        style={{ transform: `translate3d(${-progress * 38}%, 0, 0)` }}
      >
        {quotes.map((q) => (
          <li key={q.id} className="qtrack__card">
            <p className="epigraph">{q.text.toLowerCase()}</p>
            <p className="mono quote__source">
              {q.author}
              {q.year ? `, ${q.year}` : ''}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
