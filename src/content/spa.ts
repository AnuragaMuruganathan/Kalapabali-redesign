import type { Img, SpaCategory } from "./types";

// Durations and prices follow the current Sva menu pages (/images/sva/*.webp); prices in IDR
export const spaMenu: SpaCategory[] = [
  {
    name: "Massages",
    items: [
      { name: "Relaxing Miracle Body Massage", duration: "90 min", price: "450,000" },
      { name: "Deep Tissue Massage", duration: "90 min", price: "450,000" },
      { name: "Signature Body Massage", duration: "90 min", price: "450,000" },
      { name: "Aromatherapy Massage", duration: "90 min", price: "475,000" },
      { name: "Miracle Hot Stone Massage", duration: "90 min", price: "475,000" },
      { name: "Foot Reflexology", duration: "60 min", price: "250,000" },
      { name: "Pregnancy Massage", duration: "90 min", price: "499,000" },
    ],
  },
  {
    name: "Body Scrubs",
    items: [
      { name: "Javanese Body Scrub", duration: "60 min", price: "325,000" },
      { name: "Green Tea Sensation Body Scrub", duration: "60 min", price: "325,000" },
      { name: "Coconut Tropical Body Scrub", duration: "60 min", price: "325,000" },
      { name: "Tropical Boreh Bali Scrub", duration: "60 min", price: "325,000" },
    ],
  },
  {
    name: "Facials, Manicure & Pedicure",
    items: [
      { name: "Natural Aloe Vera Facial", duration: "60 min", price: "325,000" },
      { name: "Organic Tropical Facial", duration: "60 min", price: "325,000" },
      { name: "Deluxe Pedicure", duration: "75 min", price: "325,000" },
      { name: "Deluxe Manicure", duration: "60 min", price: "299,000" },
    ],
  },
  {
    name: "Pampering Packages",
    items: [
      { name: "Usada Bali Package", duration: "2.5 hrs", price: "799,000 / person" },
      { name: "Sun Burn Relief Sensation", duration: "2 hrs", price: "550,000 / person" },
      { name: "Coconut Secret Beauty", duration: "2.5 hrs", price: "699,000 / person" },
      { name: "Tantra Package", duration: "2.5 hrs", price: "699,000 / person" },
    ],
  },
  {
    name: "Holistic Treatments",
    items: [
      { name: "Shirodhara", duration: "2 hrs", price: "900,000 / person" },
      { name: "Ayurvedic Journey", duration: "2 hrs", price: "900,000 / person" },
    ],
  },
];

// Ordered for reading: intro, massages, scrubs, beauty, packages, holistic
export const spaMenuPages: Img[] = [6, 7, 8, 1, 2, 3, 4, 5].map((file, i) => ({
  src: `/images/sva/${file}.webp`,
  width: 884,
  height: 1280,
  alt: `Sva spa menu page ${i + 1}`,
}));
