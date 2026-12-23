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
      views: 45,
    },
    {
      slug: 'trim-excel',
      views: 18,
    },
    {
      slug: 'abs-excel',
      views: 13,
    },
    {
      slug: 'abs',
      views: 10,
    },
    {
      slug: 'count-spread',
      views: 7,
    },
    {
      slug: 'indirect',
      views: 7,
    },
    {
      slug: 'eomonth-excel',
      views: 7,
    },
    {
      slug: 'abs-spread',
      views: 6,
    },
    {
      slug: 'and',
      views: 6,
    },
    {
      slug: 'concatenate',
      views: 6,
    },
  ],
  monthly: [
    {
      slug: 'vlookup',
      views: 54,
    },
    {
      slug: 'trim-excel',
      views: 18,
    },
    {
      slug: 'abs',
      views: 16,
    },
    {
      slug: 'abs-excel',
      views: 15,
    },
    {
      slug: 'vlookup-spread',
      views: 11,
    },
    {
      slug: 'count-spread',
      views: 9,
    },
    {
      slug: 'indirect',
      views: 8,
    },
    {
      slug: 'text',
      views: 8,
    },
    {
      slug: 'eomonth-excel',
      views: 8,
    },
    {
      slug: 'abs-spread',
      views: 7,
    },
  ],
  annual: [
    {
      slug: 'vlookup',
      views: 541,
    },
    {
      slug: 'countif',
      views: 421,
    },
    {
      slug: 'text',
      views: 335,
    },
    {
      slug: 'count-spread',
      views: 313,
    },
    {
      slug: 'indirect',
      views: 285,
    },
    {
      slug: 'lookup',
      views: 262,
    },
    {
      slug: 'sumif',
      views: 255,
    },
    {
      slug: 'counta-spread',
      views: 235,
    },
    {
      slug: 'weekday',
      views: 231,
    },
    {
      slug: 'countif-spread',
      views: 229,
    },
  ],
};

export const categoryRankingsByPeriod: Record<RankingPeriod, Record<string, RankingEntry[]>> = {
  weekly: {
    function: [
      {
        slug: 'vlookup',
        views: 45,
      },
      {
        slug: 'abs',
        views: 10,
      },
      {
        slug: 'indirect',
        views: 7,
      },
      {
        slug: 'and',
        views: 6,
      },
      {
        slug: 'concatenate',
        views: 6,
      },
      {
        slug: 'text',
        views: 6,
      },
      {
        slug: 'sum',
        views: 5,
      },
      {
        slug: 'dcounta',
        views: 4,
      },
      {
        slug: 'degrees',
        views: 4,
      },
      {
        slug: 'find',
        views: 4,
      },
    ],
    'function-excel': [
      {
        slug: 'trim-excel',
        views: 18,
      },
      {
        slug: 'abs-excel',
        views: 13,
      },
      {
        slug: 'eomonth-excel',
        views: 7,
      },
      {
        slug: 'dcounta-excel',
        views: 5,
      },
      {
        slug: 'text-excel',
        views: 5,
      },
      {
        slug: 'vlookup-excel',
        views: 5,
      },
      {
        slug: 'radians-excel',
        views: 4,
      },
      {
        slug: 'address-excel',
        views: 3,
      },
      {
        slug: 'jis-excel',
        views: 3,
      },
      {
        slug: 'sumif-excel',
        views: 3,
      },
    ],
    'function-spread': [
      {
        slug: 'count-spread',
        views: 7,
      },
      {
        slug: 'abs-spread',
        views: 6,
      },
      {
        slug: 'cos-spread',
        views: 3,
      },
      {
        slug: 'row-spread',
        views: 3,
      },
      {
        slug: 'averagea-spread',
        views: 2,
      },
      {
        slug: 'counta-spread',
        views: 2,
      },
      {
        slug: 'countblank-spread',
        views: 2,
      },
      {
        slug: 'degrees-spread',
        views: 2,
      },
      {
        slug: 'dsum-spread',
        views: 2,
      },
      {
        slug: 'edate-spread',
        views: 2,
      },
    ],
    calc: [
      {
        slug: 'basic35',
        views: 3,
      },
      {
        slug: 'basic04',
        views: 2,
      },
      {
        slug: 'basic07',
        views: 2,
      },
      {
        slug: 'basic08',
        views: 2,
      },
      {
        slug: 'basic15',
        views: 2,
      },
      {
        slug: 'basic21',
        views: 2,
      },
      {
        slug: 'basic40',
        views: 2,
      },
      {
        slug: 'basic47',
        views: 2,
      },
    ],
  },
  monthly: {
    function: [
      {
        slug: 'vlookup',
        views: 54,
      },
      {
        slug: 'abs',
        views: 16,
      },
      {
        slug: 'indirect',
        views: 8,
      },
      {
        slug: 'text',
        views: 8,
      },
      {
        slug: 'and',
        views: 7,
      },
      {
        slug: 'concatenate',
        views: 7,
      },
      {
        slug: 'frequency',
        views: 7,
      },
      {
        slug: 'find',
        views: 6,
      },
      {
        slug: 'rounddown',
        views: 5,
      },
      {
        slug: 'sum',
        views: 5,
      },
    ],
    'function-excel': [
      {
        slug: 'trim-excel',
        views: 18,
      },
      {
        slug: 'abs-excel',
        views: 15,
      },
      {
        slug: 'eomonth-excel',
        views: 8,
      },
      {
        slug: 'and-excel',
        views: 7,
      },
      {
        slug: 'dcounta-excel',
        views: 6,
      },
      {
        slug: 'vlookup-excel',
        views: 6,
      },
      {
        slug: 'asc-excel',
        views: 5,
      },
      {
        slug: 'text-excel',
        views: 5,
      },
      {
        slug: 'weekday-excel',
        views: 5,
      },
      {
        slug: 'workday-excel',
        views: 5,
      },
    ],
    'function-spread': [
      {
        slug: 'vlookup-spread',
        views: 11,
      },
      {
        slug: 'count-spread',
        views: 9,
      },
      {
        slug: 'abs-spread',
        views: 7,
      },
      {
        slug: 'and-spread',
        views: 3,
      },
      {
        slug: 'averagea-spread',
        views: 3,
      },
      {
        slug: 'cos-spread',
        views: 3,
      },
      {
        slug: 'counta-spread',
        views: 3,
      },
      {
        slug: 'dcount-spread',
        views: 3,
      },
      {
        slug: 'degrees-spread',
        views: 3,
      },
      {
        slug: 'hlookup-spread',
        views: 3,
      },
    ],
    calc: [
      {
        slug: 'basic47',
        views: 7,
      },
      {
        slug: 'basic01',
        views: 5,
      },
      {
        slug: 'basic04',
        views: 5,
      },
      {
        slug: 'technic02',
        views: 5,
      },
      {
        slug: 'basic08',
        views: 4,
      },
      {
        slug: 'basic35',
        views: 4,
      },
      {
        slug: 'basic02',
        views: 3,
      },
      {
        slug: 'basic07',
        views: 3,
      },
      {
        slug: 'basic09',
        views: 3,
      },
      {
        slug: 'basic11',
        views: 3,
      },
    ],
  },
  annual: {
    function: [
      {
        slug: 'vlookup',
        views: 541,
      },
      {
        slug: 'countif',
        views: 421,
      },
      {
        slug: 'text',
        views: 335,
      },
      {
        slug: 'indirect',
        views: 285,
      },
      {
        slug: 'lookup',
        views: 262,
      },
      {
        slug: 'sumif',
        views: 255,
      },
      {
        slug: 'weekday',
        views: 231,
      },
      {
        slug: 'concatenate',
        views: 220,
      },
      {
        slug: 'index8',
        views: 204,
      },
      {
        slug: 'if',
        views: 203,
      },
    ],
    'function-excel': [
      {
        slug: 'log10-excel',
        views: 49,
      },
      {
        slug: 'log-excel',
        views: 42,
      },
      {
        slug: 'index-excel',
        views: 41,
      },
      {
        slug: 'sign-excel',
        views: 34,
      },
      {
        slug: 'weekday-excel',
        views: 34,
      },
      {
        slug: 'countif-excel',
        views: 32,
      },
      {
        slug: 'vlookup-excel',
        views: 31,
      },
      {
        slug: 'edate-excel',
        views: 30,
      },
      {
        slug: 'year-excel',
        views: 30,
      },
      {
        slug: 'degrees-excel',
        views: 29,
      },
    ],
    'function-spread': [
      {
        slug: 'count-spread',
        views: 313,
      },
      {
        slug: 'counta-spread',
        views: 235,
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
        views: 167,
      },
      {
        slug: 'if-spread',
        views: 146,
      },
      {
        slug: 'index-spread',
        views: 140,
      },
      {
        slug: 'countblank-spread',
        views: 136,
      },
      {
        slug: 'offset-spread',
        views: 129,
      },
      {
        slug: 'not-spread',
        views: 114,
      },
    ],
    calc: [
      {
        slug: 'basic35',
        views: 229,
      },
      {
        slug: 'basic23',
        views: 217,
      },
      {
        slug: 'basic19',
        views: 149,
      },
      {
        slug: 'basic34',
        views: 116,
      },
      {
        slug: 'technic02',
        views: 108,
      },
      {
        slug: 'basic21',
        views: 94,
      },
      {
        slug: 'basic30',
        views: 94,
      },
      {
        slug: 'basic43',
        views: 80,
      },
      {
        slug: 'basic27',
        views: 73,
      },
      {
        slug: 'basic22',
        views: 71,
      },
    ],
  },
};

export const siteRanking: RankingEntry[] = siteRankingsByPeriod[DEFAULT_RANKING_PERIOD];

export const categoryRankings: Record<string, RankingEntry[]> =
  categoryRankingsByPeriod[DEFAULT_RANKING_PERIOD];
