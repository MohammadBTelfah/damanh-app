import { ESTIMATE, OFFERS, type Content } from "@/lib/content";

const money = (v: number) => v.toLocaleString("en-US");

/** Three offers drawn as dimension lines from one origin, with the estimate as the line to measure against. */
export function OffersChart({ t }: { t: Content }) {
  const rtl = t.dir === "rtl";
  const at = (v: number) => (rtl ? 760 - (v / 80000) * 700 : 40 + (v / 80000) * 700);
  const x0 = at(0);
  const start = rtl ? "end" : "start";
  const xe = at(ESTIMATE);
  return (
    <g className="offers">
      <path className="estimate" d={`M${xe} 118V520`} />
      <text className="offer-name strong" x={xe} y={62}>{t.offers.estimate}</text>
      <text className="offer-price" x={xe} y={102}>{money(ESTIMATE)}</text>
      {OFFERS.map((v, i) => {
        const y = 220 + i * 126;
        return (
          <g key={v}>
            <text className="offer-name" x={x0} y={y - 24} textAnchor={start}>{t.offers.names[i]}</text>
            <text className="offer-price" x={rtl ? x0 - 215 : x0 + 215} y={y - 24} textAnchor={start}>{money(v)}</text>
            <text className="offer-name dimmed" x={rtl ? x0 - 370 : x0 + 370} y={y - 24} textAnchor={start}>{t.offers.months[i]}</text>
            <path className="measure" d={`M${x0} ${y}H${at(v)}M${x0} ${y - 9}v18M${at(v)} ${y - 9}v18`} />
          </g>
        );
      })}
    </g>
  );
}
