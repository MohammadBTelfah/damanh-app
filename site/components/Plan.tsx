import type { Content } from "@/lib/content";
import { COLS_X, COLS_Y, D, DOORS, F, ROOM_LABELS, W, WALLS, fx, fy } from "@/lib/house";

const OUT = 6; // outer wall thickness in drawing units
const IN = 3;

/** One wall as a bar that grows from its start, so drawing the plan only ever scales. */
function Bar({ x1, y1, x2, y2, t, i }: { x1: number; y1: number; x2: number; y2: number; t: number; i: number }) {
  const flat = y1 === y2;
  return (
    <rect
      className={`bar ${flat ? "bar-x" : "bar-y"} d${i}`}
      x={flat ? fx(x1) - t / 2 : fx(x1) - t / 2}
      y={flat ? fy(y1) - t / 2 : fy(y1) - t / 2}
      width={flat ? (x2 - x1) * F + t : t}
      height={flat ? t : (y2 - y1) * F + t}
    />
  );
}

const OUTER: [number, number, number, number][] = [[0, 0, W, 0], [W, 0, W, D], [0, D, W, D], [0, 0, 0, D]];

/** Every scene a group belongs to is listed in data-scenes; components/Story.tsx fades them. */
export function PlanBase() {
  return (
    <g className="walls">
      {OUTER.map((w, i) => <Bar key={i} x1={w[0]} y1={w[1]} x2={w[2]} y2={w[3]} t={OUT} i={i} />)}
      {WALLS.map((w, i) => <Bar key={i} x1={w[0]} y1={w[1]} x2={w[2]} y2={w[3]} t={IN} i={4 + Math.floor(i / 3)} />)}
    </g>
  );
}

export function PlanNotes({ t }: { t: Content }) {
  const yd = fy(D) + 40;
  const xd = fx(W) + 40;
  return (
    <g className="notes">
      <g className="thin">
        {DOORS.map(([x, y, r, sx, sy]) => (
          <path key={`${x}-${y}`} d={`M${fx(x)} ${fy(y)}V${fy(y + r * sy)}A${r * F} ${r * F} 0 0 ${sx * sy < 0 ? 1 : 0} ${fx(x + r * sx)} ${fy(y)}`} />
        ))}
        <path d={`M${fx(0)} ${yd}H${fx(W)}M${fx(0)} ${yd - 6}v12M${fx(W)} ${yd - 6}v12`} />
        <path d={`M${xd} ${fy(0)}V${fy(D)}M${xd - 6} ${fy(0)}h12M${xd - 6} ${fy(D)}h12`} />
      </g>
      <text className="dim" x={fx(W / 2)} y={yd + 32}>20.00</text>
      <text className="dim" transform={`translate(${xd + 32} ${fy(D / 2)}) rotate(-90)`}>12.00</text>
      {ROOM_LABELS.map(([x, y], i) => <text key={i} className="room" x={fx(x)} y={fy(y) + 5}>{t.plan.rooms[i]}</text>)}
    </g>
  );
}

/** What each quantity refers to, lit on the same plan. */
export function Highlight({ part }: { part: "concrete" | "steel" | "blocks" | "stone" }) {
  if (part === "concrete")
    return (
      <g className="lit">
        {COLS_Y.flatMap((y) => COLS_X.map((x) => <rect key={`${x}-${y}`} x={fx(x) - 10} y={fy(y) - 10} width={20} height={20} />))}
      </g>
    );
  if (part === "steel") {
    const xs = Array.from({ length: 39 }, (_, i) => (i + 1) * 0.5);
    const ys = Array.from({ length: 23 }, (_, i) => (i + 1) * 0.5);
    return (
      <path
        className="mesh"
        d={xs.map((x) => `M${fx(x)} ${fy(0)}V${fy(D)}`).join("") + ys.map((y) => `M${fx(0)} ${fy(y)}H${fx(W)}`).join("")}
      />
    );
  }
  if (part === "blocks")
    return (
      <g className="lit">
        {WALLS.map(([x1, y1, x2, y2], i) => (
          <rect key={i} x={fx(x1) - 5} y={fy(y1) - 5} width={(x2 - x1) * F + 10} height={(y2 - y1) * F + 10} />
        ))}
      </g>
    );
  return <rect className="ring" x={fx(0) - 11} y={fy(0) - 11} width={W * F + 22} height={D * F + 22} />;
}

export function PlanFigure({ t, lit, className }: { t: Content; lit?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 800 640" role="img" aria-label={t.plan.label} className={className}>
      <PlanBase />
      {lit && <><Highlight part="concrete" /><Highlight part="blocks" /><Highlight part="stone" /></>}
      <PlanNotes t={t} />
    </svg>
  );
}
