export const site = {
  name: "Kalapa Boutique Resort & Yoga Retreat",
  short: "Kalapa",
  tagline: "Jungle Resort in Canggu",
  url: "https://www.kalapabali.com",
  bookingUrl: "https://hotels.cloudbeds.com/en/reservas/jW1kE6",
  fromRate: "IDR 1,188,000",
  address: {
    street: "Jalan Raya Uma Buluh 14F",
    locality: "Canggu",
    region: "Bali",
    postalCode: "80361",
    country: "Indonesia",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kalapa+Boutique+Resort+%26+Yoga+Canggu+Bali",
  mapEmbed:
    "https://www.google.com/maps?q=Kalapa+Boutique+Resort+%26+Yoga,+Jl.+Raya+Uma+Buluh+14F,+Canggu,+Bali&output=embed",
  phone: { label: "+62 361 9076154", href: "tel:+623619076154" },
  whatsapp: { label: "+62 815 4704 540", href: "https://wa.me/628154704540" },
  email: { label: "info@kalapabali.com", href: "mailto:info@kalapabali.com" },
  social: {
    instagram: "https://www.instagram.com/kalapabali/",
    facebook: "https://www.facebook.com/kalaparesort",
    tiktok: "https://www.tiktok.com/@kalapabali",
  },
  blogUrl: "https://www.kalapabali.com/blog-2/",
  videoUrl: "https://www.kalapabali.com/blog/",
  termsUrl: "https://www.kalapabali.com/terms-conditions/",
} as const;

export const nav = [
  { href: "/stay", label: "Stay" },
  { href: "/rasa", label: "Rasa" },
  { href: "/yoga", label: "Yoga" },
  { href: "/wellness", label: "Sva Spa" },
  { href: "/packages", label: "Packages" },
  { href: "/experiences", label: "Experiences" },
  { href: "/rates", label: "Rates" },
  { href: "/location", label: "Location" },
] as const;

/** Current complimentary rituals (from the resort's 2026 "Enrich your stay" card). */
export const rituals = [
  { title: "Morning Yoga", when: "10:00 daily, except Sunday", line: "Breathe, stretch and welcome a new day." },
  { title: "Afternoon Tea", when: "Served daily", line: "Pause, unwind and savour the afternoon." },
  { title: "Canang Making", when: "Balinese cultural activity", line: "Connect with local tradition by hand." },
] as const;

export const heroSlides = [
  { src: "/images/home/slider-fo.webp", width: 2000, height: 979, alt: "Open teak lobby with orchids and jungle views", caption: "The teak lobby" },
  { src: "/images/home/whatsapp-image-2022-04-06-at-8.55.29-pm.webp", width: 1280, height: 597, alt: "Pool deck with sun loungers under palm trees", caption: "The pool deck" },
  { src: "/images/home/kalapa-bali.webp", width: 1240, height: 600, alt: "Kalapa pool framed by palms and teak houses", caption: "The garden pool" },
] as const;
