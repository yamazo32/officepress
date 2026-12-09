export type RankingPeriod = "weekly" | "monthly" | "all";

export interface RankingEntry {
  slug: string;
  views?: number;
}

export const siteRanking: RankingEntry[] = [
  { slug: "vlookup-spread", views: 120 },
  { slug: "if-excel", views: 95 },
  { slug: "sumif-spread", views: 80 },
  { slug: "value-excel", views: 64 },
  { slug: "match", views: 50 },
];

export const categoryRankings: Record<string, RankingEntry[]> = {
  "function": [
    { slug: "sumif", views: 75 },
    { slug: "average", views: 58 },
    { slug: "sumproduct", views: 41 },
    { slug: "ceiling", views: 32 },
    { slug: "vlookup", views: 21 },
  ],
  "function-excel": [
    { slug: "vlookup-excel", views: 120 },
    { slug: "if-excel", views: 95 },
    { slug: "sumifs-excel", views: 80 },
    { slug: "value-excel", views: 64 },
    { slug: "xlookup-excel", views: 42 },
  ],
  "function-spread": [
    { slug: "sumif-spread", views: 125 },
    { slug: "sumproduct-spread", views: 85 },
    { slug: "hlookup-spread", views: 75 },
    { slug: "vlookup-spread", views: 58 },
    { slug: "abs-spread", views: 41 },
  ],
};
