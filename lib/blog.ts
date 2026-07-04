import "server-only";
import { eq, sql } from "drizzle-orm";
import { blogs, BlogRow, BlogContent, getDb } from "@/lib/db";

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
};

let initializationPromise: Promise<void> | null = null;

async function initializeBlogTable() {
  const db = getDb();

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS blogs (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(120) NOT NULL UNIQUE,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      author VARCHAR(120) NOT NULL,
      date VARCHAR(80) NOT NULL,
      read_time VARCHAR(80) NOT NULL,
      category VARCHAR(120) NOT NULL,
      content JSONB NOT NULL
    )
  `);
}

async function ensureBlogTable() {
  if (!initializationPromise) {
    initializationPromise = initializeBlogTable().catch((error) => {
      console.error("Blog database initialization failed:", error);
    });
  }

  await initializationPromise;
}

function parseContentString(input: string): string | null {
  const trimmed = input.trim();

  if (!trimmed) {
    return "";
  }

  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      return normalizeContent(parsed);
    } catch {
      // fall through to the fallback parsing below
    }
  }

  const quotedSegments = trimmed.match(/"((?:\\.|[^"\\])*)"/g);

  if (quotedSegments && quotedSegments.length > 1) {
    const text = quotedSegments
      .map((segment) => segment.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\"))
      .filter(Boolean)
      .join("\n\n");

    if (text) {
      return text;
    }
  }

  return null;
}

function normalizeContent(content: unknown): string {
  if (typeof content === "string") {
    return parseContentString(content) ?? content.trim();
  }

  if (Array.isArray(content)) {
    return content
      .map((entry) => normalizeContent(entry))
      .filter(Boolean)
      .join("\n\n");
  }

  if (!content || typeof content !== "object") {
    return "";
  }

  const record = content as Record<string, unknown>;

  if (typeof record.intro === "string" || Array.isArray(record.sections)) {
    const intro = typeof record.intro === "string" ? record.intro : "";
    const sections = Array.isArray(record.sections) ? record.sections : [];

    const sectionMarkdown = sections
      .filter((section) => section && typeof section === "object")
      .map((section) => {
        const sectionRecord = section as Record<string, unknown>;
        const heading = typeof sectionRecord.heading === "string" ? sectionRecord.heading : "";
        const body = typeof sectionRecord.body === "string" ? sectionRecord.body : "";
        return heading && body ? `## ${heading}\n\n${body}` : heading || body;
      })
      .filter(Boolean)
      .join("\n\n");

    return sectionMarkdown ? `${intro}\n\n${sectionMarkdown}` : intro;
  }

  if (typeof record.content === "string") {
    return normalizeContent(record.content);
  }

  return "";
}

function articleFromRow(article: BlogRow): BlogArticle {
  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    author: article.author,
    date: article.date,
    readTime: article.readTime,
    category: article.category,
    content: normalizeContent(article.content)
  };
}

export async function getAllArticles(): Promise<BlogArticle[]> {
  try {
    await ensureBlogTable();
    const rows = (await getDb().select().from(blogs).orderBy(blogs.id)) as BlogRow[] | undefined;

    if (!Array.isArray(rows)) {
      return [];
    }

    return rows.map(articleFromRow);
  } catch (error) {
    console.error("Blog database query failed:", error);
  }

  return [];
}

export async function getArticleBySlug(slug: string): Promise<BlogArticle | undefined> {
  try {
    await ensureBlogTable();
    const rows = (await getDb().select().from(blogs).where(eq(blogs.slug, slug))) as BlogRow[] | undefined;
    const article = rows?.[0];

    if (article) {
      return articleFromRow(article);
    }
  } catch (error) {
    console.error("Blog database lookup failed:", error);
  }

  return undefined;
}

export async function getRelatedArticles(currentSlug: string, limit = 2): Promise<BlogArticle[]> {
  const articles = await getAllArticles();
  return articles.filter((entry) => entry.slug !== currentSlug).slice(0, limit);
}
