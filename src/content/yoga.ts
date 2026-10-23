import type { YogaClass } from "./types";

// Source: resort's Sept 2026 "Enrich your stay" card (supersedes the old 11:00/17:00 timetable)
export const yogaTimes = { morning: "10:00", days: "Monday – Saturday" };

export const yogaSchedule: YogaClass[] = [
  { day: "Monday", morning: "Smiling Heart", evening: "Smiling Heart" },
  { day: "Tuesday", morning: "Ashtanga for Beginners", evening: "Ashtanga for Beginners" },
  { day: "Wednesday", morning: "Surfers Vinyasa Flow", evening: "Surfers Vinyasa Flow" },
  { day: "Thursday", morning: "Happy Hips", evening: "Happy Hips" },
  { day: "Friday", morning: "Ashtanga for Beginners", evening: "Ashtanga for Beginners" },
  { day: "Saturday", morning: "Ashtanga-Based Vinyasa Flow", evening: "Ashtanga-Based Vinyasa Flow" },
  { day: "Sunday", morning: "Hatha Yoga Flow", evening: "Hatha Yoga Flow" },
];

export const yogaClasses: { name: string; note: string }[] = [
  { name: "Smiling Heart", note: "Ashtanga-based heart opening for chest, back and breath." },
  { name: "Ashtanga for Beginners", note: "A modified first series with proper Ashtanga breathing." },
  { name: "Surfers Vinyasa Flow", note: "Stretch, strength and breath work, not only for surfers." },
  { name: "Happy Hips", note: "Gentle Ashtanga-based hip opening for strength and flexibility." },
  { name: "Ashtanga-Based Vinyasa Flow", note: "Movement and breath, flowing from one pose to the next." },
  { name: "Hatha Yoga Flow", note: "Pranayama, asanas and savasana in one practice." },
];
