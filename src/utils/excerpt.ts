export function createExcerpt(
  rawBody: string | undefined,
  maxLength = 120,
): string {
  if (!rawBody) return '';

  let text = rawBody
    // コードブロックを除去
    .replace(/```[\s\S]*?```/g, ' ')
    // Markdown画像 ![alt](url) を除去
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    // サンプルファイル案内ブロックを除去
    .replace(/【\[サンプルファイル\][\s\S]*?(?:\n\n|$)/g, ' ')
    // 見出し行（## 構文、#### VALUE(...) など）の記号を除去（見出し自体を省くなら行ごと除去）
    .replace(/^#{1,6}\s+(?:構文|問題|回答|結果)\s*$/gm, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    // Markdownリンク [text](url) をテキストのみに
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    // HTMLタグ（<span ...>、<kbd> など）を除去
    .replace(/<[^>]*>/g, '')
    // リスト・引用記号を除去
    .replace(/^[>\-*+]\s+/gm, '')
    // 強調記号を除去
    .replace(/(\*\*|__|\*|_|~~|`)/g, '')
    // 連続空白・改行をスペース1つに整理
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trimEnd()}…`;
}
