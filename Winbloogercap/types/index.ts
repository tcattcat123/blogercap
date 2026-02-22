export type ViewName = "feed" | "wallet" | "profile" | "create";
export type TabName  = "hire" | "work";

export interface Blogger {
  id: number;
  name: string;
  niche: string;
  price: number;
  rating: number;
}

export interface Transaction {
  id: number;
  title: string;
  amount: number;
  date: string;
  type: "plus" | "minus";
}
