import type { Img } from "./types";

const gallery: Img[] = [
  { src: "/images/home/kalapa-restaurant.webp", width: 542, height: 317, alt: "Bartender serving tropical cocktails at Rasa" },
  { src: "/images/home/kalapa-restaurant2.webp", width: 542, height: 317, alt: "Server carrying a fruit platter through the garden" },
  { src: "/images/home/kalapa-restaurant5.webp", width: 542, height: 317, alt: "Rasa's Joglo pavilion lit at night" },
  { src: "/images/home/kalapa-restaurant12.webp", width: 542, height: 317, alt: "Lobster red curry presented by a server" },
  { src: "/images/home/kalapa-restaurant13.webp", width: 542, height: 317, alt: "Eggs Benedict breakfast plate" },
  { src: "/images/home/kalapa-restaurant14.webp", width: 542, height: 317, alt: "Plated dish garnished with fresh herbs" },
  { src: "/images/home/kalapa-restaurant6.webp", width: 542, height: 317, alt: "Rasa bar counter with fresh fruit and bottles" },
  { src: "/images/home/kalapa-restaurant11.webp", width: 542, height: 317, alt: "Mango sticky rice on a banana leaf" },
];

const menuPages: Img[] = [
  { src: "/images/rasa/food1.webp", width: 926, height: 1280, alt: "Rasa menu: appetizers, soup and salads" },
  { src: "/images/rasa/food2.webp", width: 926, height: 1280, alt: "Rasa menu: main courses and Indonesian dishes" },
  { src: "/images/rasa/food3.webp", width: 926, height: 1280, alt: "Rasa menu: sandwiches, burgers, pasta and sides" },
  { src: "/images/rasa/food4.webp", width: 926, height: 1280, alt: "Rasa menu: vegetarian and vegan dishes" },
  { src: "/images/rasa/food5.webp", width: 926, height: 1280, alt: "Rasa menu: desserts" },
];

export const rasa = {
  hours: "07:00 – 22:00",
  cuisine: "Balinese, Thai, Indonesian & International",
  tagline: "Modern Asian dining beneath a traditional Joglo.",
  summary:
    "Housed under a Joglo with Bali's garden views, Rasa serves a full range of modern Asian food and drinks. Vegetarian and vegan menus are available.",
  afternoonTea: "Complimentary daily afternoon tea with herbal tea and Balinese snacks.",
  menuNote: "Prices in thousand rupiah, subject to 10% service charge and 11% government tax.",
  gallery,
  menuPages,
};
