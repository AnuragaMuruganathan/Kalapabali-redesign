import type { ReactNode } from "react";
import { Media } from "@/components/motion/Media";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import type { Img } from "@/content/types";

type Props = {
  title: string;
  line?: string;
  image: Pick<Img, "src" | "alt">;
  children?: ReactNode;
  /** Small facts shown bottom-right, e.g. hours */
  aside?: ReactNode;
};

/** Full-bleed opening frame for inner pages: photo, giant title, one line. */
export function PageHero({ title, line, image, children, aside }: Props) {
  return (
    <section className="relative flex min-h-view items-end overflow-hidden bg-jungle text-ivory">
      <Media image={image} parallax={10} preload sizes="(min-width: 768px) 150vw, 300vw" className="absolute! inset-0" quality={85} />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-jungle/90 via-jungle/30 to-jungle/20" />
      <div className="relative container-x grid gap-6 pt-12 pb-10 md:grid-cols-12 md:items-end md:pb-14">
        <div className="md:col-span-8">
          <SplitReveal as="h1" immediate delay={0.2} className="font-display text-display leading-[0.88] font-light tracking-[-0.02em]">
            {title}
          </SplitReveal>
          {line && (
            <Reveal delay={0.6} start="top 100%" className="mt-5 max-w-xl text-lead leading-snug text-ivory/85">
              <p>{line}</p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.8} start="top 100%" className="mt-8 flex flex-wrap gap-1">
              {children}
            </Reveal>
          )}
        </div>
        {aside && (
          <Reveal delay={0.9} start="top 100%" className="justify-self-start md:col-span-4 md:justify-self-end">
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}
