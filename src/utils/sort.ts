export interface DateSortablePost {
  data: {
    pubDate: Date | string;
  };
}

function toTimestamp(value: Date | string): number {
  const time = value instanceof Date ? value.getTime() : new Date(value).getTime();
  return Number.isNaN(time) ? 0 : time;
}

export function sortPostsByDateDesc<T extends DateSortablePost>(posts: readonly T[]): T[] {
  return [...posts].sort((a, b) => toTimestamp(b.data.pubDate) - toTimestamp(a.data.pubDate));
}
