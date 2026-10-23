import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Coffee, Sunrise, Flower, BadgeCheck } from "lucide-react";
import { site, rituals } from "@/content/site";
import { rasa } from "@/content/rasa";
import { packages } from "@/content/packages";
import { yogaTimes } from "@/content/yoga";
import { HomeHero } from "@/components/home/HomeHero";
import { StaysScroller } from "@/components/home/StaysScroller";
import { Reviews } from "@/components/home/Reviews";
import { Media } from "@/components/motion/Media";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ScrubText } from "@/components/motion/ScrubText";
import { Button, TextLink } from "@/components/ui/Button";

const ritualIcons = [Sunrise, Coffee, Flower];

const stats = [
  { value: "9", label: "teak houses" },
  { value: "2", label: "garden pools" },
  { value: "4,400", label: "m² of jungle" },
  { value: "10", label: "min to Echo Beach" },
];

/** One door each to dining, yoga and the spa; the details live on their own pages. */
const venues = [
  {
    href: "/rasa",
    title: "Rasa",
    line: rasa.tagline,
    meta: `Open daily ${rasa.hours}`,
    image: { src: "/images/home/kalapa-bali3.webp", alt: "Rasa's teak Joglo pavilion lit at dusk" },
  },
  {
    href: "/yoga",
    title: "Yoga",
    line: "Six styles in the teak yoga house.",
    meta: `Complimentary at ${yogaTimes.morning}, ${yogaTimes.days}`,
    image: { src: "/images/home/yoga.webp", alt: "Guests practising on mats in the teak yoga house" },
  },
  {
    href: "/wellness",
    title: "Sva Spa",
    line: "Balinese healing rituals in teak rooms open to the garden.",
    meta: "Massage, scrubs and Ayurvedic rituals",
    image: { src: "/images/home/dscf5765-e1565408384838.webp", alt: "Therapist giving a Balinese massage in a teak treatment room" },
  },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* Complimentary rituals + rate promise */}
      <section aria-label="Included with every stay" className="border-b border-ink/10 bg-ivory">
        <Reveal group className="container-x grid grid-cols-1 divide-y divide-ink/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {rituals.map((r, i) => {
            const Icon = ritualIcons[i];
            return (
              <div key={r.title} data-reveal className="flex gap-4 py-6 lg:px-6 lg:first:pl-0">
                <Icon className="mt-1 size-6 shrink-0 text-gold-deep" strokeWidth={1.25} aria-hidden />
                <div>
                  <p className="text-xl leading-tight">{r.title}</p>
                  <p className="text-ink-soft">{r.when}</p>
                </div>
              </div>
            );
          })}
          <Link data-reveal href="/rates" className="group flex gap-4 py-6 lg:px-6">
            <BadgeCheck className="mt-1 size-6 shrink-0 text-gold-deep" strokeWidth={1.25} aria-hidden />
            <div>
              <p className="text-xl leading-tight group-hover:text-gold-deep">All complimentary</p>
              <p className="text-ink-soft">Included when you book direct</p>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* Intro statement */}
      <section className="container-x py-8 md:py-10">
        <ScrubText
          className="max-w-5xl font-display text-[clamp(2rem,min(4.2vw,7svh),4.25rem)] leading-[1.06] font-light tracking-[-0.01em]"
          text="Antique Javanese teak houses, two pools and a wild tropical garden, hidden in the rice fields of Canggu."
        />
        <div className="mt-5 grid gap-5 border-t border-ink/15 pt-4 md:mt-6 md:grid-cols-12 md:items-end">
          <Reveal className="flex flex-col items-start gap-5 md:col-span-5">
            <p className="max-w-md text-lg leading-snug text-ink-soft">
              Choose a villa or bungalow tucked into the garden, then let the days drift between the pools, Rasa restaurant, Sva Spa and morning yoga.
            </p>
            <TextLink href="/stay">Explore the stays</TextLink>
          </Reveal>
          <Reveal group as="dl" className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-7">
            {stats.map((s) => (
              <div key={s.label} data-reveal>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-5xl leading-none font-light">{s.value}</span>
                  <span className="text-ink-soft">{s.label}</span>
                </dd>
              </div>
            ))}
          </Reveal>
        </div>
        {/* One short row on every screen, so statement, facts and photos read together */}
        <div className="mt-5 grid grid-cols-3 gap-1 md:mt-6 md:grid-cols-12">
          <Media
            image={{ src: "/images/home/private-pool-5.webp", alt: "Moksa's private pool opening onto the canopy bedroom" }}
            reveal
            parallax={8}
            sizes="(min-width: 768px) 75vw, 130vw"
            className="aspect-square md:col-span-6 md:aspect-auto md:h-[clamp(9rem,24svh,17rem)]"
          />
          <Media image={{ src: "/images/stay/joglo/joglo2.webp", alt: "Frangipani garden between tiled teak roofs" }} reveal parallax={6} sizes="(min-width: 768px) 55vw, 110vw" className="aspect-square md:col-span-3 md:aspect-auto md:h-[clamp(9rem,24svh,17rem)]" />
          <Media image={{ src: "/images/home/shambala-4.webp", alt: "Shambala villa interior with carved teak and white linen" }} reveal parallax={6} sizes="(min-width: 768px) 55vw, 110vw" className="aspect-square md:col-span-3 md:aspect-auto md:h-[clamp(9rem,24svh,17rem)]" />
        </div>
      </section>

      <StaysScroller />

      {/* Dining, yoga, spa */}
      <section className="container-x py-8 md:py-10">
        <SplitReveal className="mb-5 font-display text-title leading-none font-light md:mb-6">
          Eat, move, <span className="text-gold-deep">restore</span>
        </SplitReveal>
        <Reveal group className="max-md:rail max-md:[--rail-w:84%] md:grid md:grid-cols-3 md:gap-1">
          {venues.map((v) => (
            <Link key={v.href} href={v.href} prefetch data-reveal className="group block">
              <div className="relative aspect-[16/9] overflow-hidden bg-sand">
                <Image src={v.image.src} alt={v.image.alt} fill sizes="(min-width: 768px) 80vw, 240vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]" />
              </div>
              <div className="mt-3 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-4xl leading-none font-light transition-colors group-hover:text-gold-deep">{v.title}</h3>
                  <p className="mt-2 text-lg leading-snug">{v.line}</p>
                  <p className="mt-1 text-ink-soft">{v.meta}</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/20 transition-all duration-500 group-hover:border-gold group-hover:bg-gold">
                  <ArrowUpRight className="size-5" strokeWidth={1.5} aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* Packages */}
      <section className="bg-paper">
        <div className="container-x py-8 md:py-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4 md:mb-6">
            <SplitReveal className="font-display text-title leading-none font-light">Stay longer, live slower</SplitReveal>
            <TextLink href="/packages">All packages</TextLink>
          </div>
          <Reveal group className="max-md:rail max-md:[--rail-w:62%] md:grid md:grid-cols-5 md:gap-1">
            {packages.map((p) => (
              <Link key={p.slug} href={`/packages/${p.slug}`} prefetch data-reveal className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-sand md:aspect-[3/2]">
                  <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 768px) 60vw, 150vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105" />
                </div>
                <h3 className="mt-3 text-2xl leading-tight group-hover:text-gold-deep">{p.name.replace(" Package", "")}</h3>
                <p className="text-ink-soft">{p.tagline}</p>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <Reviews />

      {/* Closing CTA */}
      <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-jungle text-ivory">
        <Media image={{ src: "/images/home/kalapa-bali.webp", alt: "Kalapa pool framed by palms" }} parallax={12} sizes="(min-width: 768px) 150vw, 300vw" className="absolute! inset-0" quality={85} />
        <div aria-hidden className="absolute inset-0 bg-jungle/55" />
        <div className="relative container-x py-20 text-center">
          <SplitReveal className="mx-auto max-w-5xl font-display text-display leading-[0.88] font-light">
            Book direct. <span className="text-sun">Best rate, guaranteed.</span>
          </SplitReveal>
          <Reveal as="p" className="mx-auto mt-6 max-w-xl text-lead leading-snug text-ivory/85">
            Afternoon tea, morning yoga and a fruit basket on us.
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap justify-center gap-1">
            <Button href={site.bookingUrl} size="lg">Check availability</Button>
            <Button href="/rates" variant="ghost-light" size="lg" icon={false}>View rates</Button>
          </Reveal>
        </div>
      </section>

      {/* Location */}
      <section className="grid md:grid-cols-12">
        <div className="relative min-h-[14rem] bg-sand md:col-span-7 md:min-h-[min(22rem,50svh)]">
          <iframe
            title="Map to Kalapa Resort, Canggu"
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.6)_sepia(0.25)_contrast(1.05)]"
          />
        </div>
        <div className="flex flex-col justify-center gap-4 bg-ivory px-4 py-8 md:col-span-5 md:px-10 md:py-10 xl:px-14">
          <SplitReveal className="font-display text-title leading-none font-light">Find us in Canggu</SplitReveal>
          <Reveal as="address" className="text-xl leading-snug not-italic">
            {site.address.street}
            <br />
            {site.address.locality} {site.address.postalCode}, {site.address.region}
          </Reveal>
          <Reveal as="p" className="text-ink-soft">Ten minutes to Echo Beach. Airport pick-up on request.</Reveal>
          <Reveal className="flex flex-wrap gap-1">
            <Button href={site.mapsUrl} variant="dark">Get directions</Button>
            <Button href={site.whatsapp.href} variant="ghost-dark" icon={false}>WhatsApp</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
