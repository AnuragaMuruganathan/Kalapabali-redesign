import type { Metadata } from "next";
import Link from "next/link";
import { houses, houseCategories } from "@/content/houses";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { HouseCard } from "@/components/ui/HouseCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Media } from "@/components/motion/Media";

export const metadata: Metadata = {
  title: "Stay — Villas, Bungalows & Private Pool Villa",
  description: "Nine antique teak houses in a Canggu jungle garden: three villas, five bungalows and Moksa, the private pool villa.",
};

export default function StayPage() {
  const villas = houses.filter((h) => h.category === "villa");
  const bungalows = houses.filter((h) => h.category === "bungalow");
  const moksa = houses.find((h) => h.category === "pool-villa")!;
  const blurb = Object.fromEntries(houseCategories.map((c) => [c.key, c.blurb]));

  return (
    <>
      <PageHero
        title="Nine houses, one jungle"
        line="Antique Javanese teak, white-washed walls and open-air baths."
        image={{ src: "/images/home/samsara.webp", alt: "Samsara bedroom glowing under carved teak beams" }}
      >
        <Button href={site.bookingUrl} size="lg">Check availability</Button>
      </PageHero>

      <nav aria-label="House types" className="border-b border-ink/10 bg-ivory">
        <ul className="container-x flex flex-wrap gap-1 py-3">
          {[
            { id: "villas", label: `Villas ${villas.length}` },
            { id: "pool-villa", label: "Pool villa 1" },
            { id: "bungalows", label: `Bungalows ${bungalows.length}` },
          ].map((c) => (
            <li key={c.id}>
              <Link href={`#${c.id}`} className="label inline-flex h-11 items-center rounded-full border border-ink/15 px-5 whitespace-nowrap text-ink-soft transition-colors hover:border-ink hover:text-ink">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section id="villas" className="container-x section-y">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 md:mb-6">
          <SplitReveal className="font-display text-title leading-none font-light">Villas</SplitReveal>
          <Reveal as="p" className="max-w-sm text-lead leading-snug text-ink-soft">{blurb.villa}</Reveal>
        </div>
        <Reveal group className="max-md:rail md:grid md:grid-cols-3 md:gap-1">
          {villas.map((h) => (
            <div key={h.slug} data-reveal>
              <HouseCard house={h} aspect="aspect-[4/5] md:aspect-[4/3]" />
            </div>
          ))}
        </Reveal>
      </section>

      <section id="pool-villa" className="bg-jungle text-ivory">
        <div className="grid md:grid-cols-12">
          <Media image={moksa.hero} reveal parallax={6} sizes="(min-width: 768px) 80vw, 130vw" className="aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[min(42rem,calc(100svh-var(--header-h)))]" />
          <div className="flex flex-col justify-center gap-5 px-4 py-8 md:col-span-5 md:px-12 md:py-10 xl:px-16">
            <SplitReveal className="font-display text-display leading-[0.9] font-light text-sun">{moksa.name}</SplitReveal>
            <Reveal as="p" className="text-lead leading-snug">{moksa.tagline}</Reveal>
            <Reveal as="p" className="text-ivory/75">{moksa.summary}</Reveal>
            <Reveal className="flex flex-wrap gap-1">
              <Button href={`/stay/${moksa.slug}`} variant="light">Explore Moksa</Button>
              <Button href={site.bookingUrl} variant="ghost-light">Book</Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="bungalows" className="container-x section-y">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 md:mb-6">
          <SplitReveal className="font-display text-title leading-none font-light">Bungalows</SplitReveal>
          <Reveal as="p" className="max-w-sm text-lead leading-snug text-ink-soft">{blurb.bungalow}</Reveal>
        </div>
        {/* One row of five on desktop so the whole set fits one screen */}
        <Reveal group className="max-md:rail md:grid md:grid-cols-3 md:gap-1 lg:grid-cols-5">
          {bungalows.map((h) => (
            <div key={h.slug} data-reveal>
              <HouseCard house={h} aspect="aspect-[4/5] lg:aspect-auto lg:h-[clamp(14rem,42svh,21rem)]" />
            </div>
          ))}
        </Reveal>
      </section>
    </>
  );
}
