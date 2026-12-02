/**
 * The scenes on the window plate. Every one is a piece from the ASCII Magic
 * library (MIT), self-hosted under public/ascii-magic-art, and every one of
 * them is procedural: the fish are placed by the piece each frame, not stored
 * as frames.
 *
 * The notes are descriptions of what is on screen, not claims about the work.
 * Five of the eleven are Indian coast and river scenes, which is not a neutral
 * choice: the person whose site this is lives in Lucknow.
 */

export type Scene = {
  piece: string;
  name: string;
  /** Read aloud in place of the picture. */
  label: string;
  note: string;
  group: 'water' | 'coast' | 'home';
};

export const scenes: Scene[] = [
  {
    piece: 'underwater-reef',
    name: 'reef',
    label: 'A coral reef drawn in characters: fish crossing shafts of light from the surface, bubbles rising.',
    note: 'seven palettes for the fish alone. watch what mono does to it.',
    group: 'water',
  },
  {
    piece: 'goldfish-tank',
    name: 'tank',
    label: 'Goldfish turning in a lit tank, drawn in characters.',
    note: 'a small closed system, which is the easiest kind to model.',
    group: 'water',
  },
  {
    piece: 'koi-pond-ripples',
    name: 'koi',
    label: 'Koi moving under the surface of a pond, with ripples spreading above them.',
    note: 'the ripples are the expensive part, not the fish.',
    group: 'water',
  },
  {
    piece: 'jellyfish',
    name: 'jellyfish',
    label: 'A jellyfish pulsing, its tendrils trailing behind it.',
    note: 'one body, one rhythm. the cheapest scene here.',
    group: 'water',
  },
  {
    piece: 'swimming-whale',
    name: 'whale',
    label: 'A whale crossing the frame slowly, drawn in characters.',
    note: 'scale, when there is nothing beside it for comparison.',
    group: 'water',
  },
  {
    piece: 'ocean-waves',
    name: 'waves',
    label: 'Open ocean, waves moving through the frame.',
    note: 'no subject at all. the whole frame is the thing.',
    group: 'water',
  },
  {
    piece: 'andaman-teal-beach',
    name: 'andaman',
    label: 'A teal shallow sea meeting a pale beach in the Andamans.',
    note: 'teal is the first thing a grey ramp throws away.',
    group: 'coast',
  },
  {
    piece: 'tropical-island',
    name: 'island',
    label: 'A small island with palms, surrounded by water.',
    note: 'palms are hard: thin strokes, and a ramp wants to drop them.',
    group: 'coast',
  },
  {
    piece: 'goa-shack-sunset',
    name: 'goa',
    label: 'A beach shack at sunset in Goa, lights on, sea behind it.',
    note: 'the largest piece here, and it earns it at dusk.',
    group: 'home',
  },
  {
    piece: 'varanasi-morning-boats',
    name: 'varanasi',
    label: 'Boats on the Ganga at Varanasi in the morning, ghats behind them.',
    note: 'morning light on water, which is mostly a problem of gradient.',
    group: 'home',
  },
  {
    piece: 'kerala-backwaters',
    name: 'kerala',
    label: 'The Kerala backwaters: still water, palms along the bank.',
    note: 'stillness is harder to animate convincingly than motion.',
    group: 'home',
  },
];

export const sceneGroups: { id: Scene['group']; name: string }[] = [
  { id: 'water', name: 'under water' },
  { id: 'coast', name: 'the coast' },
  { id: 'home', name: 'closer to home' },
];

export const sceneByPiece = (piece: string) => scenes.find((s) => s.piece === piece);
