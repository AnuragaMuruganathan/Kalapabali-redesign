import Image from "next/image";
import Link from "next/link";
import type { Package } from "@/content/types";

export function fromPrice(p: Package) {
  const nums = (p.prices?.rows ?? []).flatMap((r) => r.slice(1)).map((v) => Number(v.replace(/\D/g, ""))).filter((n) => n > 0);
  return nums.length ? `${p.prices!.currency} ${Math.min(...nums).toLocaleString("en-US")}` : null;
}

export function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <Link href={`/packages/${pkg.slug}`} prefetch className="group block">
      <div className="relative aspect-[353/407] overflow-hidden bg-sand md:aspect-[4/3]">
        <Image src={pkg.cover.src} alt={pkg.cover.alt} fill sizes="(min-width: 768px) 70vw, 150vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105" />
      </div>
      <h3 className="mt-3 text-2xl leading-tight group-hover:text-gold-deep">{pkg.name.replace(" Package", "")}</h3>
      <p className="text-ink-soft">{pkg.tagline}</p>
    </Link>
  );
}
