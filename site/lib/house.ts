// The demo house in metres: x runs along the 20 m side, y along the 12 m side, z up.
export const W = 20;
export const D = 12;
export const VIEW = { w: 800, h: 640 };

// Flat plan: 30 units per metre, centred on (400, 300)
export const F = 30;
export const fx = (x: number) => 400 + (x - W / 2) * F;
export const fy = (y: number) => 300 + (y - D / 2) * F;

/** Interior walls with their door gaps: [x1, y1, x2, y2]. Room layout follows the app's own plan sketch. */
export const WALLS: [number, number, number, number][] = [
  [9, 0, 9, 6.1], [9, 7, 9, 12],
  [0, 7, 4, 7], [5.2, 7, 9, 7],
  [14, 0, 14, 6],
  [9, 6, 11.4, 6], [12.4, 6, 14.5, 6], [15.5, 6, 20, 6],
  [9, 7.6, 10, 7.6], [11, 7.6, 13.6, 7.6], [14.6, 7.6, 16, 7.6],
  [16, 6, 16, 7.6],
  [13, 7.6, 13, 12],
];
/** Door hinges: [x, y, radius, quarter turn drawn as an SVG arc end offset] */
export const DOORS: [number, number, number, number, number][] = [
  [4, 7, 1.2, 1, -1], [11.4, 6, 1, 1, -1], [14.5, 6, 1, 1, -1],
  [10, 7.6, 1, 1, 1], [13.6, 7.6, 1, 1, 1], [9, 6.1, 0.9, -1, 1],
];
export const ROOM_LABELS: [number, number][] = [[4.5, 3.5], [4.5, 9.6], [11.5, 3], [17, 3], [11, 10], [16.6, 10]];
export const COLS_X = [0, 4.5, 9, 14, 20];
export const COLS_Y = [0, 6, 12];

// Isometric view of the same house: 25 units per metre
export const I = 25;
export const ISO_CY = 428;
const C = Math.sqrt(3) / 2;
export type P3 = [number, number, number];
const n = (v: number) => Math.round(v * 10) / 10;
export const iso = ([x, y, z]: P3): [number, number] => {
  const a = x - W / 2;
  const b = y - D / 2;
  return [n(400 + (a - b) * C * I), n(ISO_CY + (a + b) * 0.5 * I - z * I)];
};
export const poly = (...p: P3[]) => p.map((q) => iso(q).join(",")).join(" ");

/** The three visible faces of a box. */
export function box(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) {
  return {
    left: poly([x1, y2, z1], [x2, y2, z1], [x2, y2, z2], [x1, y2, z2]),
    right: poly([x2, y1, z1], [x2, y2, z1], [x2, y2, z2], [x2, y1, z2]),
    top: poly([x1, y1, z2], [x2, y1, z2], [x2, y2, z2], [x1, y2, z2]),
  };
}

export const Z = { slab: 0.5, floor: 3.3, deck: 0.35, parapet: 0.8 };
export const Z1 = Z.slab; // ground floor level
export const Z2 = Z1 + Z.floor + Z.deck; // first floor level
export const Z3 = Z2 + Z.floor + Z.deck; // roof level

/** Openings per floor: [from, to, bottom, top] along the face, in metres above the floor. */
export const OPEN_LEFT: [number, number, number, number][] = [[1.4, 3.2, 1, 2.5], [5.4, 7.2, 1, 2.5], [13.8, 15.6, 1, 2.5], [17, 18.8, 1, 2.5]];
export const OPEN_RIGHT: [number, number, number, number][] = [[1.6, 3.4, 1, 2.5], [8.2, 10, 1, 2.5]];
export const FRONT_DOOR: [number, number, number, number] = [9.9, 11.3, 0, 2.4];
