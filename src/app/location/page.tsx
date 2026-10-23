import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { faqs, aboutBali, aboutCanggu } from "@/content/faq";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";

export const metadata: Metadata = {
  title: "Location — Canggu, Bali",
  description: `Kalapa is at ${site.address.street}, Canggu, Bali — ten minutes from Echo Beach. Directions, contact and FAQ.`,
};

export default function LocationPage() {
  const a = site.address;
  return (
    <>
      <PageHero
        title="Canggu, Bali"
        line="Rice fields, surf breaks and a quiet jungle lane — ten minutes from Echo Beach."
        image={{ src: "/images/stay/tekuklulang/tekuklulang.webp", alt: "Grassy steps up to a teak house among palm trees" }}
      >
        <Button href={site.mapsUrl} size="lg">Get directions</Button>
      </PageHero>

      <section className="grid md:grid-cols-12">
        <div className="relative min-h-[16rem] bg-sand md:col-span-7 md:min-h-[min(38rem,calc(100svh-var(--header-h)))]">
          <iframe
            title="Map to Kalapa Resort, Canggu"
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.6)_sepia(0.25)_contrast(1.05)]"
          />
        </div>
        <div className="flex flex-col justify-center gap-5 bg-paper px-4 py-8 md:col-span-5 md:gap-8 md:px-10 md:py-10 xl:px-14">
          <Reveal as="address" className="font-display text-3xl leading-tight font-light not-italic md:text-4xl">
            {a.street}
            <br />
            {a.locality} {a.postalCode}
            <br />
            {a.region}, {a.country}
          </Reveal>
          <Reveal as="ul" className="space-y-1 text-lg md:space-y-2 md:text-xl">
            <li>
              <a href={site.phone.href} className="hover:text-gold-deep">{site.phone.label}</a>
            </li>
            <li>
              <a href={site.whatsapp.href} target="_blank" rel="noopener" className="hover:text-gold-deep">WhatsApp {site.whatsapp.label}</a>
            </li>
            <li>
              <a href={site.email.href} className="hover:text-gold-deep">{site.email.label}</a>
            </li>
          </Reveal>
          <Reveal className="flex flex-wrap gap-1">
            <Button href={site.mapsUrl} variant="dark">Open in Maps</Button>
            <Button href={site.whatsapp.href} variant="ghost-dark" icon={false}>Airport pick-up</Button>
          </Reveal>
        </div>
      </section>

      <section className="container-x grid gap-1 section-y md:grid-cols-2">
        {[
          { title: "Canggu", text: aboutCanggu },
          { title: "Bali", text: aboutBali },
        ].map((b) => (
          <article key={b.title} className="bg-paper p-5 md:p-10">
            <SplitReveal as="h2" className="font-display text-title leading-none font-light">{b.title}</SplitReveal>
            <Reveal as="p" className="mt-4 max-w-xl text-lg text-ink-soft">{b.text}</Reveal>
          </article>
        ))}
      </section>

      <section className="bg-ivory">
        <div className="container-x pb-8 md:pb-10">
          <SectionHead title="Questions" />
          <Reveal className="max-w-4xl border-t border-ink/15">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl leading-snug [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-gold-deep transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} aria-hidden />
                </summary>
                <p className="max-w-2xl pb-6 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
