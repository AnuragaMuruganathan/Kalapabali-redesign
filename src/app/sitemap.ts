import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { houses } from "@/content/houses";
import { packages } from "@/content/packages";

const updated = "2026-10-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/stay", "/rasa", "/yoga", "/wellness", "/packages", "/experiences", "/rates", "/location", "/site-plan"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: updated, priority: p === "" ? 1 : 0.8 })),
    ...houses.map((h) => ({ url: `${site.url}/stay/${h.slug}`, lastModified: updated, priority: 0.7 })),
    ...packages.map((p) => ({ url: `${site.url}/packages/${p.slug}`, lastModified: updated, priority: 0.6 })),
  ];
}
