import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { BetaAnalyticsDataClient } from '@google-analytics/data';
import { GoogleAuth } from 'google-auth-library';
import * as prettier from 'prettier';

const PROPERTY_ID = '397082497';
const KEY_FILE = path.join(
  os.homedir(),
  '.secrets/officepress-ga4-reader',
  'officepress-ga4-ranking-ad7a4c3a7868.json',
);
const TOP_N = 10;

const CATEGORIES = ['function', 'function-excel', 'function-spread', 'calc'];

const PERIOD_CONFIGS = [
  { key: 'weekly', startDate: '7daysAgo' },
  { key: 'monthly', startDate: '30daysAgo' },
  { key: 'annual', startDate: '365daysAgo' },
];

function isExcludedPath(pagePath) {
  if (!pagePath || pagePath === '/') return true;

  const segments = pagePath
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);
  if (segments.length === 0) return true;

  if (segments[0] === 'tag' || segments.includes('page')) return true;
  if (segments.length < 2) return true;

  const lastSegment = segments.at(-1);
  if (CATEGORIES.includes(lastSegment)) return true;

  return false;
}

function detectCategory(pagePath) {
  const segments = pagePath
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);
  for (const cat of CATEGORIES) {
    const idx = segments.indexOf(cat);
    if (idx !== -1 && idx < segments.length - 1) {
      return cat;
    }
  }
  return null;
}

function extractSlug(pagePath) {
  const segments = pagePath
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);
  return segments.at(-1) ?? '';
}

const auth = new GoogleAuth({
  keyFilename: KEY_FILE,
  scopes: ['https://www.googleapis.com/auth/analytics.readonly'],
});

const analyticsDataClient = new BetaAnalyticsDataClient({ auth });

async function fetchPeriodRanking(startDate) {
  const [response] = await analyticsDataClient.runReport({
    property: `properties/${PROPERTY_ID}`,
    dateRanges: [{ startDate, endDate: 'today' }],
    dimensions: [{ name: 'pagePath' }],
    metrics: [{ name: 'screenPageViews' }],
    limit: 200,
  });

  const siteMap = new Map();
  const categoryMaps = Object.fromEntries(CATEGORIES.map((c) => [c, new Map()]));

  for (const row of response.rows ?? []) {
    const pagePath = row.dimensionValues?.[0]?.value ?? '';
    const views = Number(row.metricValues?.[0]?.value ?? 0);

    if (isExcludedPath(pagePath)) continue;

    const slug = extractSlug(pagePath);
    if (!slug) continue;

    siteMap.set(slug, (siteMap.get(slug) ?? 0) + views);

    const category = detectCategory(pagePath);
    if (category) {
      const catMap = categoryMaps[category];
      catMap.set(slug, (catMap.get(slug) ?? 0) + views);
    }
  }

  const toEntries = (map) =>
    [...map.entries()]
      .map(([slug, views]) => ({ slug, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, TOP_N);

  return {
    site: toEntries(siteMap),
    categories: Object.fromEntries(CATEGORIES.map((cat) => [cat, toEntries(categoryMaps[cat])])),
  };
}

async function run() {
  const siteRankingsByPeriod = {};
  const categoryRankingsByPeriod = {};

  for (const { key, startDate } of PERIOD_CONFIGS) {
    const result = await fetchPeriodRanking(startDate);
    siteRankingsByPeriod[key] = result.site;
    categoryRankingsByPeriod[key] = result.categories;
  }

  const outPath = path.resolve('src/data/rankings.ts');
  await fs.mkdir(path.dirname(outPath), { recursive: true });

  const rawContent = `export type RankingPeriod = 'weekly' | 'monthly' | 'annual';

export interface RankingEntry {
  slug: string;
  views?: number;
}

export const DEFAULT_RANKING_PERIOD: RankingPeriod = 'annual';

export const siteRankingsByPeriod: Record<RankingPeriod, RankingEntry[]> = ${JSON.stringify(siteRankingsByPeriod, null, 2)};

export const categoryRankingsByPeriod: Record<RankingPeriod, Record<string, RankingEntry[]>> = ${JSON.stringify(categoryRankingsByPeriod, null, 2)};

export const siteRanking: RankingEntry[] = siteRankingsByPeriod[DEFAULT_RANKING_PERIOD];

export const categoryRankings: Record<string, RankingEntry[]> = categoryRankingsByPeriod[DEFAULT_RANKING_PERIOD];
`;

  const prettierConfig = await prettier.resolveConfig(outPath);
  const formattedContent = await prettier.format(rawContent, {
    ...prettierConfig,
    filepath: outPath,
  });

  await fs.writeFile(outPath, formattedContent, 'utf8');
  console.log('Updated src/data/rankings.ts with weekly, monthly, and annual rankings.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
