"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useRef, type ReactNode } from "react";
import { I, F, ISO_CY } from "@/lib/house";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Scroll story. Moves only transform and opacity, and does nothing at all under reduced motion. */
export function Story({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);

        const lenis = new Lenis({ autoRaf: false, anchors: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const groups = q("[data-scenes]") as unknown as SVGGElement[];
        const show = (scene: string) =>
          groups.forEach((g) =>
            gsap.to(g, {
              opacity: g.dataset.scenes!.split(" ").includes(scene) ? 1 : 0,
              duration: 0.45,
              ease: "power2.out",
              overwrite: "auto",
            }),
          );
        q("[data-scene]").forEach((el) => {
          const scene = (el as HTMLElement).dataset.scene!;
          ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            end: "bottom 62%",
            onEnter: () => show(scene),
            onEnterBack: () => show(scene),
          });
        });

        // The flat plan tips over into the isometric view the house is built on
        gsap.to(q("[data-plan]"), {
          rotation: 30,
          skewX: -30,
          scaleX: I / F,
          scaleY: (I / F) * Math.cos(Math.PI / 6),
          y: ISO_CY - 300,
          svgOrigin: "400 300",
          ease: "power1.inOut",
          scrollTrigger: { trigger: q("[data-scene=build]")[0], start: "top 62%", end: "top 5%", scrub: 0.5 },
        });

        q("[data-build]").forEach((el) => {
          const pieces = q(`[data-house] [data-stage="${(el as HTMLElement).dataset.build}"] [data-piece]`);
          gsap.fromTo(
            pieces,
            { opacity: 0, y: -46 },
            {
              opacity: 1,
              y: 0,
              ease: "power2.out",
              stagger: 0.6,
              scrollTrigger: { trigger: el, start: "top 70%", end: "top 25%", scrub: 0.5 },
            },
          );
        });

        return () => {
          gsap.ticker.remove(tick);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.destroy();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
