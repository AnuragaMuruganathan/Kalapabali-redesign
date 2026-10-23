"use client";

import Image from "next/image";
import { useRef } from "react";
import clsx from "clsx";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Img } from "@/content/types";

type Props = {
  image: Pick<Img, "src" | "alt"> & Partial<Pick<Img, "width" | "height">>;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  /** Clip-path wipe in when entering the viewport */
  reveal?: boolean;
  /** Scroll-linked drift of the photo inside its frame */
  parallax?: number;
  preload?: boolean;
  quality?: number;
};

/** Full-cover photo in a frame, with optional wipe reveal and parallax drift. */
export function Media({
  image,
  className,
  imgClassName,
  sizes = "100vw",
  reveal = false,
  parallax = 0,
  preload = false,
  quality = 75,
}: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = frame.current;
      if (reveal) {
        gsap.fromTo(
          el,
          { clipPath: "inset(18% 12% 18% 12%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
        gsap.from(inner.current, {
          scale: 1.3,
          duration: 1.9,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      }
      if (parallax) {
        gsap.fromTo(
          inner.current,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }
    },
    { scope: frame },
  );

  const bleed = parallax ? `${parallax * 2 + 2}%` : "0%";

  return (
    <div ref={frame} className={clsx("relative overflow-hidden bg-sand", className)}>
      <div ref={inner} className="absolute inset-x-0 will-change-transform" style={{ top: `-${bleed}`, bottom: `-${bleed}` }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={quality}
          className={clsx("object-cover", imgClassName)}
        />
      </div>
    </div>
  );
}
