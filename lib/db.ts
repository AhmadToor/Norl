import "server-only";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { jsonb, pgTable, serial, text, varchar } from "drizzle-orm/pg-core";

export type BlogSection = {
  heading: string;
  body: string;
};

export type BlogContent = {
  intro: string;
  sections: BlogSection[];
};

export const blogs = pgTable("blogs", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  author: varchar("author", { length: 120 }).notNull(),
  date: varchar("date", { length: 80 }).notNull(),
  readTime: varchar("read_time", { length: 80 }).notNull(),
  category: varchar("category", { length: 120 }).notNull(),
  content: jsonb("content").notNull()
});

let pool: Pool | undefined;
let dbInstance: ReturnType<typeof drizzle> | undefined;

function getPool() {
  if (!pool) {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is required for blog database access.");
    }

    pool = new Pool({ connectionString: process.env.DATABASE_URL });
  }

  return pool;
}

export function getDb() {
  if (!dbInstance) {
    dbInstance = drizzle(getPool());
  }

  return dbInstance;
}

export type BlogRow = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  content: string | BlogContent;
};

export type BlogInsert = Omit<BlogRow, "id">;
