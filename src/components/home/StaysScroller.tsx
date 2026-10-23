"use client";

import { useRef } from "react";
import { houses } from "@/content/houses";
import { gsap, useGSAP } from "@/lib/gsap";
import { HouseCard } from "@/components/ui/HouseCard";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TextLink } from "@/components/ui/Button";

/** Pinned horizontal run through all nine houses on desktop; native swipe on touch. */
export function StaysScroller() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - el.clientWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            // Pin just below the fixed header, never under it
            start: () => `top ${document.querySelector("header")?.offsetHeight ?? 0}px`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-hidden bg-jungle py-8 text-ivory md:py-10 lg:flex lg:h-view lg:flex-col lg:justify-center lg:py-0">
      <div className="container-x mb-5 flex flex-wrap items-end justify-between gap-4 lg:mb-6">
        <SplitReveal className="font-display text-title leading-none font-light">
          Nine houses, <span className="text-sun">one jungle.</span>
        </SplitReveal>
        <TextLink href="/stay" light>All houses</TextLink>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-1 overflow-x-auto px-4 [scrollbar-width:none] md:px-10 lg:motion-safe:snap-none lg:motion-safe:overflow-visible lg:motion-reduce:pb-4 lg:motion-reduce:[scrollbar-width:thin] xl:px-14"
      >
        {houses.map((h) => (
          <HouseCard
            key={h.slug}
            house={h}
            tone="dark"
            aspect="aspect-[4/5] lg:aspect-auto lg:h-[calc(100svh-var(--header-h)-15rem)]"
            sizes="(min-width: 1024px) 90vw, (min-width: 640px) 140vw, 240vw"
            className="w-[80vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[26vw]"
          />
        ))}
      </div>
    </section>
  );
}
