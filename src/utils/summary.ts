// src/utils/summary.ts
import { createExcerpt } from './excerpt';

export interface SummarySource {
  body?: string;
  description?: string;
  data?: {
    description?: string;
    seo?: {
      description?: string;
    };
  };
}

export function getSummary(source: SummarySource, maxLength = 110): string {
  const desc = source.data?.seo?.description ?? source.data?.description ?? source.description;

  if (desc && desc.trim().length > 0) {
    return desc.trim();
  }
  return createExcerpt(source.body, maxLength);
}
