import { COLS_X, COLS_Y, D, FRONT_DOOR, OPEN_LEFT, OPEN_RIGHT, W, Z, Z1, Z2, Z3, box, poly } from "@/lib/house";

type Tone = "slab" | "frame" | "wall" | "stone" | "tank";

function Box({ at, tone }: { at: [number, number, number, number, number, number]; tone: Tone }) {
  const b = box(...at);
  return (
    <g className={`tone-${tone}`}>
      <polygon className="f-left" points={b.left} />
      <polygon className="f-right" points={b.right} />
      <polygon className="f-top" points={b.top} />
    </g>
  );
}

const S = 0.4; // column side

function Columns({ z }: { z: number }) {
  return COLS_Y.flatMap((y) =>
    COLS_X.map((x) => {
      const x1 = Math.min(x, W - S);
      const y1 = Math.min(y, D - S);
      return <Box key={`${x}-${y}`} at={[x1, y1, z, x1 + S, y1 + S, z + Z.floor]} tone="frame" />;
    }),
  );
}

const onLeft = ([a, b, lo, hi]: number[], z: number) => poly([a, D, z + lo], [b, D, z + lo], [b, D, z + hi], [a, D, z + hi]);
const onRight = ([a, b, lo, hi]: number[], z: number) => poly([W, a, z + lo], [W, b, z + lo], [W, b, z + hi], [W, a, z + hi]);

function Openings({ z, door }: { z: number; door?: boolean }) {
  return (
    <g className="openings">
      {OPEN_LEFT.map((o) => <polygon key={o[0]} points={onLeft(o, z)} />)}
      {OPEN_RIGHT.map((o) => <polygon key={o[0]} points={onRight(o, z)} />)}
      {door ? <polygon points={onLeft(FRONT_DOOR, z)} /> : <polygon points={onLeft([9.6, 11.6, 1, 2.5], z)} />}
    </g>
  );
}

/** Horizontal stone courses, as on Amman's limestone facades. */
function Courses({ from, to }: { from: number; to: number }) {
  const zs: number[] = [];
  for (let z = from + 0.5; z < to - 0.1; z += 0.5) zs.push(z);
  return (
    <g className="courses">
      {zs.map((z) => <polyline key={z} points={poly([0, D, z], [W, D, z], [W, 0, z])} />)}
    </g>
  );
}

const deck = (z: number) => <Box at={[0, 0, z + Z.floor, W, D, z + Z.floor + Z.deck]} tone="slab" />;

/** Four groups, one per payment stage. Each piece is drawn back to front and only moves or fades. */
export function House() {
  return (
    <>
      <g data-stage="1">
        <g data-piece><Box at={[0, 0, 0, W, D, Z.slab]} tone="slab" /></g>
      </g>
      <g data-stage="2">
        <g data-piece><Columns z={Z1} /></g>
        <g data-piece>{deck(Z1)}</g>
        <g data-piece><Columns z={Z2} /></g>
        <g data-piece>{deck(Z2)}</g>
      </g>
      <g data-stage="3">
        <g data-piece>
          <Box at={[0, 0, Z1, W, D, Z2]} tone="wall" />
          <Openings z={Z1} door />
        </g>
        <g data-piece>
          <Box at={[0, 0, Z2, W, D, Z3]} tone="wall" />
          <Openings z={Z2} />
        </g>
      </g>
      <g data-stage="4">
        <g data-piece>
          <Box at={[0, 0, 0, W, D, Z2]} tone="stone" />
          <Courses from={0} to={Z2} />
          <Openings z={Z1} door />
        </g>
        <g data-piece>
          <Box at={[0, 0, Z2, W, D, Z3 + Z.parapet]} tone="stone" />
          <Courses from={Z2} to={Z3 + Z.parapet} />
          <Openings z={Z2} />
          <polygon className="roof" points={poly([0.3, 0.3, Z3 + Z.parapet], [W - 0.3, 0.3, Z3 + Z.parapet], [W - 0.3, D - 0.3, Z3 + Z.parapet], [0.3, D - 0.3, Z3 + Z.parapet])} />
        </g>
        {/* The two water tanks from the estimate */}
        <g data-piece>
          <Box at={[3, 3, Z3 + Z.parapet, 5, 5, Z3 + Z.parapet + 1.6]} tone="tank" />
          <Box at={[6, 3, Z3 + Z.parapet, 8, 5, Z3 + Z.parapet + 1.6]} tone="tank" />
        </g>
      </g>
    </>
  );
}

export function HouseFigure({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 800 640" role="img" aria-label={label} className={className}>
      <House />
    </svg>
  );
}
