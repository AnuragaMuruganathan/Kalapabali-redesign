import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { packages } from "@/content/packages";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PackageCard, fromPrice } from "@/components/ui/PackageCard";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";

// Unlisted slugs wait for the full render instead of streaming the shell, so notFound() sends a real 404
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  if (!p) notFound();
  const from = fromPrice(p);
  const others = packages.filter((x) => x.slug !== p.slug);

  return (
    <>
      <section className="grain bg-jungle text-ivory">
        <div className="container-x grid min-h-view gap-6 py-8 md:grid-cols-12 md:items-end md:gap-10 md:py-12">
          <div className="md:col-span-7">
            <SplitReveal as="h1" immediate delay={0.2} className="font-display text-display leading-[0.88] font-light">
              {p.name}
            </SplitReveal>
            <Reveal delay={0.5} start="top 100%" as="p" className="mt-5 max-w-xl text-lead leading-snug text-ivory/85">
              {p.tagline}
            </Reveal>
            {from && (
              <Reveal delay={0.6} start="top 100%" as="p" className="mt-5 text-ivory/70 md:mt-8">
                From <span className="text-3xl text-sun">{from}</span>
              </Reveal>
            )}
            <Reveal delay={0.7} start="top 100%" className="mt-5 flex flex-wrap gap-1 md:mt-8">
              <Button href={site.whatsapp.href} size="lg">Enquire</Button>
              <Button href={site.bookingUrl} variant="ghost-light" size="lg">Book a room</Button>
            </Reveal>
          </div>
          {/* Height-capped so the cover never pushes the hero past one screen */}
          <Reveal delay={0.3} start="top 100%" className="relative aspect-[16/10] w-full overflow-hidden md:col-span-5 md:aspect-[353/407] md:h-[min(32rem,calc(100svh-var(--header-h)-6rem))] md:w-auto md:justify-self-end">
            <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 768px) 80vw, 250vw" preload className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHead title="What's included" />
        <div className="max-md:rail max-md:[--rail-w:86%] md:grid md:grid-cols-2 md:gap-3">
          {p.options.map((o) => (
            <Reveal key={o.title} className="bg-paper p-5 md:p-7">
              <h3 className="font-display text-4xl leading-none font-light text-gold-deep">{o.title}</h3>
              <ul className="mt-3">
                {o.includes.map((it) => (
                  <li key={it} className="flex gap-3 border-b border-ink/10 py-2 leading-snug last:border-0">
                    <Check className="mt-1 size-4 shrink-0 text-gold-deep" strokeWidth={2} aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {p.prices && (
        <section className="container-x pb-8 md:pb-10">
          <SectionHead title="Prices" aside={`In ${p.prices.currency}, per package.`} />
          <Reveal className="overflow-x-auto" data-lenis-prevent>
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/30">
                  {p.prices.columns.map((c) => (
                    <th key={c} scope="col" className="label py-4 pr-4 font-medium text-gold-deep">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.prices.rows.map((r) => (
                  <tr key={r[0]} className="border-b border-ink/10">
                    {r.map((cell, ci) =>
                      ci === 0 ? (
                        <th key={ci} scope="row" className="py-4 pr-4 text-xl font-normal">{cell}</th>
                      ) : (
                        <td key={ci} className="py-4 pr-4 tabular-nums">{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          {p.notes && (
            <ul className="mt-6 space-y-1 text-ink-soft">
              {p.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="bg-paper">
        <div className="container-x section-y">
          <SectionHead title="Other packages" />
          <Reveal group className="max-md:rail max-md:[--rail-w:62%] md:grid md:grid-cols-4 md:gap-1">
            {others.map((o) => (
              <div key={o.slug} data-reveal>
                <PackageCard pkg={o} />
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
