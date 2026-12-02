import { RAMP } from '../content/silhouettes';

const WIDTH = 24;

/**
 * A level drawn in the page's own characters rather than as a coloured bar.
 * The filled cells climb the glyph ramp, so a higher claim is literally a
 * heavier character — the same rule the portrait uses.
 */
export function Meter({ level, label }: { level: number; label: string }) {
  const filled = Math.round((level / 100) * WIDTH);
  const cells = Array.from({ length: WIDTH }, (_, i) =>
    i < filled ? RAMP[Math.min(RAMP.length - 1, 4 + Math.round((i / WIDTH) * 5))] : '·',
  ).join('');

  return (
    <span className="meter" role="img" aria-label={`${label}: ${level} out of 100, self-reported`}>
      <span aria-hidden="true" className="meter__cells">{cells}</span>
      <span aria-hidden="true" className="meter__n">{level}</span>
    </span>
  );
}
