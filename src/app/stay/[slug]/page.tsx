import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { houses } from "@/content/houses";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";

// Unlisted slugs wait for the full render instead of streaming the shell, so notFound() sends a real 404
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return houses.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stay/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const house = houses.find((h) => h.slug === slug);
  if (!house) return {};
  return {
    title: `${house.name} — ${house.tagline}`,
    description: house.summary,
    openGraph: { images: [{ url: house.hero.src, width: house.hero.width, height: house.hero.height, alt: house.hero.alt }] },
  };
}

const categoryLabel = { villa: "Villa", bungalow: "Bungalow", "pool-villa": "Private Pool Villa" } as const;

export default async function HousePage({ params }: PageProps<"/stay/[slug]">) {
  const { slug } = await params;
  const i = houses.findIndex((h) => h.slug === slug);
  if (i < 0) notFound();
  const house = houses[i];
  const next = houses[(i + 1) % houses.length];
  const photos = house.gallery.filter((g) => g.src !== house.hero.src);

  return (
    <>
      <PageHero
        title={house.name}
        line={house.tagline}
        image={house.hero}
        aside={<p className="label rounded-full border border-ivory/30 px-5 py-3 text-ivory/90">{categoryLabel[house.category]}</p>}
      >
        <Button href={site.bookingUrl} size="lg">Book {house.name}</Button>
        <Button href="#gallery" variant="ghost-light" size="lg" icon={false}>Photos</Button>
      </PageHero>

      <section className="container-x grid gap-10 section-y md:grid-cols-12">
        <div className="md:col-span-7">
          <SplitReveal as="p" className="font-display text-lead leading-snug font-light md:text-[clamp(1.75rem,2.8vw,2.75rem)] md:leading-[1.15]">
            {house.summary}
          </SplitReveal>
        </div>
        <Reveal group as="dl" className="self-end border-t border-ink/15 md:col-span-4 md:col-start-9">
          {house.facts.map((f) => (
            <div key={f.label} data-reveal className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-4">
              <dt className="label text-gold-deep">{f.label}</dt>
              <dd className="text-right text-xl">{f.value}</dd>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Four per row on desktop keeps every house's photos within one screen */}
      <section id="gallery" className="container-x">
        <Gallery images={photos} columns={[3, 4]} />
      </section>

      <section className="container-x grid gap-5 section-y md:grid-cols-12 md:gap-8">
        <SplitReveal className="font-display text-title leading-none font-light md:col-span-4">In your house</SplitReveal>
        <Reveal group as="ul" className="grid grid-cols-2 gap-x-4 max-sm:text-base sm:gap-x-8 md:col-span-8 lg:grid-cols-3">
          {house.amenities.map((a) => (
            <li key={a} data-reveal className="flex items-center gap-2 border-b border-ink/10 py-2 leading-snug sm:gap-3 sm:py-2.5">
              <Check className="size-4 shrink-0 text-gold-deep" strokeWidth={2} aria-hidden />
              {a}
            </li>
          ))}
        </Reveal>
      </section>

      <Link href={`/stay/${next.slug}`} prefetch className="group relative block h-[60svh] min-h-[22rem] overflow-hidden bg-jungle text-ivory">
        <Image src={next.hero.src} alt="" fill sizes="(min-width: 768px) 100vw, 300vw" className="object-cover opacity-70 transition-all duration-[1.4s] ease-out-expo group-hover:scale-105 group-hover:opacity-90" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-jungle/80 to-transparent" />
        <div className="relative container-x flex h-full flex-col justify-end pb-10">
          <span className="label text-ivory/70">Next house</span>
          <span className="font-display text-mega leading-[0.8] font-extralight tracking-[-0.03em] transition-colors duration-500 group-hover:text-sun">
            {next.name}
          </span>
        </div>
      </Link>
    </>
  );
}
