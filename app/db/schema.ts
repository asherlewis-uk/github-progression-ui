import {
  mysqlTable,
  serial,
  varchar,
  text,
  timestamp,
  bigint,
  mysqlEnum,
} from "drizzle-orm/mysql-core";

export const projects = mysqlTable("projects", {
  id: serial("id").primaryKey(),
  githubId: bigint("github_id", { mode: "number", unsigned: true })
    .notNull()
    .unique(),
  name: varchar("name", { length: 255 }).notNull(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  description: text("description"),
  language: varchar("language", { length: 100 }),
  stars: bigint("stars", { mode: "number", unsigned: true })
    .notNull()
    .default(0),
  forks: bigint("forks", { mode: "number", unsigned: true })
    .notNull()
    .default(0),
  openIssues: bigint("open_issues", { mode: "number", unsigned: true })
    .notNull()
    .default(0),
  defaultBranch: varchar("default_branch", { length: 100 }),
  htmlUrl: varchar("html_url", { length: 500 }).notNull(),
  isPrivate: bigint("is_private", { mode: "number", unsigned: true })
    .notNull()
    .default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  lastSyncedAt: timestamp("last_synced_at").notNull().defaultNow(),
});

export const contextNotes = mysqlTable("context_notes", {
  id: serial("id").primaryKey(),
  projectId: bigint("project_id", { mode: "number", unsigned: true }).notNull(),
  content: text("content").notNull(),
  tags: varchar("tags", { length: 500 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const reports = mysqlTable("reports", {
  id: serial("id").primaryKey(),
  projectId: bigint("project_id", { mode: "number", unsigned: true }),
  type: mysqlEnum("type", [
    "progress",
    "whats_next",
    "whats_done",
    "full_overview",
  ]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  dataSnapshot: text("data_snapshot"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
export type ContextNote = typeof contextNotes.$inferSelect;
export type NewContextNote = typeof contextNotes.$inferInsert;
export type Report = typeof reports.$inferSelect;
export type NewReport = typeof reports.$inferInsert;
