import data from "./articles.json" with { type: "json" };

interface TextBlock {
  type: "paragraph" | "heading";
  text: string;
}

interface CtaBlock {
  type: "cta";
  title?: string;
  text: string;
}

interface PdfBlock {
  type: "pdf";
  text: string;
  href: string;
}

interface TableBlock {
  type: "table";
  headers: string[];
  rows: string[][];
}

export type ArticleBlock = TextBlock | CtaBlock | PdfBlock | TableBlock;

interface Article {
  id?: number;
  slug: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  date?: string;
  content: ArticleBlock[];
}

function hasText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function localFile(path: unknown): path is string {
  return hasText(path) && /^\/(?:[\w-]+\/)*[\w.-]+\.[a-z0-9]+$/i.test(path);
}

function validBlock(block: ArticleBlock) {
  switch (block?.type) {
    case "heading":
    case "paragraph":
      return hasText(block.text);
    case "cta":
      return hasText(block.text) && (block.title === undefined || hasText(block.title));
    case "pdf":
      return hasText(block.text) && localFile(block.href) && /\.pdf$/i.test(block.href);
    case "table":
      return Array.isArray(block.headers) && block.headers.length > 0 &&
        block.headers.every(hasText) && Array.isArray(block.rows) &&
        block.rows.length > 0 && block.rows.every((row) =>
          Array.isArray(row) && row.length === block.headers.length &&
          row.every((cell) => typeof cell === "string")
        );
    default:
      return false;
  }
}

// Эту проверку используют и сборка, и приложение.
function readArticles(records: Article[]) {
  const slugs = new Set<string>();
  for (const [index, article] of records.entries()) {
    const label = "articles.json, статья №" + (index + 1);
    if (!hasText(article?.slug) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(article.slug)) {
      throw new Error(label + ": для slug используйте строчные латинские буквы, цифры и дефисы");
    }
    if (slugs.has(article.slug)) {
      throw new Error(label + ": повторяется slug " + article.slug);
    }
    slugs.add(article.slug);
    for (const field of ["title", "category", "description"] as const) {
      if (!hasText(article[field])) throw new Error(label + ": заполните " + field);
    }
    if (article.image !== undefined && !localFile(article.image)) {
      throw new Error(label + ": укажите путь к обложке, например /plant.webp");
    }
    if (article.date !== undefined && !hasText(article.date)) {
      throw new Error(label + ": укажите дату текстом");
    }
    if (!Array.isArray(article.content) || !article.content.length) {
      throw new Error(label + ": добавьте блоки в content");
    }
    article.content.forEach((block, i) => {
      if (!validBlock(block)) throw new Error(label + ": проверьте блок №" + (i + 1));
    });
  }
  return records;
}

export const articles = readArticles(data as Article[]);
