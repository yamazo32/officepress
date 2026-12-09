export type RankingPeriod = "weekly" | "monthly" | "annual";

export interface RankingEntry {
  slug: string;
  views?: number;
}

export const DEFAULT_RANKING_PERIOD: RankingPeriod = "annual";

export const siteRankingsByPeriod: Record<RankingPeriod, RankingEntry[]> = {
  "weekly": [
    {
      "slug": "basic47",
      "views": 4
    },
    {
      "slug": "basic01",
      "views": 3
    },
    {
      "slug": "quotient-spread",
      "views": 2
    },
    {
      "slug": "vlookup-spread",
      "views": 2
    },
    {
      "slug": "basic04",
      "views": 2
    },
    {
      "slug": "basic10",
      "views": 2
    },
    {
      "slug": "basic11",
      "views": 2
    },
    {
      "slug": "basic12",
      "views": 2
    },
    {
      "slug": "technic01",
      "views": 2
    },
    {
      "slug": "and-excel",
      "views": 2
    }
  ],
  "monthly": [
    {
      "slug": "basic47",
      "views": 6
    },
    {
      "slug": "abs",
      "views": 5
    },
    {
      "slug": "year-excel",
      "views": 4
    },
    {
      "slug": "year-spread",
      "views": 3
    },
    {
      "slug": "basic01",
      "views": 3
    },
    {
      "slug": "workday-excel",
      "views": 3
    },
    {
      "slug": "quotient-spread",
      "views": 2
    },
    {
      "slug": "vlookup-spread",
      "views": 2
    },
    {
      "slug": "basic04",
      "views": 2
    },
    {
      "slug": "basic10",
      "views": 2
    }
  ],
  "annual": [
    {
      "slug": "vlookup",
      "views": 500
    },
    {
      "slug": "countif",
      "views": 439
    },
    {
      "slug": "text",
      "views": 355
    },
    {
      "slug": "count-spread",
      "views": 304
    },
    {
      "slug": "indirect",
      "views": 290
    },
    {
      "slug": "lookup",
      "views": 272
    },
    {
      "slug": "sumif",
      "views": 270
    },
    {
      "slug": "weekday",
      "views": 239
    },
    {
      "slug": "basic35",
      "views": 238
    },
    {
      "slug": "counta-spread",
      "views": 232
    }
  ]
};

export const categoryRankingsByPeriod: Record<RankingPeriod, Record<string, RankingEntry[]>> = {
  "weekly": {
    "function": [
      {
        "slug": "abs",
        "views": 1
      },
      {
        "slug": "and",
        "views": 1
      },
      {
        "slug": "fact",
        "views": 1
      },
      {
        "slug": "match",
        "views": 1
      },
      {
        "slug": "upper",
        "views": 1
      }
    ],
    "function-excel": [
      {
        "slug": "and-excel",
        "views": 2
      },
      {
        "slug": "ceiling-math-excel",
        "views": 2
      },
      {
        "slug": "substitute-excel",
        "views": 2
      },
      {
        "slug": "abs-excel",
        "views": 1
      },
      {
        "slug": "address-excel",
        "views": 1
      },
      {
        "slug": "cell-excel",
        "views": 1
      },
      {
        "slug": "count-excel",
        "views": 1
      },
      {
        "slug": "workday-excel",
        "views": 1
      }
    ],
    "function-spread": [
      {
        "slug": "quotient-spread",
        "views": 2
      },
      {
        "slug": "vlookup-spread",
        "views": 2
      },
      {
        "slug": "hlookup-spread",
        "views": 1
      }
    ],
    "calc": [
      {
        "slug": "basic47",
        "views": 4
      },
      {
        "slug": "basic01",
        "views": 3
      },
      {
        "slug": "basic04",
        "views": 2
      },
      {
        "slug": "basic10",
        "views": 2
      },
      {
        "slug": "basic11",
        "views": 2
      },
      {
        "slug": "basic12",
        "views": 2
      },
      {
        "slug": "technic01",
        "views": 2
      },
      {
        "slug": "basic02",
        "views": 1
      },
      {
        "slug": "basic03",
        "views": 1
      },
      {
        "slug": "basic05",
        "views": 1
      }
    ]
  },
  "monthly": {
    "function": [
      {
        "slug": "abs",
        "views": 5
      },
      {
        "slug": "and",
        "views": 1
      },
      {
        "slug": "fact",
        "views": 1
      },
      {
        "slug": "match",
        "views": 1
      },
      {
        "slug": "upper",
        "views": 1
      }
    ],
    "function-excel": [
      {
        "slug": "year-excel",
        "views": 4
      },
      {
        "slug": "workday-excel",
        "views": 3
      },
      {
        "slug": "and-excel",
        "views": 2
      },
      {
        "slug": "ceiling-math-excel",
        "views": 2
      },
      {
        "slug": "substitute-excel",
        "views": 2
      },
      {
        "slug": "abs-excel",
        "views": 1
      },
      {
        "slug": "address-excel",
        "views": 1
      },
      {
        "slug": "averagea-excel",
        "views": 1
      },
      {
        "slug": "cell-excel",
        "views": 1
      },
      {
        "slug": "count-excel",
        "views": 1
      }
    ],
    "function-spread": [
      {
        "slug": "year-spread",
        "views": 3
      },
      {
        "slug": "quotient-spread",
        "views": 2
      },
      {
        "slug": "vlookup-spread",
        "views": 2
      },
      {
        "slug": "abs-spread",
        "views": 1
      },
      {
        "slug": "countif-spread",
        "views": 1
      },
      {
        "slug": "hlookup-spread",
        "views": 1
      },
      {
        "slug": "value-spread",
        "views": 1
      },
      {
        "slug": "spread-weekday-wzd",
        "views": 1
      }
    ],
    "calc": [
      {
        "slug": "basic47",
        "views": 6
      },
      {
        "slug": "basic01",
        "views": 3
      },
      {
        "slug": "basic04",
        "views": 2
      },
      {
        "slug": "basic10",
        "views": 2
      },
      {
        "slug": "basic11",
        "views": 2
      },
      {
        "slug": "basic12",
        "views": 2
      },
      {
        "slug": "technic01",
        "views": 2
      },
      {
        "slug": "basic02",
        "views": 1
      },
      {
        "slug": "basic03",
        "views": 1
      },
      {
        "slug": "basic05",
        "views": 1
      }
    ]
  },
  "annual": {
    "function": [
      {
        "slug": "vlookup",
        "views": 500
      },
      {
        "slug": "countif",
        "views": 439
      },
      {
        "slug": "text",
        "views": 355
      },
      {
        "slug": "indirect",
        "views": 290
      },
      {
        "slug": "lookup",
        "views": 272
      },
      {
        "slug": "sumif",
        "views": 270
      },
      {
        "slug": "weekday",
        "views": 239
      },
      {
        "slug": "concatenate",
        "views": 224
      },
      {
        "slug": "index8",
        "views": 217
      },
      {
        "slug": "if",
        "views": 215
      }
    ],
    "function-excel": [
      {
        "slug": "log10-excel",
        "views": 45
      },
      {
        "slug": "index-excel",
        "views": 43
      },
      {
        "slug": "log-excel",
        "views": 41
      },
      {
        "slug": "sign-excel",
        "views": 34
      },
      {
        "slug": "degrees-excel",
        "views": 33
      },
      {
        "slug": "edate-excel",
        "views": 30
      },
      {
        "slug": "weekday-excel",
        "views": 30
      },
      {
        "slug": "countif-excel",
        "views": 29
      },
      {
        "slug": "year-excel",
        "views": 28
      }
    ],
    "function-spread": [
      {
        "slug": "count-spread",
        "views": 304
      },
      {
        "slug": "counta-spread",
        "views": 232
      },
      {
        "slug": "countif-spread",
        "views": 227
      },
      {
        "slug": "and-spread",
        "views": 210
      },
      {
        "slug": "sumif-spread",
        "views": 168
      },
      {
        "slug": "index-spread",
        "views": 157
      },
      {
        "slug": "if-spread",
        "views": 148
      },
      {
        "slug": "offset-spread",
        "views": 140
      },
      {
        "slug": "countblank-spread",
        "views": 134
      },
      {
        "slug": "not-spread",
        "views": 116
      }
    ],
    "calc": [
      {
        "slug": "basic35",
        "views": 238
      },
      {
        "slug": "basic23",
        "views": 223
      },
      {
        "slug": "basic19",
        "views": 161
      },
      {
        "slug": "basic34",
        "views": 125
      },
      {
        "slug": "technic02",
        "views": 106
      },
      {
        "slug": "basic21",
        "views": 100
      },
      {
        "slug": "basic30",
        "views": 97
      },
      {
        "slug": "basic43",
        "views": 80
      },
      {
        "slug": "basic22",
        "views": 74
      },
      {
        "slug": "basic27",
        "views": 74
      }
    ]
  }
};

export const siteRanking: RankingEntry[] = siteRankingsByPeriod[DEFAULT_RANKING_PERIOD];

export const categoryRankings: Record<string, RankingEntry[]> = categoryRankingsByPeriod[DEFAULT_RANKING_PERIOD];
