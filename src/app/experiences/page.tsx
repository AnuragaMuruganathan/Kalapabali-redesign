import type { Metadata } from "next";
import Image from "next/image";
import { TreePine, Waves, Baby, UtensilsCrossed, Wifi, Plane, Bus, Flower2, Compass, type LucideIcon } from "lucide-react";
import { activities, services } from "@/content/experiences";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Experiences — Cooking, Healing, Surfing & More",
  description: "Balinese cooking and herbal classes, healing therapies, surf lessons, private BBQs and family bike rides from Kalapa, Canggu.",
};

const icons: Record<string, LucideIcon> = { TreePine, Waves, Baby, UtensilsCrossed, Wifi, Plane, Bus, Flower2, Compass };

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        title="Days at Kalapa"
        line="Cook, heal, surf — and slow down in between."
        image={{ src: "/images/home/dscf5721-e1565408465674.webp", alt: "Smiling therapist holding a bowl of Balinese boreh" }}
      >
        <Button href={site.whatsapp.href} size="lg">Plan your days</Button>
      </PageHero>

      <section className="container-x section-y">
        <SectionHead title="Experiences" aside="Arranged by our team, on site or nearby." />
        {/* Two rows: of six on desktop, swiped sideways on phones */}
        <Reveal
          group
          className="grid gap-x-1 gap-y-4 max-md:-mx-4 max-md:auto-cols-[44%] max-md:grid-flow-col max-md:grid-rows-2 max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:scroll-px-4 max-md:px-4 max-md:[scrollbar-width:none] md:grid-cols-4 lg:grid-cols-6"
        >
          {activities.map((a) => (
            <figure key={a.name} data-reveal className="group min-w-0 snap-start">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto lg:h-[clamp(6.5rem,17svh,10rem)]">
                <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width: 1024px) 60vw, (min-width: 640px) 80vw, 120vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
              </div>
              <figcaption className="mt-2 leading-tight">
                <span className="block text-xl">{a.name}</span>
                {a.note && <span className="text-ink-soft">{a.note}</span>}
              </figcaption>
            </figure>
          ))}
          <div data-reveal className="flex min-w-0 snap-start flex-col justify-between gap-4 bg-jungle p-5 text-ivory max-md:row-span-2">
            <p className="font-display text-2xl leading-tight font-light">
              Something else in mind? <span className="text-sun">Just ask.</span>
            </p>
            <Button href={site.whatsapp.href} variant="gold" className="self-start">WhatsApp</Button>
          </div>
        </Reveal>
      </section>

      <section className="grain bg-teak text-ivory">
        <div className="container-x section-y">
          <SectionHead title={<>Resort <span className="text-sun">services</span></>} />
          <Reveal group as="ul" className="grid grid-cols-2 gap-x-4 border-t border-ivory/15 sm:grid-cols-3">
            {services.map((s) => {
              const Icon = icons[s.icon] ?? Compass;
              return (
                <li key={s.name} data-reveal className="flex items-center gap-3 border-b border-ivory/15 py-3 sm:gap-4 sm:py-5 sm:pr-6">
                  <Icon className="size-6 shrink-0 text-sun sm:size-7" strokeWidth={1.1} aria-hidden />
                  <span className="leading-snug sm:text-xl">{s.name}</span>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>
    </>
  );
}
