// Mock data for the FORGE Fitness demo. In production this comes from the NestJS API.

export type GymClass = {
  id: string;
  name: string;
  category: "HIIT" | "Strength" | "Yoga" | "Cycle" | "Boxing" | "Mobility";
  trainer: string;
  day: string;
  time: string;
  duration: number; // minutes
  capacity: number;
  booked: number;
  intensity: 1 | 2 | 3;
};

export const CATEGORIES = [
  "All",
  "HIIT",
  "Strength",
  "Yoga",
  "Cycle",
  "Boxing",
  "Mobility",
] as const;

export const CLASSES: GymClass[] = [
  { id: "c1", name: "Sunrise HIIT", category: "HIIT", trainer: "Maya Cole", day: "Mon", time: "06:30", duration: 45, capacity: 20, booked: 18, intensity: 3 },
  { id: "c2", name: "Power Lifting 101", category: "Strength", trainer: "Dane Rivers", day: "Mon", time: "08:00", duration: 60, capacity: 12, booked: 7, intensity: 2 },
  { id: "c3", name: "Vinyasa Flow", category: "Yoga", trainer: "Priya Anand", day: "Mon", time: "18:00", duration: 50, capacity: 25, booked: 12, intensity: 1 },
  { id: "c4", name: "Spin Storm", category: "Cycle", trainer: "Leo Marsh", day: "Tue", time: "07:00", duration: 45, capacity: 18, booked: 18, intensity: 3 },
  { id: "c5", name: "Boxing Fundamentals", category: "Boxing", trainer: "Tariq Bello", day: "Tue", time: "19:00", duration: 60, capacity: 16, booked: 9, intensity: 2 },
  { id: "c6", name: "Deep Stretch", category: "Mobility", trainer: "Priya Anand", day: "Wed", time: "07:30", duration: 40, capacity: 22, booked: 5, intensity: 1 },
  { id: "c7", name: "Metcon Madness", category: "HIIT", trainer: "Maya Cole", day: "Wed", time: "18:30", duration: 45, capacity: 20, booked: 14, intensity: 3 },
  { id: "c8", name: "Hypertrophy Hour", category: "Strength", trainer: "Dane Rivers", day: "Thu", time: "08:00", duration: 60, capacity: 12, booked: 10, intensity: 2 },
  { id: "c9", name: "Hill Climb Cycle", category: "Cycle", trainer: "Leo Marsh", day: "Thu", time: "18:00", duration: 50, capacity: 18, booked: 11, intensity: 3 },
  { id: "c10", name: "Sparring Session", category: "Boxing", trainer: "Tariq Bello", day: "Fri", time: "07:00", duration: 60, capacity: 16, booked: 6, intensity: 3 },
  { id: "c11", name: "Restorative Yoga", category: "Yoga", trainer: "Priya Anand", day: "Fri", time: "18:00", duration: 55, capacity: 25, booked: 16, intensity: 1 },
  { id: "c12", name: "Weekend Warrior HIIT", category: "HIIT", trainer: "Maya Cole", day: "Sat", time: "09:00", duration: 50, capacity: 24, booked: 21, intensity: 3 },
];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const TRAINERS = [
  { name: "Maya Cole", role: "Head of HIIT", img: "MC", specialty: "Conditioning & fat loss" },
  { name: "Dane Rivers", role: "Strength Coach", img: "DR", specialty: "Powerlifting & hypertrophy" },
  { name: "Priya Anand", role: "Yoga & Mobility", img: "PA", specialty: "Flexibility & recovery" },
  { name: "Tariq Bello", role: "Boxing Coach", img: "TB", specialty: "Technique & footwork" },
];

export const PLANS = [
  {
    name: "Day Pass",
    price: "£12",
    period: "/ visit",
    blurb: "Drop in whenever it suits you.",
    features: ["Full gym access", "1 class included", "No commitment"],
    highlight: false,
  },
  {
    name: "Unlimited",
    price: "£49",
    period: "/ month",
    blurb: "The all-access membership for regulars.",
    features: ["Unlimited classes", "Full gym access", "Free guest passes", "Priority booking"],
    highlight: true,
  },
  {
    name: "Elite",
    price: "£89",
    period: "/ month",
    blurb: "Everything, plus 1:1 coaching.",
    features: ["Everything in Unlimited", "2x monthly PT sessions", "Nutrition plan", "Recovery suite access"],
    highlight: false,
  },
];

// Member dashboard mock
export const MY_BOOKINGS = [
  { id: "c12", name: "Weekend Warrior HIIT", trainer: "Maya Cole", day: "Sat", time: "09:00", status: "Confirmed" },
  { id: "c3", name: "Vinyasa Flow", trainer: "Priya Anand", day: "Mon", time: "18:00", status: "Confirmed" },
  { id: "c5", name: "Boxing Fundamentals", trainer: "Tariq Bello", day: "Tue", time: "19:00", status: "Waitlist" },
];

export const ADMIN_STATS = [
  { label: "Active members", value: "1,284", delta: "+6.2%" },
  { label: "Bookings this week", value: "612", delta: "+11.4%" },
  { label: "Avg. class fill", value: "78%", delta: "+3.1%" },
  { label: "Monthly revenue", value: "£41.2k", delta: "+8.9%" },
];
