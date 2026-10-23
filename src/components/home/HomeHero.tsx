"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { heroSlides, site } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

const noop = () => () => {};

export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(true);
  // Reduced-motion visitors keep the first photo
  const autoplay = useSyncExternalStore(noop, () => !prefersReducedMotion(), () => false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || !inView || hovered) return;
    const t = setInterval(() => setActive((v) => (v + 1) % heroSlides.length), 6500);
    return () => clearInterval(t);
  }, [autoplay, inView, hovered]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to("[data-hero-media]", {
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain flex min-h-view flex-col bg-teak pt-4 pb-4 text-ivory md:pt-5 md:pb-5"
    >
      <div className="container-x flex flex-1 flex-col">
        <h1 className="font-display text-[2.6rem] leading-[0.92] font-light tracking-[-0.02em] sm:text-[clamp(2rem,5.3vw,4.75rem)]">
          <span className="sr-only">Kalapa Boutique Resort &amp; Yoga Retreat — </span>
          <SplitReveal as="span" immediate delay={0.2} className="block pb-[0.08em] sm:whitespace-nowrap">
            A jungle hideaway <span className="text-sun">in Canggu, Bali.</span>
          </SplitReveal>
        </h1>

        <div
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          className="relative mt-3 min-h-[14rem] flex-1 overflow-hidden rounded-[2px] bg-jungle motion-safe:animate-[hero-window_1.6s_cubic-bezier(0.16,1,0.3,1)_both] md:mt-4">
          <div data-hero-media className="absolute inset-x-0 -top-[5%] h-[110%] will-change-transform">
            {heroSlides.map((s, k) => (
              <motion.div
                key={s.src}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: k === active ? 1 : 0, scale: k === active ? 1 : 1.08 }}
                transition={{ opacity: { duration: 1.8, ease: "easeInOut" }, scale: { duration: 8, ease: [0.16, 1, 0.3, 1] } }}
              >
                <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 130vw, 300vw" quality={85} preload={k === 0} className="object-cover" />
              </motion.div>
            ))}
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-jungle/80 to-transparent" />

          <motion.p
            key={active}
            aria-hidden
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-4 left-4 font-display text-xl text-ivory md:bottom-6 md:left-6 md:text-2xl"
          >
            {heroSlides[active].caption}
          </motion.p>
        </div>

        <Reveal delay={0.8} start="top 100%" className="mt-3 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 md:mt-4">
          <p className="text-lead leading-snug text-ivory/80">Boutique resort &amp; yoga retreat.</p>
          <div className="flex items-center gap-6">
            <p className="leading-tight">
              <span className="block text-sm text-ivory/70">Book direct from</span>
              <span className="text-xl">{site.fromRate}</span>
            </p>
            <Button href={site.bookingUrl}>Book your stay</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
