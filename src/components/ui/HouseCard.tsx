import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { House } from "@/content/types";

const categoryLabel = { villa: "Villa", bungalow: "Bungalow", "pool-villa": "Private Pool Villa" } as const;

type Props = { house: House; className?: string; aspect?: string; sizes?: string; tone?: "light" | "dark" };

export function HouseCard({ house, className, aspect = "aspect-[4/5]", sizes = "(min-width: 768px) 100vw, 270vw", tone = "light" }: Props) {
  const cover = house.hero;
  return (
    <Link href={`/stay/${house.slug}`} prefetch className={clsx("group block", className)}>
      <div className={clsx("@container relative overflow-hidden bg-sand", aspect)}>
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-jungle/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-ivory @xs:p-5">
          <div className="min-w-0">
            <p className="label truncate text-ivory/75">{categoryLabel[house.category]}</p>
            {/* Sized to the card, so long names fit narrow cards */}
            <h3 className="font-display text-[clamp(1.625rem,11cqw,3.5rem)] leading-[0.95] font-light">{house.name}</h3>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/40 transition-all duration-500 group-hover:border-sun group-hover:bg-sun group-hover:text-ink">
            <ArrowUpRight className="size-5" strokeWidth={1.5} aria-hidden />
          </span>
        </div>
      </div>
      <p className={clsx("mt-3", tone === "dark" ? "text-ivory/70" : "text-ink-soft")}>{house.tagline}</p>
    </Link>
  );
}
