import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { packages } from "@/content/packages";
import { PageHero } from "@/components/ui/PageHero";
import { fromPrice } from "@/components/ui/PackageCard";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Packages — Yoga, Surf, Honeymoon & Balinese Ritual",
  description: "Stay packages at Kalapa Canggu: yoga retreats, surf weeks, honeymoons, family stays and Balinese purification rituals.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        title="Stay longer, live slower"
        line="Five ways to shape your days at Kalapa."
        image={{ src: "/images/stay/moksa/moksa-kalapa-resort.webp", alt: "Garden bathtub and teak vanity in the Moksa pool villa" }}
      />

      {/* All five side by side on desktop, a swipe row on phones: the set reads in one screen */}
      <section className="container-x section-y">
        <Reveal group className="max-md:rail md:grid md:grid-cols-3 md:gap-x-3 md:gap-y-8 lg:grid-cols-5">
          {packages.map((p, i) => {
            const from = fromPrice(p);
            return (
              <Link key={p.slug} href={`/packages/${p.slug}`} prefetch data-reveal className="group flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden bg-sand md:max-lg:aspect-[4/3]">
                  <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 768px) 60vw, 170vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                  <span className="absolute top-3 left-4 font-display text-4xl font-extralight text-ivory/90">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-3 font-display text-4xl leading-none font-light transition-colors group-hover:text-gold-deep">
                  {p.name.replace(" Package", "")}
                </h2>
                <p className="mt-2 leading-snug text-ink-soft">{p.tagline}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                  <p className="leading-tight">
                    <span className="block text-sm text-ink-soft">{p.options.map((o) => o.title).join(" · ")}</span>
                    {from && <span className="text-lg">From {from}</span>}
                  </p>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/20 transition-all duration-500 group-hover:border-gold group-hover:bg-gold">
                    <ArrowUpRight className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </Reveal>
      </section>
    </>
  );
}
