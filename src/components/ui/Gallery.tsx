"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Img } from "@/content/types";

type Props = {
  images: Img[];
  /** "masonry" for photo sets; "pages" for portrait menu pages in an even row; "trigger" for a single button that opens the viewer */
  layout?: "masonry" | "pages" | "trigger";
  /** Photos per row for the justified photo layout: [below md, md and up] */
  columns?: [number, number];
  /** Replaces the default grid classes of the "pages" layout */
  cols?: string;
  /** Image sizes for the "pages" layout, when cols changes the tile width */
  sizes?: string;
  /** Button text for the "trigger" layout */
  label?: string;
  className?: string;
};

export function Gallery({ images, layout = "masonry", columns = [2, 3], cols, sizes = "(min-width: 640px) 25vw, 50vw", label = "View", className }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const tile = "group relative block w-full cursor-zoom-in overflow-hidden bg-sand";
  const zoom = "transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]";

  return (
    <>
      {layout === "trigger" && (
        <button
          type="button"
          onClick={() => setIndex(0)}
          className={clsx(
            "inline-flex h-12 cursor-pointer items-center rounded-full border border-ink/25 px-6 text-sm font-medium tracking-[0.16em] text-ink uppercase transition-colors duration-300 hover:bg-ink hover:text-ivory",
            className,
          )}
        >
          {label}
        </button>
      )}

      {layout === "pages" && (
        <ul className={clsx("grid gap-1", cols ?? "grid-cols-2 sm:grid-cols-4", className)}>
          {images.map((img, i) => (
            <li key={img.src}>
              <button type="button" onClick={() => setIndex(i)} className={tile} aria-label={`Open photo: ${img.alt}`}>
                <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes={sizes} className={clsx("h-auto w-full", zoom)} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {layout === "masonry" &&
        columns.map((perRow, bp) => (
          <div key={bp} className={clsx("flex-col gap-1", bp === 0 ? "flex md:hidden" : "hidden md:flex", className)}>
            {justify(images, perRow).map((row, r) => {
              const total = row.reduce((sum, { img }) => sum + img.width / img.height, 0);
              return (
                <div key={r} className="flex gap-1">
                  {row.map(({ img, i }) => {
                    const ratio = img.width / img.height;
                    return (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setIndex(i)}
                        // Width share follows aspect ratio, so every photo in the row has the same height
                        className={tile}
                        style={{ flex: `${(ratio / total) * 100} 1 0%`, aspectRatio: `${img.width} / ${img.height}` }}
                        aria-label={`Open photo: ${img.alt}`}
                      >
                        <Image src={img.src} alt={img.alt} fill sizes={`${Math.ceil((ratio / total) * 105)}vw`} className={clsx("object-cover", zoom)} />
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ))}

      <Lightbox images={images} index={index} onChange={setIndex} />
    </>
  );
}

/** Splits photos into rows of near-equal length, keeping each index for the viewer. On wide rows a would-be lone photo joins a fuller row; on phones it simply runs full width. */
function justify(images: Img[], perRow: number) {
  const n = images.length;
  const count = perRow > 2 && n % perRow === 1 ? Math.floor(n / perRow) : Math.ceil(n / perRow);
  const base = Math.floor(n / count);
  const extra = n % count;
  const rows: { img: Img; i: number }[][] = [];
  let i = 0;
  for (let r = 0; r < count; r++) {
    const size = base + (r < extra ? 1 : 0);
    rows.push(images.slice(i, i + size).map((img, k) => ({ img, i: i + k })));
    i += size;
  }
  return rows;
}

function Lightbox({ images, index, onChange }: { images: Img[]; index: number | null; onChange: (i: number | null) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = index !== null;

  const step = useCallback(
    (d: number) => index !== null && onChange((index + d + images.length) % images.length),
    [index, images.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      lastFocus.current?.focus();
    };
  }, [open, step, onChange]);

  const img = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {img && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-jungle/95 p-4 md:p-12"
          onClick={() => onChange(null)}
          data-lenis-prevent
        >
          <motion.div
            key={img.src}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={img.src} alt={img.alt} fill sizes="100vw" quality={85} className="object-contain" />
          </motion.div>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm tracking-[0.2em] text-ivory/70">
            {index! + 1} / {images.length}
          </p>
          <button ref={closeRef} type="button" onClick={() => onChange(null)} aria-label="Close" className="absolute top-4 right-4 grid size-12 cursor-pointer place-items-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20">
            <X className="size-5" strokeWidth={1.5} />
          </button>
          {images.length > 1 && (
            <>
              <button type="button" onClick={(e) => (e.stopPropagation(), step(-1))} aria-label="Previous photo" className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20">
                <ChevronLeft className="size-5" strokeWidth={1.5} />
              </button>
              <button type="button" onClick={(e) => (e.stopPropagation(), step(1))} aria-label="Next photo" className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20">
                <ChevronRight className="size-5" strokeWidth={1.5} />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
