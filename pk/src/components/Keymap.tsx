import { useEffect, useRef, useState } from 'react';

const KEYS: { key: string; does: string }[] = [
  { key: '~', does: 'open the shell' },
  { key: '/', does: 'jump to the filter on the index' },
  { key: '?', does: 'this sheet' },
  { key: '← →', does: 'move through the window scenes' },
  { key: 'esc', does: 'close whatever is open' },
];

/**
 * The shortcuts, on `?`. The site grew keys one plate at a time and none of
 * them announced themselves; this is the convention people already reach for.
 *
 * Focus goes into the dialog and comes back to whatever opened it, and Escape
 * closes. The sheet is not a route, so it leaves no history behind.
 */
export function Keymap() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        return;
      }
      // Shift and slash reports '?' on most layouts but not all of them.
      const asked = e.key === '?' || (e.key === '/' && e.shiftKey);
      if (!asked || open || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest('input, textarea, [contenteditable]')) return;
      e.preventDefault();
      opener.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open) box.current?.focus();
    else (opener.current as HTMLElement | null)?.focus?.();
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="keys"
      onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
    >
      <div
        ref={box}
        className="keys__box"
        role="dialog"
        aria-modal="true"
        aria-label="Keyboard shortcuts"
        tabIndex={-1}
      >
        <h2 className="keys__title">keyboard</h2>
        <dl className="keys__list">
          {KEYS.map((k) => (
            <div key={k.key} className="keys__row">
              <dt><kbd>{k.key}</kbd></dt>
              <dd className="mono">{k.does}</dd>
            </div>
          ))}
        </dl>
        <button type="button" className="mono keys__close" onClick={() => setOpen(false)}>
          close
        </button>
      </div>
    </div>
  );
}
