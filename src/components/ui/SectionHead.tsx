import type { ReactNode } from "react";
import clsx from "clsx";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

/** Big section title with an optional one-liner or link on the right. No eyebrow labels by design. */
export function SectionHead({ title, aside, className, size = "title" }: { title: ReactNode; aside?: ReactNode; className?: string; size?: "title" | "display" }) {
  return (
    <div className={clsx("mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-6", className)}>
      <SplitReveal className={clsx("font-display leading-[0.92] font-light", size === "display" ? "text-display" : "text-title")}>{title}</SplitReveal>
      {aside && <Reveal className="max-w-md text-lead leading-snug text-ink-soft">{aside}</Reveal>}
    </div>
  );
}
