import { RAMP } from '../content/silhouettes';

type Props = {
  cols: number;
  rows: number;
  mask: string[];
  /** The words the picture spells, for anyone who cannot see it. */
  label: string;
  className?: string;
};

/**
 * A still glyph picture: a coverage grid printed as characters. No canvas,
 * no animation, no cost. The real words go in the label, so a screen reader
 * hears the name rather than ten thousand punctuation marks.
 *
 * `rows` is not decoration. The `<pre>` sizes its font from `100cqi`, so its
 * height depends on the container's width; Chrome breaks that cycle by giving
 * an inline-size container no intrinsic block size at all, and the element
 * measured zero tall while its own text overflowed on top of whatever came
 * next. Passing the row count lets the CSS state an aspect ratio outright,
 * so the box has a height without having to measure the thing inside it.
 */
export function GlyphText({ cols, rows, mask, label, className }: Props) {
  const text = mask
    .map((line) =>
      Array.from(line, (ch) => RAMP[Math.round((parseInt(ch, 16) / 15) * (RAMP.length - 1))]).join(''),
    )
    .join('\n');

  return (
    <div
      className={`glyphtext ${className ?? ''}`}
      style={{ '--cols': cols, '--rows': rows } as React.CSSProperties}
      role="img"
      aria-label={label}
    >
      <pre aria-hidden="true">{text}</pre>
    </div>
  );
}
