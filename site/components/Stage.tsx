import type { Content } from "@/lib/content";
import { House } from "./House";
import { OffersChart } from "./OffersChart";
import { Highlight, PlanBase, PlanNotes } from "./Plan";

const FLAT = "hero problem concrete steel blocks stone total";

/** The single drawing that stays on screen for the whole story. The text next to it says the same, so it is hidden from screen readers. */
export function Stage({ t }: { t: Content }) {
  return (
    <div className="stage" aria-hidden="true">
      <svg viewBox="0 0 800 640" focusable="false">
        <g data-scenes={`${FLAT} build end`}>
          <g data-plan>
            <PlanBase />
          </g>
        </g>
        <g data-scenes="steel total"><Highlight part="steel" /></g>
        <g data-scenes="concrete total"><Highlight part="concrete" /></g>
        <g data-scenes="blocks total"><Highlight part="blocks" /></g>
        <g data-scenes="stone total"><Highlight part="stone" /></g>
        <g data-scenes="hero problem concrete blocks stone"><PlanNotes t={t} /></g>
        <g data-scenes="offers"><OffersChart t={t} /></g>
        <g data-house><House /></g>
      </svg>
    </div>
  );
}
