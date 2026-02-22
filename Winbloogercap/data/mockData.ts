import type { Blogger, Transaction } from "@/types";

export const MOCK_BLOGGERS: Blogger[] = [
  { id: 1, name: "@maria_vibe", niche: "LIFESTYLE", price: 1200, rating: 4.9 },
  { id: 2, name: "@tech_guy", niche: "TECH", price: 2500, rating: 4.7 },
  { id: 3, name: "@beauty_fox", niche: "BEAUTY", price: 800, rating: 5.0 },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 1,
    title: "Бонус за регистрацию",
    amount: 1240,
    date: "22.02.2026",
    type: "plus",
  },
];

export const INITIAL_BALANCE = 1240;
