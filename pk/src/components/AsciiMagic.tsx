import { useEffect, useRef, useState } from 'react';

const SRC = '/ascii-magic-art/runtime/ascii.js';
let loading: Promise<void> | null = null;

/** Load the custom element once, in the browser only. */
function loadRuntime() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (loading) return loading;
  loading = new Promise<void>((resolve) => {
    if (customElements.get('ascii-art')) return resolve();
    const tag = document.createElement('script');
    tag.type = 'module';
    tag.src = SRC;
    tag.onload = () => resolve();
    tag.onerror = () => resolve(); // the caption below it still reads
    document.head.appendChild(tag);
  });
  return loading;
}

/** The alphabets the runtime can read a scene through. */
export const LOOKS = ['ascii', 'dense', 'blocks', 'squares', 'dots', 'numbers', 'binary', 'letters', 'lines', 'dither'] as const;
export type Look = (typeof LOOKS)[number];

type Props = {
  /** The piece slug. Only pieces copied into public/ascii-magic-art/pieces exist. */
  piece: string;
  /** What the picture is, for anyone who cannot see it. */
  label: string;
  size?: number;
  speed?: number;
  /** Drop the piece's own palette and inherit currentColor instead. */
  mono?: boolean;
  /** Which character set the scene is quantised into. */
  look?: Look;
  /** 0 to 100. The runtime maps it onto gamma. */
  contrast?: number;
  /** Hold a single frame: what reduced motion gets, and what the pause gives. */
  still?: boolean;
  className?: string;
};

/**
 * One piece from the ASCII Magic library (MIT), served from this site rather
 * than from theirs: no third-party request, and the piece still works if
 * ascii-magic.com is unreachable.
 *
 * Two things the element does not do on its own, both fixed here:
 *  - it renders into a shadow `<pre>` with its own monospace stack, so the
 *    art would arrive in a different face from the rest of the site;
 *  - it carries its own palette, which is the only colour on this site not
 *    coming from a token. That is deliberate on the window plate and wrong
 *    everywhere else, so `mono` is a prop rather than a constant: set it and
 *    the piece inherits `currentColor` instead.
 */
export function AsciiMagic({
  piece, label, size = 11, speed = 1, mono = false, look, contrast, still, className,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    loadRuntime().then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);

  // The shadow root hard-codes its own font stack, so push ours in after the
  // element upgrades. Custom properties would not reach it: `font` is literal.
  useEffect(() => {
    if (!ready) return;
    const el = host.current?.querySelector('ascii-art');
    if (!el) return;

    let tries = 0;
    const patch = () => {
      const root = (el as HTMLElement & { shadowRoot: ShadowRoot | null }).shadowRoot;
      const pre = root?.querySelector('pre');
      if (!pre) {
        if (tries++ < 40) requestAnimationFrame(patch);
        return;
      }
      pre.style.fontFamily = getComputedStyle(host.current!).getPropertyValue('--font-mono');
    };
    patch();
  }, [ready, piece, look, mono]);

  return (
    <div ref={host} className={`amagic ${className ?? ''}`} role="img" aria-label={label}>
      {ready && (
        <ascii-art
          piece={piece}
          size={String(size)}
          speed={String(speed)}
          aria-hidden="true"
          {...(mono ? { mono: '' } : {})}
          {...(still ? { still: '' } : {})}
          {...(look ? { look } : {})}
          {...(contrast !== undefined ? { contrast: String(contrast) } : {})}
        />
      )}
    </div>
  );
}
