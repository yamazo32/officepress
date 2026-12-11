export type RankingPeriod = "weekly" | "monthly" | "annual";

export interface RankingEntry {
  slug: string;
  views?: number;
}

export const DEFAULT_RANKING_PERIOD: RankingPeriod = "annual";

export const siteRankingsByPeriod: Record<RankingPeriod, RankingEntry[]> = {
  "weekly": [
    {
      "slug": "vlookup-spread",
      "views": 10
    },
    {
      "slug": "frequency",
      "views": 6
    },
    {
      "slug": "basic47",
      "views": 4
    },
    {
      "slug": "basic01",
      "views": 3
    },
    {
      "slug": "and-excel",
      "views": 3
    },
    {
      "slug": "hour-excel",
      "views": 3
    },
    {
      "slug": "count-spread",
      "views": 2
    },
    {
      "slug": "quotient-spread",
      "views": 2
    },
    {
      "slug": "basic02",
      "views": 2
    },
    {
      "slug": "basic04",
      "views": 2
    }
  ],
  "monthly": [
    {
      "slug": "vlookup-spread",
      "views": 10
    },
    {
      "slug": "basic47",
      "views": 6
    },
    {
      "slug": "abs",
      "views": 6
    },
    {
      "slug": "frequency",
      "views": 6
    },
    {
      "slug": "and-excel",
      "views": 4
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
      "slug": "hour-excel",
      "views": 3
    },
    {
      "slug": "workday-excel",
      "views": 3
    }
  ],
  "annual": [
    {
      "slug": "vlookup",
      "views": 499
    },
    {
      "slug": "countif",
      "views": 432
    },
    {
      "slug": "text",
      "views": 349
    },
    {
      "slug": "count-spread",
      "views": 306
    },
    {
      "slug": "indirect",
      "views": 289
    },
    {
      "slug": "lookup",
      "views": 269
    },
    {
      "slug": "sumif",
      "views": 267
    },
    {
      "slug": "basic35",
      "views": 238
    },
    {
      "slug": "weekday",
      "views": 237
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
        "slug": "frequency",
        "views": 6
      },
      {
        "slug": "upper",
        "views": 2
      },
      {
        "slug": "abs",
        "views": 1
      },
      {
        "slug": "choose",
        "views": 1
      },
      {
        "slug": "fact",
        "views": 1
      },
      {
        "slug": "hlookup",
        "views": 1
      },
      {
        "slug": "indirect",
        "views": 1
      },
      {
        "slug": "len",
        "views": 1
      },
      {
        "slug": "match",
        "views": 1
      },
      {
        "slug": "sumif",
        "views": 1
      }
    ],
    "function-excel": [
      {
        "slug": "and-excel",
        "views": 3
      },
      {
        "slug": "hour-excel",
        "views": 3
      },
      {
        "slug": "abs-excel",
        "views": 2
      },
      {
        "slug": "ceiling-math-excel",
        "views": 2
      },
      {
        "slug": "mode-single-excel",
        "views": 2
      },
      {
        "slug": "address-excel",
        "views": 1
      },
      {
        "slug": "asc-excel",
        "views": 1
      },
      {
        "slug": "average-excel",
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
        "slug": "vlookup-spread",
        "views": 10
      },
      {
        "slug": "count-spread",
        "views": 2
      },
      {
        "slug": "quotient-spread",
        "views": 2
      },
      {
        "slug": "and-spread",
        "views": 1
      },
      {
        "slug": "clean-spread",
        "views": 1
      },
      {
        "slug": "concatenate-spread",
        "views": 1
      },
      {
        "slug": "eomonth-spread",
        "views": 1
      },
      {
        "slug": "hlookup-spread",
        "views": 1
      },
      {
        "slug": "iseven-spread",
        "views": 1
      },
      {
        "slug": "log-spread",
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
        "slug": "basic02",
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
        "slug": "basic37",
        "views": 2
      },
      {
        "slug": "basic39",
        "views": 2
      },
      {
        "slug": "technic01",
        "views": 2
      }
    ]
  },
  "monthly": {
    "function": [
      {
        "slug": "abs",
        "views": 6
      },
      {
        "slug": "frequency",
        "views": 6
      },
      {
        "slug": "upper",
        "views": 2
      },
      {
        "slug": "and",
        "views": 1
      },
      {
        "slug": "choose",
        "views": 1
      },
      {
        "slug": "fact",
        "views": 1
      },
      {
        "slug": "hlookup",
        "views": 1
      },
      {
        "slug": "indirect",
        "views": 1
      },
      {
        "slug": "len",
        "views": 1
      },
      {
        "slug": "match",
        "views": 1
      }
    ],
    "function-excel": [
      {
        "slug": "and-excel",
        "views": 4
      },
      {
        "slug": "year-excel",
        "views": 4
      },
      {
        "slug": "hour-excel",
        "views": 3
      },
      {
        "slug": "workday-excel",
        "views": 3
      },
      {
        "slug": "abs-excel",
        "views": 2
      },
      {
        "slug": "ceiling-math-excel",
        "views": 2
      },
      {
        "slug": "mode-single-excel",
        "views": 2
      },
      {
        "slug": "substitute-excel",
        "views": 2
      },
      {
        "slug": "address-excel",
        "views": 1
      },
      {
        "slug": "asc-excel",
        "views": 1
      }
    ],
    "function-spread": [
      {
        "slug": "vlookup-spread",
        "views": 10
      },
      {
        "slug": "year-spread",
        "views": 3
      },
      {
        "slug": "count-spread",
        "views": 2
      },
      {
        "slug": "quotient-spread",
        "views": 2
      },
      {
        "slug": "abs-spread",
        "views": 1
      },
      {
        "slug": "and-spread",
        "views": 1
      },
      {
        "slug": "clean-spread",
        "views": 1
      },
      {
        "slug": "concatenate-spread",
        "views": 1
      },
      {
        "slug": "countif-spread",
        "views": 1
      },
      {
        "slug": "eomonth-spread",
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
        "slug": "basic02",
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
        "slug": "basic37",
        "views": 2
      },
      {
        "slug": "basic39",
        "views": 2
      },
      {
        "slug": "technic01",
        "views": 2
      }
    ]
  },
  "annual": {
    "function": [
      {
        "slug": "vlookup",
        "views": 499
      },
      {
        "slug": "countif",
        "views": 432
      },
      {
        "slug": "text",
        "views": 349
      },
      {
        "slug": "indirect",
        "views": 289
      },
      {
        "slug": "lookup",
        "views": 269
      },
      {
        "slug": "sumif",
        "views": 267
      },
      {
        "slug": "weekday",
        "views": 237
      },
      {
        "slug": "concatenate",
        "views": 222
      },
      {
        "slug": "if",
        "views": 214
      },
      {
        "slug": "index8",
        "views": 211
      }
    ],
    "function-excel": [
      {
        "slug": "log10-excel",
        "views": 46
      },
      {
        "slug": "index-excel",
        "views": 42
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
        "views": 32
      },
      {
        "slug": "weekday-excel",
        "views": 31
      },
      {
        "slug": "edate-excel",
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
        "views": 306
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
        "views": 211
      },
      {
        "slug": "sumif-spread",
        "views": 168
      },
      {
        "slug": "index-spread",
        "views": 155
      },
      {
        "slug": "if-spread",
        "views": 148
      },
      {
        "slug": "offset-spread",
        "views": 136
      },
      {
        "slug": "countblank-spread",
        "views": 134
      },
      {
        "slug": "rounddown-spread",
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
        "views": 222
      },
      {
        "slug": "basic19",
        "views": 159
      },
      {
        "slug": "basic34",
        "views": 123
      },
      {
        "slug": "technic02",
        "views": 107
      },
      {
        "slug": "basic21",
        "views": 98
      },
      {
        "slug": "basic30",
        "views": 96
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
