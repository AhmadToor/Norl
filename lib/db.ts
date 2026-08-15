import "server-only";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from 'drizzle-orm';
import { jsonb, pgTable, serial, text, timestamp, varchar, integer, uniqueIndex, index} from "drizzle-orm/pg-core";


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

export const userAnalytics = pgTable(
  "user_analytics",
  {
    id: serial("id").primaryKey(),
    userEmail: varchar("user_email", { length: 255 }).notNull(),
    date: varchar("date", { length: 10 }).notNull(), // Format: YYYY-MM-DD
    invoiceCount: integer("invoice_count").default(0).notNull(),
    proposalCount: integer("proposal_count").default(0).notNull(),
    totalInvoiceValue: integer("total_invoice_value_cents").default(0).notNull(), // Store in cents to avoid float bugs
    totalProposalValue: integer("total_proposal_value_cents").default(0).notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("user_date_idx").on(table.userEmail, table.date),
  ]
);

export const analyticsEvents = pgTable(
  "analytics_events",
  {
    id: serial("id").primaryKey(),
    userEmail: varchar("user_email", { length: 255 }).notNull(),
    eventType: varchar("event_type", { length: 50 }).notNull(), // e.g., 'invoice_created', 'proposal_downloaded'
    entityId: text("entity_id"), // e.g., proposal or invoice ID
    metadata: jsonb("metadata").$type<{
      amount?: number;
      clientName?: string;
      documentTitle?: string;
      format?: string;
    }>(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("event_user_email_idx").on(table.userEmail),
    index("event_type_idx").on(table.eventType),
    index("event_created_at_idx").on(table.createdAt),
  ]
);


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

let analyticsInitPromise: Promise<void> | null = null;

async function initializeAnalyticsTables() {
  const db = getDb();

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS analytics_events (
      id SERIAL PRIMARY KEY,
      user_email VARCHAR(255) NOT NULL,
      event_type VARCHAR(50) NOT NULL,
      entity_id TEXT,
      metadata JSONB,
      created_at TIMESTAMP DEFAULT now() NOT NULL
    );
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS user_analytics (
      id SERIAL PRIMARY KEY,
      user_email VARCHAR(255) NOT NULL,
      date VARCHAR(10) NOT NULL,
      invoice_count INTEGER DEFAULT 0 NOT NULL,
      proposal_count INTEGER DEFAULT 0 NOT NULL,
      total_invoice_value_cents INTEGER DEFAULT 0 NOT NULL,
      total_proposal_value_cents INTEGER DEFAULT 0 NOT NULL,
      updated_at TIMESTAMP DEFAULT now() NOT NULL,
      UNIQUE (user_email, date)
    );
  `);
}

async function ensureAnalyticsTables() {
  if (!analyticsInitPromise) {
    analyticsInitPromise = initializeAnalyticsTables().catch((err) => {
      // Log and swallow init errors — analytics should be non-fatal.
      // eslint-disable-next-line no-console
      console.error('Analytics table initialization failed:', err);
    });
  }

  await analyticsInitPromise;
}

// Records an analytics event and updates daily user aggregates.
export async function recordAnalyticsEvent(opts: {
  userEmail: string;
  eventType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
}) {
  const { userEmail, eventType, entityId, metadata } = opts;
  const db = getDb();
  const today = new Date().toISOString().slice(0, 10);

  // Ensure analytics tables exist (best-effort)
  try {
    await ensureAnalyticsTables();
  } catch (err) {
    // initialization errors are already logged inside ensureAnalyticsTables
  }

  // Insert event (best-effort). Use try/catch to avoid throwing to callers.
  try {
    await db.insert(analyticsEvents).values({
      userEmail,
      eventType,
      entityId: entityId ?? null,
      metadata: metadata ?? null,
    });
  } catch (err) {
    // Log and continue — analytics should not block main flows.
    // eslint-disable-next-line no-console
    console.error('Failed to insert analytics event', err);
  }

  // Update daily aggregates depending on event type.
  try {
    if (eventType.includes('invoice')) {
      const amount = typeof metadata?.amount === 'number' ? Math.round(metadata.amount) : 0;
      await db.insert(userAnalytics)
        .values({
          userEmail,
          date: today,
          invoiceCount: 1,
          totalInvoiceValue: amount,
        })
        .onConflictDoUpdate({
          target: [userAnalytics.userEmail, userAnalytics.date],
          set: {
            invoiceCount: sql`${userAnalytics.invoiceCount} + 1`,
            totalInvoiceValue: sql`${userAnalytics.totalInvoiceValue} + ${amount}`,
            updatedAt: sql`now()`,
          },
        });
    } else if (eventType.includes('proposal')) {
      const amount = typeof metadata?.amount === 'number' ? Math.round(metadata.amount) : 0;
      await db.insert(userAnalytics)
        .values({
          userEmail,
          date: today,
          proposalCount: 1,
          totalProposalValue: amount,
        })
        .onConflictDoUpdate({
          target: [userAnalytics.userEmail, userAnalytics.date],
          set: {
            proposalCount: sql`${userAnalytics.proposalCount} + 1`,
            totalProposalValue: sql`${userAnalytics.totalProposalValue} + ${amount}`,
            updatedAt: sql`now()`,
          },
        });
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to update user analytics aggregate', err);
  }
}
