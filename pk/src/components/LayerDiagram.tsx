import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion';

type Layer = { id: string; name: string; does: string };

/**
 * Screen 5, the signature. Heimdall's two gateways typed in `+ - |` and
 * drawn one line at a time as the section enters, the way a tool prints
 * its own output. Martian Mono has no box-drawing glyphs, so the rules are
 * typed in characters the face actually carries and nothing falls back.
 */
type Props = {
  layers: Layer[];
  caption: string;
  /** The one row the accent belongs on, by id. Omit it and no row is accented. */
  accent?: string;
};

export function LayerDiagram({ layers, caption, accent }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(0);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (reducedMotion()) {
      setDrawn(layers.length);
      return;
    }
    let timer = 0;
    let started = false;

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started) return;
        started = true;
        let n = 0;
        const step = () => {
          n += 1;
          setDrawn(n);
          if (n < layers.length) timer = window.setTimeout(step, 110);
        };
        step();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [layers.length]);

  const width = 58;

  return (
    <div ref={host} className="layers">
      <pre className="layers__pre" aria-label={caption}>
        <span className="layers__rule">{`+${'-'.repeat(width)}+`}</span>
        {layers.map((l, i) => (
          <span
            key={l.id}
            className="layers__row"
            data-drawn={i < drawn ? 'true' : undefined}
            data-accent={l.id === accent ? 'true' : undefined}
          >
            {`| ${l.id.padEnd(4)} ${l.name.padEnd(22)} ${l.does.padEnd(width - 30)} |`}
          </span>
        ))}
        <span className="layers__rule">{`+${'-'.repeat(width)}+`}</span>
      </pre>
    </div>
  );
}
