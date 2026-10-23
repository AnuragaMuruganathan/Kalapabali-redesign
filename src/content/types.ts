export type Img = { src: string; width: number; height: number; alt: string };

export type HouseCategory = "villa" | "bungalow" | "pool-villa";

export type House = {
  slug: string;
  name: string;
  category: HouseCategory;
  /** One-line hook, max ~12 words */
  tagline: string;
  /** Max 2 short sentences */
  summary: string;
  facts: { label: string; value: string }[];
  amenities: string[];
  hero: Img;
  gallery: Img[];
};

export type Package = {
  slug: string;
  name: string;
  tagline: string;
  cover: Img;
  /** e.g. "3 Nights" -> inclusions */
  options: { title: string; includes: string[] }[];
  /** Price table: columns are headers, rows are [roomType, ...prices] */
  prices?: { columns: string[]; rows: string[][]; currency: string };
  notes?: string[];
};

export type Activity = { name: string; image: Img; note?: string };

export type YogaClass = { day: string; morning: string; evening: string };

export type SpaItem = { name: string; duration?: string; price?: string };
export type SpaCategory = { name: string; items: SpaItem[] };

export type RateCard = {
  name: string;
  from?: string;
  image: Img;
  houses: string[];
};

export type Faq = { q: string; a: string };

export type Review = { quote: string; author: string; source: string };
