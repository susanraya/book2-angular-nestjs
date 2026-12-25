/**
 * PostgreSQL-backed repository for users, sessions, shelves and books (US-019).
 *
 * Every other component reads and writes this app's data exclusively through these
 * functions: a row that goes in through one of them and comes back out through another
 * is retrieved exactly as it was written, which is what AC-036 asks for. There is no
 * in-memory fallback for data -- `db()` itself falls back to an in-memory PostgreSQL
 * (PGlite) when `DATABASE_URL` is not set, which is how tests and local runs work with
 * no database server at all.
 */
import { and, asc, count, desc, eq } from "drizzle-orm";

import { db } from "../db";
import { books, sessions, shelves, users } from "../schema";

export type User = typeof users.$inferSelect;
export type Session = typeof sessions.$inferSelect;
export type Shelf = typeof shelves.$inferSelect;
export type Book = typeof books.$inferSelect;

export type ShelfWithBookCount = Shelf & { bookCount: number };

// -- users --------------------------------------------------------------

export async function createUser(input: { email: string; password_hash: string }): Promise<User> {
  const database = await db();
  const [row] = await database.insert(users).values(input).returning();
  return row;
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  const database = await db();
  const [row] = await database.select().from(users).where(eq(users.email, email));
  return row;
}

export async function findUserById(id: string): Promise<User | undefined> {
  const database = await db();
  const [row] = await database.select().from(users).where(eq(users.id, id));
  return row;
}

// -- sessions -------------------------------------------------------------

export async function createSession(input: {
  user_id: string;
  token: string;
  expires_at: Date;
}): Promise<Session> {
  const database = await db();
  const [row] = await database.insert(sessions).values(input).returning();
  return row;
}

export async function findSessionByToken(token: string): Promise<Session | undefined> {
  const database = await db();
  const [row] = await database.select().from(sessions).where(eq(sessions.token, token));
  return row;
}

export async function deleteSessionByToken(token: string): Promise<void> {
  const database = await db();
  await database.delete(sessions).where(eq(sessions.token, token));
}

// -- shelves --------------------------------------------------------------

export async function createShelf(input: { user_id: string; name: string }): Promise<Shelf> {
  const database = await db();
  const [row] = await database.insert(shelves).values(input).returning();
  return row;
}

export async function findShelfById(id: string): Promise<Shelf | undefined> {
  const database = await db();
  const [row] = await database.select().from(shelves).where(eq(shelves.id, id));
  return row;
}

export async function findShelfByUserAndName(
  user_id: string,
  name: string,
): Promise<Shelf | undefined> {
  const database = await db();
  const [row] = await database
    .select()
    .from(shelves)
    .where(and(eq(shelves.user_id, user_id), eq(shelves.name, name)));
  return row;
}

export async function listShelvesByUser(user_id: string): Promise<ShelfWithBookCount[]> {
  const database = await db();
  const rows = await database
    .select({
      id: shelves.id,
      user_id: shelves.user_id,
      name: shelves.name,
      created_at: shelves.created_at,
      bookCount: count(books.id),
    })
    .from(shelves)
    .leftJoin(books, eq(books.shelf_id, shelves.id))
    .where(eq(shelves.user_id, user_id))
    .groupBy(shelves.id)
    .orderBy(asc(shelves.created_at));
  return rows.map((row) => ({ ...row, bookCount: Number(row.bookCount) }));
}

export async function deleteShelf(id: string): Promise<void> {
  const database = await db();
  await database.delete(shelves).where(eq(shelves.id, id));
}

// -- books --------------------------------------------------------------

export async function createBook(input: {
  shelf_id: string;
  title: string;
  author: string;
}): Promise<Book> {
  const database = await db();
  const [row] = await database.insert(books).values(input).returning();
  return row;
}

export async function findBookById(id: string): Promise<Book | undefined> {
  const database = await db();
  const [row] = await database.select().from(books).where(eq(books.id, id));
  return row;
}

export async function listBooksByShelf(shelf_id: string): Promise<Book[]> {
  const database = await db();
  return database
    .select()
    .from(books)
    .where(eq(books.shelf_id, shelf_id))
    .orderBy(desc(books.created_at), desc(books.sequence));
}

export async function countBooksOnShelf(shelf_id: string): Promise<number> {
  const database = await db();
  const [row] = await database
    .select({ total: count() })
    .from(books)
    .where(eq(books.shelf_id, shelf_id));
  return Number(row?.total ?? 0);
}

export async function updateBookRead(id: string, is_read: boolean): Promise<Book | undefined> {
  const database = await db();
  const [row] = await database.update(books).set({ is_read }).where(eq(books.id, id)).returning();
  return row;
}

export async function moveBook(id: string, shelf_id: string): Promise<Book | undefined> {
  const database = await db();
  const [row] = await database.update(books).set({ shelf_id }).where(eq(books.id, id)).returning();
  return row;
}

export async function deleteBook(id: string): Promise<void> {
  const database = await db();
  await database.delete(books).where(eq(books.id, id));
}
