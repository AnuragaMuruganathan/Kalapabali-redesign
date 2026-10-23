"use client";

import { useRef, type ElementType, type ReactNode, type ComponentPropsWithoutRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type RevealProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
  /** Animate descendants marked with data-reveal instead of the wrapper itself */
  group?: boolean;
  stagger?: number;
  delay?: number;
  y?: number;
  start?: string;
} & Omit<ComponentPropsWithoutRef<T>, "children" | "className">;

export function Reveal<T extends ElementType = "div">({
  as,
  children,
  className,
  group = false,
  stagger = 0.08,
  delay = 0,
  y = 36,
  start = "top 88%",
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = group ? el.querySelectorAll("[data-reveal]") : [el];
      if (prefersReducedMotion()) {
        gsap.set(targets, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger,
          delay,
          scrollTrigger: { trigger: el, start, once: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} data-reveal={group ? undefined : ""} {...rest}>
      {children}
    </Tag>
  );
}
