"use client";

import Link from "next/link";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";

type Variant = "gold" | "light" | "dark" | "ghost-light" | "ghost-dark";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-ink hover:bg-sun",
  light: "bg-ivory text-ink hover:bg-white",
  dark: "bg-ink text-ivory hover:bg-jungle",
  "ghost-light": "border border-ivory/80 bg-jungle/25 text-ivory backdrop-blur-sm hover:bg-ivory hover:text-ink",
  "ghost-dark": "border border-ink/25 text-ink hover:bg-ink hover:text-ivory",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  size?: "md" | "lg";
};

/** Pill button with a gentle magnetic pull on fine pointers. Externals open in a new tab. */
export function Button({ href, children, variant = "gold", className, icon = true, size = "md" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent) => {
    if (!ref.current || !window.matchMedia("(pointer: fine)").matches) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = clsx(
    "group inline-flex items-center gap-3 rounded-full font-medium uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer",
    size === "lg" ? "h-14 px-8 text-[0.9375rem]" : "h-12 px-6 text-sm",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  );

  return (
    <motion.span ref={ref} style={{ x, y }} onMouseMove={onMove} onMouseLeave={reset} className="inline-flex">
      {external ? (
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={cls}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      )}
    </motion.span>
  );
}

/** Underlined text link with arrow, for secondary actions. */
export function TextLink({ href, children, className, light }: { href: string; children: ReactNode; className?: string; light?: boolean }) {
  const external = href.startsWith("http");
  const cls = clsx(
    "group hit inline-flex items-center gap-2 label border-b pb-1 transition-colors duration-300",
    light ? "border-ivory/40 text-ivory hover:border-sun hover:text-sun" : "border-ink/30 text-ink hover:border-gold-deep hover:text-gold-deep",
    className,
  );
  const body = (
    <>
      {children}
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {body}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {body}
    </Link>
  );
}
