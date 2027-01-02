export type RankingPeriod = 'weekly' | 'monthly' | 'annual';

export interface RankingEntry {
  slug: string;
  views?: number;
}

export const DEFAULT_RANKING_PERIOD: RankingPeriod = 'annual';

export const siteRankingsByPeriod: Record<RankingPeriod, RankingEntry[]> = {
  weekly: [
    {
      slug: 'vlookup',
      views: 26,
    },
    {
      slug: 'eomonth-excel',
      views: 12,
    },
    {
      slug: 'abs-excel',
      views: 9,
    },
    {
      slug: 'edate-excel',
      views: 7,
    },
    {
      slug: 'sum',
      views: 6,
    },
    {
      slug: 'abs-spread',
      views: 5,
    },
    {
      slug: 'indirect',
      views: 5,
    },
    {
      slug: 'basic47',
      views: 4,
    },
    {
      slug: 'dmin',
      views: 4,
    },
    {
      slug: 'lookup',
      views: 4,
    },
  ],
  monthly: [
    {
      slug: 'vlookup',
      views: 159,
    },
    {
      slug: 'abs-excel',
      views: 24,
    },
    {
      slug: 'indirect',
      views: 23,
    },
    {
      slug: 'eomonth-excel',
      views: 20,
    },
    {
      slug: 'trim-excel',
      views: 19,
    },
    {
      slug: 'abs-spread',
      views: 17,
    },
    {
      slug: 'abs',
      views: 16,
    },
    {
      slug: 'concatenate',
      views: 15,
    },
    {
      slug: 'text',
      views: 15,
    },
    {
      slug: 'averagea-excel',
      views: 15,
    },
  ],
  annual: [
    {
      slug: 'vlookup',
      views: 636,
    },
    {
      slug: 'countif',
      views: 401,
    },
    {
      slug: 'text',
      views: 329,
    },
    {
      slug: 'count-spread',
      views: 313,
    },
    {
      slug: 'indirect',
      views: 296,
    },
    {
      slug: 'lookup',
      views: 258,
    },
    {
      slug: 'counta-spread',
      views: 236,
    },
    {
      slug: 'countif-spread',
      views: 228,
    },
    {
      slug: 'sumif',
      views: 228,
    },
    {
      slug: 'concatenate',
      views: 225,
    },
  ],
};

export const categoryRankingsByPeriod: Record<RankingPeriod, Record<string, RankingEntry[]>> = {
  weekly: {
    function: [
      {
        slug: 'vlookup',
        views: 26,
      },
      {
        slug: 'sum',
        views: 6,
      },
      {
        slug: 'indirect',
        views: 5,
      },
      {
        slug: 'dmin',
        views: 4,
      },
      {
        slug: 'lookup',
        views: 4,
      },
      {
        slug: 'rounddown',
        views: 4,
      },
      {
        slug: 'tan',
        views: 4,
      },
      {
        slug: 'text',
        views: 4,
      },
      {
        slug: 'abs',
        views: 3,
      },
      {
        slug: 'address',
        views: 3,
      },
    ],
    'function-excel': [
      {
        slug: 'eomonth-excel',
        views: 12,
      },
      {
        slug: 'abs-excel',
        views: 9,
      },
      {
        slug: 'edate-excel',
        views: 7,
      },
      {
        slug: 'sumif-excel',
        views: 4,
      },
      {
        slug: 'find-excel',
        views: 3,
      },
      {
        slug: 'max-excel',
        views: 3,
      },
      {
        slug: 'tan-excel',
        views: 3,
      },
      {
        slug: 'trunc-excel',
        views: 3,
      },
      {
        slug: 'address-excel',
        views: 2,
      },
      {
        slug: 'and-excel',
        views: 2,
      },
    ],
    'function-spread': [
      {
        slug: 'abs-spread',
        views: 5,
      },
      {
        slug: 'day-spread',
        views: 2,
      },
      {
        slug: 'vlookup-spread',
        views: 2,
      },
      {
        slug: 'address-spread',
        views: 1,
      },
      {
        slug: 'averagea-spread',
        views: 1,
      },
      {
        slug: 'clean-spread',
        views: 1,
      },
      {
        slug: 'counta-spread',
        views: 1,
      },
      {
        slug: 'date-spread',
        views: 1,
      },
      {
        slug: 'dmax-spread',
        views: 1,
      },
      {
        slug: 'index-spread',
        views: 1,
      },
    ],
    calc: [
      {
        slug: 'basic47',
        views: 4,
      },
      {
        slug: 'basic10',
        views: 3,
      },
      {
        slug: 'basic43',
        views: 3,
      },
      {
        slug: 'basic13',
        views: 2,
      },
      {
        slug: 'basic14',
        views: 2,
      },
      {
        slug: 'basic19',
        views: 2,
      },
      {
        slug: 'basic39',
        views: 2,
      },
      {
        slug: 'basic41',
        views: 2,
      },
      {
        slug: 'basic42',
        views: 2,
      },
      {
        slug: 'basic46',
        views: 2,
      },
    ],
  },
  monthly: {
    function: [
      {
        slug: 'vlookup',
        views: 159,
      },
      {
        slug: 'indirect',
        views: 23,
      },
      {
        slug: 'abs',
        views: 16,
      },
      {
        slug: 'concatenate',
        views: 15,
      },
      {
        slug: 'text',
        views: 15,
      },
      {
        slug: 'sum',
        views: 12,
      },
      {
        slug: 'address',
        views: 10,
      },
      {
        slug: 'and',
        views: 10,
      },
      {
        slug: 'frequency',
        views: 9,
      },
      {
        slug: 'rounddown',
        views: 9,
      },
    ],
    'function-excel': [
      {
        slug: 'abs-excel',
        views: 24,
      },
      {
        slug: 'eomonth-excel',
        views: 20,
      },
      {
        slug: 'trim-excel',
        views: 19,
      },
      {
        slug: 'averagea-excel',
        views: 15,
      },
      {
        slug: 'and-excel',
        views: 10,
      },
      {
        slug: 'edate-excel',
        views: 9,
      },
      {
        slug: 'vlookup-excel',
        views: 8,
      },
      {
        slug: 'address-excel',
        views: 7,
      },
      {
        slug: 'asc-excel',
        views: 7,
      },
      {
        slug: 'dcounta-excel',
        views: 7,
      },
    ],
    'function-spread': [
      {
        slug: 'abs-spread',
        views: 17,
      },
      {
        slug: 'vlookup-spread',
        views: 13,
      },
      {
        slug: 'count-spread',
        views: 10,
      },
      {
        slug: 'row-spread',
        views: 5,
      },
      {
        slug: 'search-spread',
        views: 5,
      },
      {
        slug: 'averagea-spread',
        views: 4,
      },
      {
        slug: 'counta-spread',
        views: 4,
      },
      {
        slug: 'sqrt-spread',
        views: 4,
      },
      {
        slug: 'sumif-spread',
        views: 4,
      },
      {
        slug: 'value-spread',
        views: 4,
      },
    ],
    calc: [
      {
        slug: 'basic47',
        views: 11,
      },
      {
        slug: 'technic02',
        views: 7,
      },
      {
        slug: 'basic01',
        views: 6,
      },
      {
        slug: 'basic04',
        views: 6,
      },
      {
        slug: 'basic07',
        views: 6,
      },
      {
        slug: 'basic35',
        views: 6,
      },
      {
        slug: 'basic08',
        views: 5,
      },
      {
        slug: 'basic10',
        views: 5,
      },
      {
        slug: 'basic19',
        views: 5,
      },
      {
        slug: 'basic21',
        views: 5,
      },
    ],
  },
  annual: {
    function: [
      {
        slug: 'vlookup',
        views: 636,
      },
      {
        slug: 'countif',
        views: 401,
      },
      {
        slug: 'text',
        views: 329,
      },
      {
        slug: 'indirect',
        views: 296,
      },
      {
        slug: 'lookup',
        views: 258,
      },
      {
        slug: 'sumif',
        views: 228,
      },
      {
        slug: 'concatenate',
        views: 225,
      },
      {
        slug: 'weekday',
        views: 220,
      },
      {
        slug: 'if',
        views: 197,
      },
      {
        slug: 'rounddown',
        views: 196,
      },
    ],
    'function-excel': [
      {
        slug: 'log10-excel',
        views: 49,
      },
      {
        slug: 'log-excel',
        views: 45,
      },
      {
        slug: 'index-excel',
        views: 42,
      },
      {
        slug: 'edate-excel',
        views: 37,
      },
      {
        slug: 'weekday-excel',
        views: 35,
      },
      {
        slug: 'sign-excel',
        views: 34,
      },
      {
        slug: 'abs-excel',
        views: 33,
      },
      {
        slug: 'countif-excel',
        views: 33,
      },
      {
        slug: 'year-excel',
        views: 32,
      },
      {
        slug: 'vlookup-excel',
        views: 31,
      },
    ],
    'function-spread': [
      {
        slug: 'count-spread',
        views: 313,
      },
      {
        slug: 'counta-spread',
        views: 236,
      },
      {
        slug: 'countif-spread',
        views: 228,
      },
      {
        slug: 'and-spread',
        views: 212,
      },
      {
        slug: 'sumif-spread',
        views: 167,
      },
      {
        slug: 'if-spread',
        views: 146,
      },
      {
        slug: 'countblank-spread',
        views: 136,
      },
      {
        slug: 'index-spread',
        views: 133,
      },
      {
        slug: 'offset-spread',
        views: 121,
      },
      {
        slug: 'not-spread',
        views: 114,
      },
    ],
    calc: [
      {
        slug: 'basic35',
        views: 223,
      },
      {
        slug: 'basic23',
        views: 211,
      },
      {
        slug: 'basic19',
        views: 144,
      },
      {
        slug: 'basic34',
        views: 115,
      },
      {
        slug: 'technic02',
        views: 105,
      },
      {
        slug: 'basic21',
        views: 95,
      },
      {
        slug: 'basic30',
        views: 94,
      },
      {
        slug: 'basic43',
        views: 78,
      },
      {
        slug: 'basic27',
        views: 73,
      },
      {
        slug: 'basic22',
        views: 70,
      },
    ],
  },
};

export const siteRanking: RankingEntry[] = siteRankingsByPeriod[DEFAULT_RANKING_PERIOD];

export const categoryRankings: Record<string, RankingEntry[]> =
  categoryRankingsByPeriod[DEFAULT_RANKING_PERIOD];
