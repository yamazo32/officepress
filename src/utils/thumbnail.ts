import fs from "node:fs";
import path from "node:path";

export function toThumb150Src(src?: string): string {
  if (!src) return "/images/no-image.svg";

  // クエリ文字列を除いたパスで拡張子の直前に -150x150 を付与
  const [cleanPath, query = ""] = src.split("?");
  const thumbCleanPath = cleanPath.replace(/(\.[^./]+)$/, "-150x150$1");

  // すでに -150x150 が付いている場合はそのまま返す
  if (cleanPath.endsWith("-150x150" + path.extname(cleanPath))) {
    return src;
  }

  // public/ 配下にある前提での存在確認
  const publicFile = path.join(
    process.cwd(),
    "public",
    thumbCleanPath.replace(/^\/+/, "")
  );

  if (fs.existsSync(publicFile)) {
    return `${thumbCleanPath}${query ? `?${query}` : ""}`;
  }

  // -150x150 が無ければ元の画像を返す
  return src;
}
