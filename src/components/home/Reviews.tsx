"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { reviews } from "@/content/reviews";

export function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const r = reviews[i];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Guest reviews"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="bg-ivory"
    >
      <div className="container-x py-8 md:py-10">
        <div className="max-w-5xl">
          {/* Rotates on its own, so screen readers aren't interrupted on every change */}
          <div className="relative min-h-[11.5rem] md:min-h-[11rem]" aria-live="off">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${reviews.length}`}
              >
                <blockquote className="font-display text-[clamp(1.5rem,3.4vw,3.25rem)] leading-[1.1] font-light">
                  <span aria-hidden className="text-gold">“</span>
                  {r.quote}
                  <span aria-hidden className="text-gold">”</span>
                </blockquote>
                <figcaption className="mt-6 flex flex-wrap items-center gap-x-3 text-ink-soft">
                  <span className="text-ink">{r.author}</span>
                  <span aria-hidden className="h-px w-6 bg-ink/30" />
                  <span className="label text-gold-deep">{r.source}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
