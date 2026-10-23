import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Check } from "lucide-react";
import { rateCards, rateIncludes, policies, bestRate, directPerks } from "@/content/rates";
import { houses } from "@/content/houses";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";

export const metadata: Metadata = {
  title: "Rates & Booking — Best Rate Guaranteed",
  description: `Book direct at Kalapa Canggu from ${site.fromRate}. Best rate guaranteed, no booking fees, complimentary afternoon tea and daily yoga.`,
};

const nameOf = Object.fromEntries(houses.map((h) => [h.slug, h.name]));

export default function RatesPage() {
  return (
    <>
      <PageHero
        title="Rates & booking"
        line={`Book direct from ${site.fromRate} — best rate, guaranteed.`}
        image={{ src: "/images/home/kalapa-bali.webp", alt: "Kalapa pool framed by palms and teak houses" }}
      >
        <Button href={site.bookingUrl} size="lg">Check availability</Button>
      </PageHero>

      <section className="container-x section-y">
        <Reveal group className="max-md:rail max-md:[--rail-w:84%] md:grid md:grid-cols-3 md:gap-1">
          {rateCards.map((r) => (
            <article key={r.name} data-reveal className="flex flex-col bg-paper">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-[clamp(9rem,26svh,16rem)]">
                <Image src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
                <h2 className="font-display text-4xl leading-none font-light">{r.name}</h2>
                <p className="text-ink-soft">
                  {r.houses.map((s, i) => (
                    <span key={s}>
                      <Link href={`/stay/${s}`} className="hit text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-gold">{nameOf[s]}</Link>
                      {i < r.houses.length - 1 && ", "}
                    </span>
                  ))}
                </p>
                {r.from && <p className="text-xl">From {r.from}</p>}
                <div className="mt-auto pt-2">
                  <Button href={site.bookingUrl} variant="dark">See prices</Button>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
        <Reveal as="ul" className="mt-4 flex flex-wrap gap-1" aria-label="Every rate includes">
          {[...rateIncludes, ...directPerks.filter((p) => !/tea|fruit/i.test(p))].map((t) => (
            <li key={t} className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-3.5 py-1.5 text-base md:px-4 md:py-2 md:text-[1.1875rem]">
              <Check className="size-4 text-gold-deep" strokeWidth={2} aria-hidden />
              {t}
            </li>
          ))}
        </Reveal>
      </section>

      <section className="grain bg-jungle text-ivory">
        <div className="container-x grid gap-10 section-y md:grid-cols-12">
          <div className="md:col-span-5">
            <BadgeCheck className="mb-6 size-12 text-sun" strokeWidth={1} aria-hidden />
            <SplitReveal className="font-display text-display leading-[0.88] font-light">
              Best rate, <span className="text-sun">guaranteed.</span>
            </SplitReveal>
          </div>
          <Reveal group as="ul" className="self-end border-t border-ivory/15 md:col-span-6 md:col-start-7">
            {bestRate.map((b) => (
              <li key={b} data-reveal className="border-b border-ivory/15 py-4 text-xl">{b}</li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHead title="Good to know" />
        <Reveal group as="dl" className="border-t border-ink/15 sm:columns-2 sm:gap-x-8 lg:columns-3">
          {policies.map((p) => (
            <div key={p.label} data-reveal className="grid break-inside-avoid grid-cols-[7.5rem_1fr] items-baseline gap-3 border-b border-ink/15 py-2.5 sm:block sm:py-4">
              <dt className="label text-gold-deep max-sm:text-[0.8125rem]">{p.label}</dt>
              <dd className="leading-snug sm:mt-1 sm:text-xl">{p.value}</dd>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  );
}
