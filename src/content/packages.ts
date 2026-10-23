import type { Package } from "./types";

export const packages: Package[] = [
  {
    slug: "yoga",
    name: "Yoga Package",
    tagline: "Private yoga, healthy dinners and Balinese massage.",
    cover: { src: "/images/home/0_1920_740.webp", width: 1920, height: 740, alt: "Hands resting in a meditation mudra among green leaves" },
    options: [
      {
        title: "3 Nights",
        includes: [
          "3 nights' accommodation",
          "Daily breakfast and afternoon tea",
          "1 healthy dinner at Rasa",
          "2 private yoga sessions (equipment included)",
          "1 traditional Balinese massage, 60 min",
          "Airport transfers (pick-up & drop-off)",
        ],
      },
      {
        title: "5 Nights",
        includes: [
          "5 nights' accommodation",
          "2 healthy dinners at Rasa",
          "4 private yoga sessions (equipment included)",
          "2 traditional Balinese massages, 60 min",
        ],
      },
    ],
    prices: {
      currency: "IDR",
      columns: ["Room", "3 Nights · 1 Person", "3 Nights · 2 Persons", "5 Nights · 1 Person", "5 Nights · 2 Persons"],
      rows: [
        ["Bungalow", "7,500,000", "8,500,000", "10,500,000", "11,500,000"],
        ["Villa", "9,500,000", "10,500,000", "13,500,000", "14,500,000"],
        ["Private Pool Villa", "11,000,000", "12,000,000", "16,500,000", "17,500,000"],
      ],
    },
  },
  {
    slug: "surfing",
    name: "Surfing Package",
    tagline: "Private surf sessions, Balinese massage and dinner at Rasa.",
    cover: { src: "/images/home/surfclass.webp", width: 250, height: 250, alt: "Surf lesson with boards lined up on the beach" },
    options: [
      {
        title: "3 Nights",
        includes: [
          "3 nights' accommodation",
          "Daily breakfast and afternoon tea",
          "1 dinner at Rasa",
          "1 × 2-hour private surf session (equipment included)",
          "1 traditional Balinese massage, 60 min",
          "Airport transfers (pick-up & drop-off)",
        ],
      },
      {
        title: "5 Nights",
        includes: [
          "5 nights' accommodation",
          "2 dinners at Rasa",
          "3 × 2-hour private surf sessions (equipment included)",
          "1 traditional Balinese massage, 90 min",
        ],
      },
    ],
    prices: {
      currency: "IDR",
      columns: ["Room", "3 Nights · 1 Person", "3 Nights · 2 Persons", "5 Nights · 1 Person", "5 Nights · 2 Persons"],
      rows: [
        ["Bungalow", "7,500,000", "8,500,000", "11,000,000", "11,500,000"],
        ["Villa", "9,500,000", "10,500,000", "14,000,000", "14,500,000"],
        ["Private Pool Villa", "11,500,000", "12,500,000", "17,000,000", "17,500,000"],
      ],
    },
  },
  {
    slug: "honeymoon",
    name: "Honeymoon Package",
    tagline: "Flower-strewn baths, candlelit dinners and a couple's massage.",
    cover: { src: "/images/stay/moksa/resize-of-dsc_4079-as-smart-object-1.webp", width: 800, height: 500, alt: "Freestanding bathtub scattered with rose petals" },
    options: [
      {
        title: "3 Nights",
        includes: [
          "3 nights' accommodation",
          "Daily breakfast at Rasa",
          "Daily afternoon tea",
          "Complimentary welcome minibar",
          "1 romantic set-menu dinner",
          "1 couple's Balinese massage, 60 min",
          "Bed and bathtub filled with flowers",
          "Airport transfers (pick-up & drop-off)",
        ],
      },
      {
        title: "5 Nights",
        includes: [
          "5 nights' accommodation",
          "Daily breakfast at Rasa",
          "Daily afternoon tea",
          "Complimentary welcome minibar",
          "1 romantic candlelight dinner",
          "1 couple's Balinese massage, 90 min",
        ],
      },
    ],
    prices: {
      currency: "IDR",
      columns: ["Room", "3 Nights · Couple", "5 Nights · Couple"],
      rows: [
        ["Bungalow", "7,500,000", "11,500,000"],
        ["Villa", "9,000,000", "14,500,000"],
        ["Private Pool Villa", "11,000,000", "16,500,000"],
      ],
    },
  },
  {
    slug: "family-and-friends",
    name: "Family & Friends Package",
    tagline: "Two close-by bungalows for up to five guests.",
    cover: { src: "/images/stay/limasan/limasan3.webp", width: 997, height: 475, alt: "Limasan bungalow among palm trees" },
    options: [
      {
        title: "3 Nights",
        includes: [
          "3 nights in 2 close-by bungalows",
          "Daily breakfast and afternoon tea",
          "1 Balinese massage, 60 min, for 4 guests",
          "1 BBQ lunch",
          "1 complimentary extra bed",
          "Airport drop-off",
        ],
      },
      {
        title: "5 Nights",
        includes: [
          "5 nights in 2 close-by bungalows",
          "Daily breakfast and afternoon tea",
          "2 Balinese massages, 60 min, for 4 guests",
          "1 private BBQ lunch",
          "Airport drop-off",
        ],
      },
    ],
    prices: {
      currency: "IDR",
      columns: ["Room", "3 Nights", "5 Nights"],
      rows: [
        ["Bungalow", "13,000,000", "20,000,000"],
        ["Villa", "16,500,000", "25,500,000"],
        ["Private Pool Villa", "20,500,000", "31,500,000"],
      ],
    },
    notes: ["Accommodates up to 4 adults with 1 child, or 5 adults."],
  },
  {
    slug: "balinese-ritual",
    name: "Balinese Ritual",
    tagline: "Melukat purification and traditional Balian healing.",
    cover: { src: "/images/home/dscf5815-e1565408443733.webp", width: 1000, height: 667, alt: "Feet soaking in a bowl of flower petals" },
    options: [
      {
        title: "Melukat Purification Ritual",
        includes: [
          // unverified: source reads "Transports include Patrol and English driver"
          "Transport with petrol and English-speaking driver",
          "Breakfast box",
          "Ritual offerings",
          "1 bottle of holy water to take home",
        ],
      },
      {
        title: "Balinese Healing",
        includes: ["Pejati (Hindu offering)", "Session with a Balian healer"],
      },
    ],
    prices: {
      currency: "IDR",
      columns: ["Ritual", "1 Pax", "2 Pax", "3 Pax", "4 Pax"],
      rows: [
        ["Melukat Purification", "1,000,000", "1,300,000", "1,500,000", "1,600,000"],
        // unverified: 2 pax healing price is written "1,200.00" on the source page
        ["Balinese Healing", "650,000", "1,200,000", "—", "—"],
      ],
    },
    notes: [
      "Melukat is held on an auspicious day, such as a full moon or Kajeng Kliwon.",
      "Balinese Healing prices are subject to 21% tax and service charge.",
    ],
  },
];
