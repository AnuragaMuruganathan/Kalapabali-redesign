import type { RateCard } from "./types";

export const rateCards: RateCard[] = [
  {
    name: "Bungalow",
    image: { src: "/images/home/whatsapp-image-2022-04-06-at-8.44.45-pm.webp", width: 928, height: 619, alt: "Kama bungalow bedroom with canopy bed" },
    houses: ["kama", "joglo", "peranakan", "tekuklulang", "limasan"],
  },
  {
    name: "Villa",
    image: { src: "/images/home/shambala-4.webp", width: 1000, height: 700, alt: "Shambala villa bedroom with carved wooden screens" },
    houses: ["vana", "shambala", "samsara"],
  },
  {
    name: "Private Pool Villa",
    image: { src: "/images/home/private-pool-5.webp", width: 1000, height: 700, alt: "Moksa private pool beside the bedroom" },
    houses: ["moksa"],
  },
];


export const rateIncludes: string[] = [
  "Welcome drink on arrival",
  "Fruit basket on arrival",
  "Afternoon tea",
  "Wi-Fi",
];

export const policies: { label: string; value: string }[] = [
  { label: "Check-in", value: "2:00 PM" },
  { label: "Check-out", value: "12:00 PM" },
  { label: "Front desk", value: "24 hours, with security" },
  { label: "Pets", value: "Not allowed" },
  { label: "Adults", value: "Ages 12 and above" },
  { label: "Taxes", value: "21% tax and service included" },
  { label: "Extra bed", value: "IDR 600,000 net per night, breakfast included (1 guest max)" },
  { label: "Baby cot", value: "IDR 200,000 net per night" },
  { label: "Cancellation", value: "First night non-refundable, charged at booking" },
  { label: "No-show", value: "Full reservation charged" },
  { label: "Payment", value: "Card guarantees booking; balance paid at the hotel" },
];

export const bestRate: string[] = [
  "Best available rate, guaranteed on our official website",
  "Find it lower within 24 hours and we'll match it, plus a bonus",
  "No hidden charges: taxes and service always included",
  "No booking fees",
  "Exclusive offers you won't find elsewhere",
];

export const directPerks = [
  "Free daily afternoon tea",
  "Free daily yoga class",
  "Free daily fruit basket",
];
