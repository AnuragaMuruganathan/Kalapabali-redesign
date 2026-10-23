"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "chars" for the hero wordmark, "words" for headlines */
  by?: "words" | "chars";
  /** Play on mount instead of on scroll */
  immediate?: boolean;
  start?: string;
};

export function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
  by = "words",
  immediate = false,
  start = "top 88%",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1 });
        return;
      }
      let played = false;
      const split = SplitText.create(el, {
        type: by === "chars" ? "chars" : "lines,words",
        mask: by === "chars" ? "chars" : "lines",
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { opacity: 1 });
          const targets = by === "chars" ? self.chars : self.words;
          if (played) return;
          return gsap.from(targets, {
            yPercent: 120,
            duration: by === "chars" ? 1.6 : 1.25,
            stagger: by === "chars" ? 0.06 : 0.035,
            delay,
            onComplete: () => {
              played = true;
            },
            scrollTrigger: immediate ? undefined : { trigger: el, start, once: true },
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
