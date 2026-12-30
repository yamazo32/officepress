import fs from 'node:fs';
import path from 'node:path';
import { withBase } from './url';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const NO_IMAGE_PATH = '/images/no-image.svg';

function isExternalOrDataUrl(value: string): boolean {
  return /^(https?:\/\/|data:|blob:)/i.test(value);
}

function resolveInsidePublic(relativePath: string): string | null {
  const normalized = relativePath.replace(/^\/+/, '');
  const resolved = path.resolve(PUBLIC_DIR, normalized);
  if (resolved === PUBLIC_DIR || !resolved.startsWith(PUBLIC_DIR + path.sep)) {
    return null;
  }
  return resolved;
}

export function toThumb150Src(src?: string): string {
  const trimmed = src?.trim();
  if (!trimmed) return withBase(NO_IMAGE_PATH);

  if (isExternalOrDataUrl(trimmed)) {
    return trimmed;
  }

  const [cleanPath, query = ''] = trimmed.split('?');
  const ext = path.extname(cleanPath);
  const querySuffix = query ? `?${query}` : '';

  // すでに -150x150 が付いている場合
  if (ext && cleanPath.endsWith(`-150x150${ext}`)) {
    const existing = resolveInsidePublic(cleanPath);
    if (existing && fs.existsSync(existing)) {
      return withBase(`${cleanPath}${querySuffix}`);
    }
    return withBase(NO_IMAGE_PATH);
  }

  // -150x150 の存在確認
  if (ext) {
    const thumbCleanPath = cleanPath.replace(/(\.[^./]+)$/, '-150x150$1');
    const thumbFile = resolveInsidePublic(thumbCleanPath);
    if (thumbFile && fs.existsSync(thumbFile)) {
      return withBase(`${thumbCleanPath}${querySuffix}`);
    }
  }

  // 元画像の存在確認（無ければ no-image にフォールバック）
  const originalFile = resolveInsidePublic(cleanPath);
  if (originalFile && fs.existsSync(originalFile)) {
    return withBase(`${cleanPath}${querySuffix}`);
  }

  return withBase(NO_IMAGE_PATH);
}
