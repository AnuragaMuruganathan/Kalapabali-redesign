import type { Metadata } from "next";
import { Sunrise, Coffee, Flower } from "lucide-react";
import { rituals, site } from "@/content/site";
import { yogaClasses, yogaTimes } from "@/content/yoga";
import { activities } from "@/content/experiences";
import { packages } from "@/content/packages";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Media } from "@/components/motion/Media";

export const metadata: Metadata = {
  title: "Yoga — Complimentary Morning Classes in Canggu",
  description: `Complimentary yoga every morning at ${yogaTimes.morning}, ${yogaTimes.days}, in Kalapa's teak yoga house. Private yoga and meditation on request.`,
};

const icons = [Sunrise, Coffee, Flower];

export default function YogaPage() {
  const privates = activities.filter((a) => ["Private Yoga", "Private Meditation", "Deep Stretching", "Cakra Balance"].includes(a.name));
  const yogaPkg = packages.find((p) => p.slug === "yoga");

  return (
    <>
      <PageHero
        title="Yoga in the jungle house"
        line={`Complimentary morning class at ${yogaTimes.morning}, ${yogaTimes.days}.`}
        image={{ src: "/images/home/0_1920_740.webp", alt: "Hands resting in a meditation mudra among green leaves" }}
      >
        <Button href={site.bookingUrl} size="lg">Book your stay</Button>
      </PageHero>

      <section className="border-b border-ink/10">
        <Reveal group className="container-x grid divide-y divide-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {rituals.map((r, i) => {
            const Icon = icons[i];
            return (
              <div key={r.title} data-reveal className="flex flex-col gap-2 py-6 md:gap-3 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0">
                <Icon className="size-8 text-gold-deep" strokeWidth={1.1} aria-hidden />
                <h2 className="font-display text-4xl leading-none font-light">{r.title}</h2>
                <p className="text-gold-deep">{r.when}</p>
                <p className="text-ink-soft">{r.line}</p>
              </div>
            );
          })}
        </Reveal>
      </section>

      <section className="grid md:grid-cols-12 md:items-center">
        {/* Phones skip this photo (the hero already shows the yoga house) so the six classes fit one screen */}
        <div className="max-md:hidden md:col-span-5 md:py-10 md:pl-10 xl:col-span-4 xl:pl-14">
          <Media
            image={{ src: "/images/home/yoga.webp", alt: "Guests practising on mats in the teak yoga house" }}
            reveal
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/3] max-h-[calc(100svh-var(--header-h)-5rem)] w-full"
          />
        </div>
        <div className="px-4 py-8 md:col-span-7 md:px-10 md:py-10 xl:col-span-8 xl:px-14">
          <SectionHead title="Six ways to flow" />
          <Reveal group as="ul" className="border-t border-ink/15">
            {yogaClasses.map((c) => (
              <li key={c.name} data-reveal className="grid gap-0.5 border-b border-ink/15 py-2.5 leading-snug sm:grid-cols-[12rem_1fr] sm:gap-6 sm:py-3">
                <span className="text-xl leading-tight">{c.name}</span>
                <span className="text-ink-soft max-sm:text-base">{c.note}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="grain bg-jungle text-ivory">
        <div className="container-x section-y">
          <SectionHead
            title={
              <>
                Private <span className="text-sun">practice</span>
              </>
            }
            aside={<span className="text-ivory/75">One-to-one yoga, meditation and stretching, arranged around your day.</span>}
          />
          <Reveal group as="ul" className="grid border-t border-ivory/15 sm:grid-cols-2 sm:gap-x-10">
            {privates.map((a) => (
              <li key={a.name} data-reveal className="flex items-baseline justify-between gap-4 border-b border-ivory/15 py-4">
                <span className="text-xl">{a.name}</span>
                {a.note && <span className="text-ivory/60">{a.note}</span>}
              </li>
            ))}
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap gap-1">
            <Button href={site.whatsapp.href} variant="gold">Arrange a session</Button>
            {yogaPkg && (
              <Button href={`/packages/${yogaPkg.slug}`} variant="ghost-light">Yoga package</Button>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
