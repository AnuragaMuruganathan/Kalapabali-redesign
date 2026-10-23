import type { Metadata } from "next";
import { Gallery } from "@/components/ui/Gallery";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Site Plan",
  description: "Map of Kalapa Resort: houses, pools, Rasa restaurant, yoga house and spa.",
};

export default function SitePlanPage() {
  return (
    <section className="min-h-view bg-jungle section-y text-ivory">
      <div className="container-x mb-5 flex flex-wrap items-end justify-between gap-4 md:mb-6">
        <SplitReveal as="h1" immediate className="font-display text-display leading-[0.88] font-light">
          Site plan
        </SplitReveal>
        <Reveal start="top 100%" className="flex flex-wrap gap-6">
          <TextLink href="/stay" light>The houses</TextLink>
          <TextLink href="/location" light>Directions</TextLink>
        </Reveal>
      </div>
      {/* Width follows the screen height (map is 3:2), so the whole plan shows without scrolling */}
      <div className="container-x">
        <Gallery
          className="mx-auto w-[min(100%,calc((100svh-var(--header-h)-12rem)*1.5))]"
          layout="pages"
          cols="grid-cols-1"
          sizes="100vw"
          images={[{ src: "/images/site-plan/map.webp", width: 1280, height: 853, alt: "Illustrated site plan of Kalapa Resort with houses, pools, restaurant, yoga house and spa" }]}
        />
      </div>
    </section>
  );
}
