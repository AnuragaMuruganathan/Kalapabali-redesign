import type { Activity } from "./types";

export const activities: Activity[] = [
  { name: "Cooking Class", image: { src: "/images/home/cooking-class.webp", width: 250, height: 250, alt: "Hands chopping fresh vegetables" } },
  { name: "Herbal Class", image: { src: "/images/home/bawang.webp", width: 250, height: 250, alt: "Spices, shallots and herbs on a wooden board" } },
  { name: "Cakra Balance", note: "Stress relief", image: { src: "/images/home/dscf5785-e1565408409873.webp", width: 1000, height: 667, alt: "Singing bowl sound healing over a resting guest" } },
  { name: "Spa Treatment", image: { src: "/images/home/dscf5765-e1565408384838.webp", width: 1000, height: 667, alt: "Therapist giving a Balinese massage in a teak treatment room" } },
  { name: "Deep Stretching", note: "Stiffness relief", image: { src: "/images/home/healing-therapy.webp", width: 250, height: 250, alt: "Frangipani and candle in a treatment room" } },
  { name: "Healing Therapy", note: "Back pain relief", image: { src: "/images/home/dscf5775-e1565408409481.webp", width: 1000, height: 667, alt: "Warm oil poured during a healing ritual" } },
  { name: "Family Fun Bicycle", image: { src: "/images/home/sepeda.webp", width: 250, height: 250, alt: "Family cycling together" } },
  { name: "Surfing Class", image: { src: "/images/home/surfclass.webp", width: 250, height: 250, alt: "Surf lesson with boards lined up on the beach" } },
  { name: "Private BBQ", image: { src: "/images/home/private-bbq.webp", width: 250, height: 250, alt: "Skewers grilling over open flames" } },
  { name: "Private Yoga", image: { src: "/images/home/yoga.webp", width: 800, height: 476, alt: "Guests practising on mats in the teak yoga house" } },
  { name: "Private Meditation", image: { src: "/images/home/0_1920_740.webp", width: 1920, height: 740, alt: "Hands resting in a meditation mudra among green leaves" } },
];

export const services: { name: string; icon: string }[] = [
  { name: "Eco-friendly Wooden Houses", icon: "TreePine" },
  { name: "2 Outdoor Pools & Spa", icon: "Waves" },
  { name: "Family & Kids", icon: "Baby" },
  { name: "Rasa Restaurant", icon: "UtensilsCrossed" },
  { name: "High-Speed Internet", icon: "Wifi" },
  { name: "Airport Transfer", icon: "Plane" },
  { name: "Shuttle Service", icon: "Bus" },
  { name: "Yoga House", icon: "Flower2" },
  { name: "Activities & Tours", icon: "Compass" },
];
