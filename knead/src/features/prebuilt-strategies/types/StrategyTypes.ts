export interface Strategy {
  id: string;
  title: string;
  description: string;
  performance: string;
  risk: "Conservative" | "Moderate" | "Aggressive" | "Very Aggressive";
  category: string;
  users: number;
}

export type FilterCategory =
  | "all"
  | "long-term"
  | "tech"
  | "dividend"
  | "esg"
  | "diversified";
export type SortOption = "popular" | "performance" | "newest" | "risk";
