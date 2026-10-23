import type { Metadata } from "next";
import { rasa } from "@/content/rasa";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Media } from "@/components/motion/Media";

export const metadata: Metadata = {
  title: "Rasa Restaurant — Modern Asian Dining in Canggu",
  description: rasa.summary,
};

const plates = [
  { src: "/images/home/dsc5663-as-smart-object-1.webp", alt: "Steamed bao on a banana leaf" },
  { src: "/images/home/dsc5647-as-smart-object-1.webp", alt: "Grilled vegetables and dips on a long plate" },
  { src: "/images/home/dsc5622-as-smart-object-1.webp", alt: "Iced lemongrass coolers served at the bar" },
];

export default function RasaPage() {
  return (
    <>
      <PageHero
        title="Rasa"
        line={rasa.tagline}
        image={{ src: "/images/home/kalapa-bali3.webp", alt: "Rasa's teak Joglo pavilion lit at dusk" }}
        aside={
          <dl className="grid grid-cols-2 gap-6 text-ivory">
            <div>
              <dt className="label text-ivory/60">Open daily</dt>
              <dd className="text-2xl">{rasa.hours}</dd>
            </div>
            <div>
              <dt className="label text-ivory/60">Kitchen</dt>
              <dd className="text-2xl">Modern Asian</dd>
            </div>
          </dl>
        }
      >
        <Button href="#menu" size="lg">See the menu</Button>
      </PageHero>

      <section className="container-x grid gap-10 section-y md:grid-cols-12">
        <SplitReveal as="p" className="font-display text-[clamp(1.75rem,3vw,3rem)] leading-[1.12] font-light md:col-span-7">
          {rasa.summary}
        </SplitReveal>
        <Reveal group as="ul" className="self-end border-t border-ink/15 md:col-span-4 md:col-start-9">
          {[rasa.cuisine, "Vegetarian & vegan menus", rasa.afternoonTea].map((t) => (
            <li key={t} data-reveal className="border-b border-ink/15 py-4 text-lg">{t}</li>
          ))}
        </Reveal>
      </section>

      <section className="grid grid-cols-1 gap-1 md:grid-cols-3">
        {plates.map((p) => (
          <Media key={p.src} image={p} reveal parallax={5} sizes="(min-width: 768px) 60vw, 110vw" className="aspect-[1000/480] md:aspect-[4/3]" />
        ))}
      </section>

      <section className="container-x py-8 md:py-10">
        <Gallery images={rasa.gallery} columns={[2, 4]} />
      </section>

      {/* Title and actions beside the pages, so the whole menu reads in one screen */}
      <section id="menu" className="bg-paper">
        <div className="container-x grid gap-5 section-y md:grid-cols-12 md:items-end md:gap-10">
          <div className="flex flex-col gap-4 md:col-span-4">
            <SplitReveal className="font-display text-title leading-[0.92] font-light">The menu</SplitReveal>
            <Reveal as="p" className="max-w-md text-lead leading-snug text-ink-soft">{rasa.menuNote}</Reveal>
            <Reveal className="flex flex-wrap gap-1 max-md:order-last">
              <Button href={site.whatsapp.href} variant="dark">Reserve a table</Button>
              <Button href={site.phone.href} variant="ghost-dark" icon={false}>{site.phone.label}</Button>
            </Reveal>
          </div>
          <Gallery images={rasa.menuPages} layout="pages" cols="max-md:rail max-md:[--rail-w:44%] md:grid-cols-5" className="md:col-span-8" />
        </div>
      </section>
    </>
  );
}
