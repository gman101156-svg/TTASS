export type Plan = {
  id: string;
  name: string;
  blurb: string;
  days: number;
  daily: number;
  min: number;
  max: number;
};

export type BotInfo = {
  id: string;
  name: string;
  style: string;
  win: number;
  dailyMin: number;
  dailyMax: number;
  min: number;
  blurb: string;
};

export type Trader = {
  id: string;
  name: string;
  win: number;
  followers: number;
  rating: number;
  price: number;
  focus: string;
};

export type Vehicle = {
  slug: string;
  name: string;
  year: number;
  transmission: string;
  range: string;
  zero: string;
  drive: string;
  tone: "pearl" | "navy" | "silver" | "graphite";
  kind: "sedan" | "suv" | "roadster" | "truck";
  price: number;
  sale?: number;
  featured?: boolean;
  blurb: string;
};

export type Giveaway = {
  id: string;
  name: string;
  cost: number;
  prize: number;
  ends: string;
  blurb: string;
  odds: number;
};

export type VipTier = {
  id: string;
  name: string;
  price: number;
  perks: string[];
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    blurb: "A short practice term for a first allocation.",
    days: 7,
    daily: 0.009,
    min: 100,
    max: 2000,
  },
  {
    id: "growth",
    name: "Growth",
    blurb: "Two-week term. The opening desk already holds one of these.",
    days: 14,
    daily: 0.012,
    min: 500,
    max: 10000,
  },
  {
    id: "prime",
    name: "Prime",
    blurb: "A month-long scripted book for larger practice balances.",
    days: 30,
    daily: 0.015,
    min: 2000,
    max: 50000,
  },
  {
    id: "horizon",
    name: "Horizon",
    blurb: "The longest term on the desk, with a steadier scripted yield.",
    days: 60,
    daily: 0.011,
    min: 5000,
    max: 100000,
  },
];

export const BOTS: BotInfo[] = [
  {
    id: "pulse",
    name: "Pulse Grid",
    style: "Grid",
    win: 71,
    dailyMin: 0.8,
    dailyMax: 1.4,
    min: 200,
    blurb: "Buys weakness and sells strength inside a fixed band.",
  },
  {
    id: "harbor",
    name: "Harbor Trend",
    style: "Trend",
    win: 66,
    dailyMin: 1.1,
    dailyMax: 1.9,
    min: 500,
    blurb: "Stays with the tape when the session trend is clean.",
  },
  {
    id: "night",
    name: "Night Range",
    style: "Range",
    win: 78,
    dailyMin: 0.6,
    dailyMax: 1.1,
    min: 150,
    blurb: "Quiet overnight book. Smaller scripted yield, higher hit rate.",
  },
  {
    id: "apex",
    name: "Apex Break",
    style: "Breakout",
    win: 64,
    dailyMin: 1.4,
    dailyMax: 2.4,
    min: 1000,
    blurb: "Takes the first push out of a range. Wider swings.",
  },
];

export const TRADERS: Trader[] = [
  {
    id: "amara",
    name: "Amara Cole",
    win: 74,
    followers: 12840,
    rating: 4.8,
    price: 250,
    focus: "Large-cap momentum",
  },
  {
    id: "leo",
    name: "Leo Park",
    win: 69,
    followers: 8420,
    rating: 4.6,
    price: 180,
    focus: "Index futures",
  },
  {
    id: "nia",
    name: "Nia Okonkwo",
    win: 81,
    followers: 22100,
    rating: 4.9,
    price: 420,
    focus: "Metals and FX",
  },
  {
    id: "chris",
    name: "Chris Adeyemi",
    win: 63,
    followers: 3104,
    rating: 4.4,
    price: 120,
    focus: "Crypto majors",
  },
];

export const CARS: Vehicle[] = [
  {
    slug: "lumen-s",
    name: "Lumen S",
    year: 2026,
    transmission: "Automatic",
    range: "320 mi",
    zero: "4.9s",
    drive: "Dual motor",
    tone: "pearl",
    kind: "sedan",
    price: 42900,
    sale: 39400,
    featured: true,
    blurb: "The everyday sedan. Low nose, quiet cabin, and a long electric range.",
  },
  {
    slug: "lumen-x",
    name: "Lumen X",
    year: 2026,
    transmission: "Automatic",
    range: "300 mi",
    zero: "5.4s",
    drive: "Dual motor",
    tone: "navy",
    kind: "suv",
    price: 54200,
    featured: true,
    blurb: "A tall crossover with a flat floor and a rear cargo well.",
  },
  {
    slug: "lumen-r",
    name: "Lumen R",
    year: 2025,
    transmission: "Automatic",
    range: "280 mi",
    zero: "3.6s",
    drive: "Tri motor",
    tone: "silver",
    kind: "roadster",
    price: 68000,
    blurb: "Two seats, a short wheelbase, and the quickest Lumen in the garage.",
  },
  {
    slug: "lumen-h",
    name: "Lumen H",
    year: 2026,
    transmission: "Automatic",
    range: "260 mi",
    zero: "4.8s",
    drive: "Dual motor",
    tone: "graphite",
    kind: "truck",
    price: 61500,
    sale: 57900,
    featured: true,
    blurb: "A covered-bed utility with a lockable frunk and a tow-ready rear.",
  },
];

export const GIVEAWAYS: Giveaway[] = [
  {
    id: "friday",
    name: "Friday desk draw",
    cost: 0,
    prize: 150,
    ends: "2026-12-11T18:00:00.000Z",
    blurb: "Free entry. A small practice bonus if the demo draw lands.",
    odds: 0.55,
  },
  {
    id: "sprint",
    name: "Member sprint",
    cost: 20,
    prize: 400,
    ends: "2026-12-18T18:00:00.000Z",
    blurb: "A paid practice ticket. The prize credits your active account.",
    odds: 0.28,
  },
  {
    id: "garage",
    name: "Garage key",
    cost: 75,
    prize: 1500,
    ends: "2026-12-28T18:00:00.000Z",
    blurb: "The month-end garage draw. Still only desk credit — not a vehicle.",
    odds: 0.12,
  },
];

export const TIERS: VipTier[] = [
  {
    id: "pulse",
    name: "Pulse",
    price: 49,
    perks: ["Desk badge for 30 days", "Referral bonus bumped in the demo", "Signal meter starts higher"],
  },
  {
    id: "current",
    name: "Current",
    price: 149,
    perks: ["Everything in Pulse", "Priority line in support notes", "A stronger scripted signal"],
  },
  {
    id: "apex",
    name: "Apex",
    price: 399,
    perks: ["Everything in Current", "Featured mark on your account card", "Highest demo signal band"],
  },
];

export function vehiclePrice(car: Vehicle) {
  return car.sale ?? car.price;
}

export function planById(id: string) {
  return PLANS.find((p) => p.id === id);
}
