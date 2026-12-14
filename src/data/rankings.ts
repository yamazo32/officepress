export type RankingPeriod = 'weekly' | 'monthly' | 'annual';

export interface RankingEntry {
  slug: string;
  views?: number;
}

export const DEFAULT_RANKING_PERIOD: RankingPeriod = 'annual';

export const siteRankingsByPeriod: Record<RankingPeriod, RankingEntry[]> = {
  weekly: [
    {
      slug: 'vlookup-spread',
      views: 11,
    },
    {
      slug: 'vlookup',
      views: 8,
    },
    {
      slug: 'frequency',
      views: 6,
    },
    {
      slug: 'technic02',
      views: 4,
    },
    {
      slug: 'basic01',
      views: 3,
    },
    {
      slug: 'basic04',
      views: 3,
    },
    {
      slug: 'basic12',
      views: 3,
    },
    {
      slug: 'basic22',
      views: 3,
    },
    {
      slug: 'basic39',
      views: 3,
    },
    {
      slug: 'asc-excel',
      views: 3,
    },
  ],
  monthly: [
    {
      slug: 'vlookup-spread',
      views: 11,
    },
    {
      slug: 'vlookup',
      views: 8,
    },
    {
      slug: 'basic47',
      views: 6,
    },
    {
      slug: 'abs',
      views: 6,
    },
    {
      slug: 'frequency',
      views: 6,
    },
    {
      slug: 'basic01',
      views: 5,
    },
    {
      slug: 'technic02',
      views: 4,
    },
    {
      slug: 'and-excel',
      views: 4,
    },
    {
      slug: 'year-excel',
      views: 4,
    },
    {
      slug: 'countif-spread',
      views: 3,
    },
  ],
  annual: [
    {
      slug: 'vlookup',
      views: 504,
    },
    {
      slug: 'countif',
      views: 430,
    },
    {
      slug: 'text',
      views: 341,
    },
    {
      slug: 'count-spread',
      views: 306,
    },
    {
      slug: 'indirect',
      views: 284,
    },
    {
      slug: 'lookup',
      views: 267,
    },
    {
      slug: 'sumif',
      views: 263,
    },
    {
      slug: 'basic35',
      views: 236,
    },
    {
      slug: 'weekday',
      views: 236,
    },
    {
      slug: 'counta-spread',
      views: 233,
    },
  ],
};

export const categoryRankingsByPeriod: Record<RankingPeriod, Record<string, RankingEntry[]>> = {
  weekly: {
    function: [
      {
        slug: 'vlookup',
        views: 8,
      },
      {
        slug: 'frequency',
        views: 6,
      },
      {
        slug: 'choose',
        views: 2,
      },
      {
        slug: 'len',
        views: 2,
      },
      {
        slug: 'match',
        views: 2,
      },
      {
        slug: 'sumproduct',
        views: 2,
      },
      {
        slug: 'time',
        views: 2,
      },
      {
        slug: 'upper',
        views: 2,
      },
      {
        slug: 'abs',
        views: 1,
      },
      {
        slug: 'asc',
        views: 1,
      },
    ],
    'function-excel': [
      {
        slug: 'asc-excel',
        views: 3,
      },
      {
        slug: 'hour-excel',
        views: 3,
      },
      {
        slug: 'and-excel',
        views: 2,
      },
      {
        slug: 'countif-excel',
        views: 2,
      },
      {
        slug: 'log10-excel',
        views: 2,
      },
      {
        slug: 'mode-single-excel',
        views: 2,
      },
      {
        slug: 'weekday-excel',
        views: 2,
      },
      {
        slug: 'abs-excel',
        views: 1,
      },
      {
        slug: 'address-excel',
        views: 1,
      },
      {
        slug: 'average-excel',
        views: 1,
      },
    ],
    'function-spread': [
      {
        slug: 'vlookup-spread',
        views: 11,
      },
      {
        slug: 'and-spread',
        views: 2,
      },
      {
        slug: 'average-spread',
        views: 2,
      },
      {
        slug: 'count-spread',
        views: 2,
      },
      {
        slug: 'countif-spread',
        views: 2,
      },
      {
        slug: 'dcount-spread',
        views: 2,
      },
      {
        slug: 'eomonth-spread',
        views: 2,
      },
      {
        slug: 'quotient-spread',
        views: 2,
      },
      {
        slug: 'right-spread',
        views: 2,
      },
      {
        slug: 'search-spread',
        views: 2,
      },
    ],
    calc: [
      {
        slug: 'technic02',
        views: 4,
      },
      {
        slug: 'basic01',
        views: 3,
      },
      {
        slug: 'basic04',
        views: 3,
      },
      {
        slug: 'basic12',
        views: 3,
      },
      {
        slug: 'basic22',
        views: 3,
      },
      {
        slug: 'basic39',
        views: 3,
      },
      {
        slug: 'basic02',
        views: 2,
      },
      {
        slug: 'basic05',
        views: 2,
      },
      {
        slug: 'basic08',
        views: 2,
      },
      {
        slug: 'basic09',
        views: 2,
      },
    ],
  },
  monthly: {
    function: [
      {
        slug: 'vlookup',
        views: 8,
      },
      {
        slug: 'abs',
        views: 6,
      },
      {
        slug: 'frequency',
        views: 6,
      },
      {
        slug: 'choose',
        views: 2,
      },
      {
        slug: 'len',
        views: 2,
      },
      {
        slug: 'match',
        views: 2,
      },
      {
        slug: 'sumproduct',
        views: 2,
      },
      {
        slug: 'time',
        views: 2,
      },
      {
        slug: 'upper',
        views: 2,
      },
      {
        slug: 'and',
        views: 1,
      },
    ],
    'function-excel': [
      {
        slug: 'and-excel',
        views: 4,
      },
      {
        slug: 'year-excel',
        views: 4,
      },
      {
        slug: 'asc-excel',
        views: 3,
      },
      {
        slug: 'hour-excel',
        views: 3,
      },
      {
        slug: 'workday-excel',
        views: 3,
      },
      {
        slug: 'abs-excel',
        views: 2,
      },
      {
        slug: 'ceiling-math-excel',
        views: 2,
      },
      {
        slug: 'countif-excel',
        views: 2,
      },
      {
        slug: 'log10-excel',
        views: 2,
      },
      {
        slug: 'mode-single-excel',
        views: 2,
      },
    ],
    'function-spread': [
      {
        slug: 'vlookup-spread',
        views: 11,
      },
      {
        slug: 'countif-spread',
        views: 3,
      },
      {
        slug: 'year-spread',
        views: 3,
      },
      {
        slug: 'and-spread',
        views: 2,
      },
      {
        slug: 'average-spread',
        views: 2,
      },
      {
        slug: 'count-spread',
        views: 2,
      },
      {
        slug: 'dcount-spread',
        views: 2,
      },
      {
        slug: 'eomonth-spread',
        views: 2,
      },
      {
        slug: 'quotient-spread',
        views: 2,
      },
      {
        slug: 'right-spread',
        views: 2,
      },
    ],
    calc: [
      {
        slug: 'basic47',
        views: 6,
      },
      {
        slug: 'basic01',
        views: 5,
      },
      {
        slug: 'technic02',
        views: 4,
      },
      {
        slug: 'basic04',
        views: 3,
      },
      {
        slug: 'basic12',
        views: 3,
      },
      {
        slug: 'basic22',
        views: 3,
      },
      {
        slug: 'basic39',
        views: 3,
      },
      {
        slug: 'technic01',
        views: 3,
      },
      {
        slug: 'basic02',
        views: 2,
      },
      {
        slug: 'basic05',
        views: 2,
      },
    ],
  },
  annual: {
    function: [
      {
        slug: 'vlookup',
        views: 504,
      },
      {
        slug: 'countif',
        views: 430,
      },
      {
        slug: 'text',
        views: 341,
      },
      {
        slug: 'indirect',
        views: 284,
      },
      {
        slug: 'lookup',
        views: 267,
      },
      {
        slug: 'sumif',
        views: 263,
      },
      {
        slug: 'weekday',
        views: 236,
      },
      {
        slug: 'concatenate',
        views: 219,
      },
      {
        slug: 'if',
        views: 212,
      },
      {
        slug: 'index8',
        views: 210,
      },
    ],
    'function-excel': [
      {
        slug: 'log10-excel',
        views: 47,
      },
      {
        slug: 'index-excel',
        views: 42,
      },
      {
        slug: 'log-excel',
        views: 42,
      },
      {
        slug: 'sign-excel',
        views: 34,
      },
      {
        slug: 'countif-excel',
        views: 31,
      },
      {
        slug: 'weekday-excel',
        views: 31,
      },
      {
        slug: 'degrees-excel',
        views: 29,
      },
      {
        slug: 'edate-excel',
        views: 29,
      },
      {
        slug: 'year-excel',
        views: 28,
      },
    ],
    'function-spread': [
      {
        slug: 'count-spread',
        views: 306,
      },
      {
        slug: 'counta-spread',
        views: 233,
      },
      {
        slug: 'countif-spread',
        views: 229,
      },
      {
        slug: 'and-spread',
        views: 212,
      },
      {
        slug: 'sumif-spread',
        views: 164,
      },
      {
        slug: 'index-spread',
        views: 151,
      },
      {
        slug: 'if-spread',
        views: 147,
      },
      {
        slug: 'countblank-spread',
        views: 134,
      },
      {
        slug: 'offset-spread',
        views: 134,
      },
      {
        slug: 'not-spread',
        views: 115,
      },
    ],
    calc: [
      {
        slug: 'basic35',
        views: 236,
      },
      {
        slug: 'basic23',
        views: 222,
      },
      {
        slug: 'basic19',
        views: 152,
      },
      {
        slug: 'basic34',
        views: 119,
      },
      {
        slug: 'technic02',
        views: 108,
      },
      {
        slug: 'basic21',
        views: 97,
      },
      {
        slug: 'basic30',
        views: 96,
      },
      {
        slug: 'basic43',
        views: 81,
      },
      {
        slug: 'basic22',
        views: 73,
      },
      {
        slug: 'basic27',
        views: 73,
      },
    ],
  },
};

export const siteRanking: RankingEntry[] = siteRankingsByPeriod[DEFAULT_RANKING_PERIOD];

export const categoryRankings: Record<string, RankingEntry[]> =
  categoryRankingsByPeriod[DEFAULT_RANKING_PERIOD];
