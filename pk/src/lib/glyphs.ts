import { RAMP, type Silhouette } from '../content/silhouettes';

/**
 * Glyph weight follows how LIT a cell is, not how much ink the mask holds.
 * The mask is two-tone, so a mask-driven glyph gives one flat weight across
 * the whole figure; a lit-driven one means raising the density visibly
 * thickens the characters as well as warming them. The per-cell noise
 * offset keeps a run of one colour from printing one repeated character.
 */
export function glyphFor(level: number, noise: number): string {
  const spread = noise < 0.33 ? -1 : noise < 0.66 ? 0 : 1;
  const i = Math.round((level / 7) * (RAMP.length - 1)) + spread;
  return RAMP[Math.max(1, Math.min(RAMP.length - 1, i))];
}

/** Coverage characters are 0-f; this reads one back as 0..1. */
export const coverage = (ch: string) => parseInt(ch, 16) / 15;

/**
 * A stable pseudo-random value per cell, 0..1. Deterministic, so a cell
 * keeps its glyph and its resolve threshold across frames and across
 * reloads: no clock, no Math.random, nothing that makes the picture
 * different on a second look.
 */
export function hash(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Flattened per-cell data on one grid shared by every pose. */
export type Cells = {
  cols: number;
  rows: number;
  /** One coverage plane per pose, in the order they were given. */
  planes: Float32Array[];
  /** Stable per-cell noise, 0..1. Spreads glyph weight across a run. */
  noise: Float32Array;
  /** When this cell resolves out of noise, 0..1 of the resolve. */
  threshold: Float32Array;
};

/**
 * Builds one grid that every pose shares.
 *
 * The three silhouettes were each cropped to their own figure, so they have
 * the same 72 columns but different row counts. All three crops start at the
 * top of the hair, which means padding the shorter ones at the bottom lines
 * the heads up: no scaling, no guesswork about anatomy.
 */
export function buildCells(poses: Silhouette[]): Cells {
  const cols = poses[0].cols;
  const rows = Math.max(...poses.map((p) => p.rows));
  const n = cols * rows;

  const threshold = new Float32Array(n);
  const noise = new Float32Array(n);
  const planes = poses.map(() => new Float32Array(n));

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const r = hash(x, y);
      noise[i] = r;
      // Rows resolve roughly top to bottom, with enough jitter to look stirred.
      threshold[i] = Math.min(0.999, (y / rows) * 0.55 + r * 0.45);

      poses.forEach((pose, p) => {
        const line = pose.mask[y];
        planes[p][i] = line && line[x] ? coverage(line[x]) : 0;
      });
    }
  }
  return { cols, rows, planes, noise, threshold };
}

/** Reads the eight ramp colours off the document so tokens stay the one source. */
export function readRamp(el: Element): string[] {
  const cs = getComputedStyle(el);
  return Array.from({ length: 8 }, (_, i) => cs.getPropertyValue(`--glyph-${i}`).trim());
}
