/**
 * Drizzle tables.
 *
 * Matches the approved data model: users, sessions, shelves and books. `db()` creates
 * every table exported from this module the first time it connects; there are no
 * migrations, so a change here must stay additive (never alter or drop a column).
 *
 * `createTable()` in `db.ts` builds `CREATE TABLE` from these columns without a `DEFAULT`
 * clause, so a generated id or timestamp is produced in application code with
 * `$defaultFn()` rather than with `.defaultRandom()` / `.defaultNow()` (a real `DEFAULT`,
 * which nothing here would ever create).
 */
import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

// `created_at` has millisecond resolution: two rows written within the same millisecond
// tie on it. This counter breaks that tie so an "order by created_at" stays deterministic
// (newest-first, oldest-first) even when two writes land in the same millisecond.
let nextSequence = 0;
function sequence(): number {
  nextSequence += 1;
  return nextSequence;
}

export const users = pgTable("users", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  email: varchar("email", { length: 320 }).notNull(),
  password_hash: text("password_hash").notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const sessions = pgTable("sessions", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  token: text("token").notNull(),
  user_id: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .$defaultFn(() => new Date()),
  expires_at: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export const shelves = pgTable(
  "shelves",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 100 }).notNull(),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [uniqueIndex("shelves_user_id_name_idx").on(table.user_id, table.name)],
);

export const books = pgTable("books", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  shelf_id: uuid("shelf_id")
    .notNull()
    .references(() => shelves.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 500 }).notNull(),
  author: varchar("author", { length: 500 }).notNull(),
  is_read: boolean("is_read")
    .notNull()
    .$defaultFn(() => false),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .$defaultFn(() => new Date()),
  sequence: integer("sequence")
    .notNull()
    .$defaultFn(() => sequence()),
});
