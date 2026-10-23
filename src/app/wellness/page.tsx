import type { Metadata } from "next";
import { spaMenu, spaMenuPages } from "@/content/spa";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { SpaMenu } from "@/components/ui/SpaMenu";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Media } from "@/components/motion/Media";

export const metadata: Metadata = {
  title: "Sva Spa — Balinese Massage & Healing Rituals",
  description: "Balinese massage, body scrubs, facials and Ayurvedic rituals in Kalapa's garden spa, Canggu.",
};

const strip = [
  { src: "/images/home/dscf5785-e1565408409873.webp", alt: "Singing bowl sound healing over a resting guest" },
  { src: "/images/home/dscf5775-e1565408409481.webp", alt: "Warm oil poured for a Shirodhara ritual" },
  { src: "/images/home/dscf5815-e1565408443733.webp", alt: "Feet soaking in a flower bath" },
  { src: "/images/home/dscf5721-e1565408465674.webp", alt: "Therapist holding a bowl of Balinese boreh" },
];

export default function WellnessPage() {
  return (
    <>
      <PageHero
        title="Sva Spa"
        line="Balinese healing rituals in teak rooms open to the garden."
        image={{ src: "/images/home/dscf5807-e1565408785888.webp", alt: "Guest relaxing in a rose-petal bath" }}
      >
        <Button href={site.whatsapp.href} size="lg">Book a treatment</Button>
        <Button href="#menu" variant="ghost-light" size="lg" icon={false}>Treatments</Button>
      </PageHero>

      <section className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {strip.map((s) => (
          <Media key={s.src} image={s} reveal parallax={5} sizes="(min-width: 768px) 55vw, 110vw" className="aspect-[3/4]" />
        ))}
      </section>

      <section id="menu" className="container-x section-y">
        {/* Booking actions share the title row, so the menu below keeps the full screen */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-6">
          <SplitReveal className="font-display text-title leading-[0.92] font-light">Treatments</SplitReveal>
          <Reveal className="flex flex-col gap-3 md:items-end">
            <p className="text-ink-soft">Prices in IDR. Book at reception or message us.</p>
            <div className="flex flex-wrap gap-1">
              <Button href={site.whatsapp.href} variant="dark">WhatsApp</Button>
              <Button href={site.phone.href} variant="ghost-dark" icon={false}>Call</Button>
              <Gallery images={spaMenuPages} layout="trigger" label="Full menu" />
            </div>
          </Reveal>
        </div>
        <Reveal>
          <SpaMenu menu={spaMenu} />
        </Reveal>
      </section>

    </>
  );
}
