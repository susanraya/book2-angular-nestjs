import { describe, expect, it } from "vitest";

import {
  countBooksOnShelf,
  createBook,
  createSession,
  createShelf,
  createUser,
  deleteBook,
  deleteSessionByToken,
  deleteShelf,
  findBookById,
  findSessionByToken,
  findShelfById,
  findShelfByUserAndName,
  findUserByEmail,
  findUserById,
  listBooksByShelf,
  listShelvesByUser,
  moveBook,
  updateBookRead,
} from "../../src/persistence/repository";

describe("US-019 persistence repository", () => {
  it("ac036 retrieves a created user exactly as it was written", async () => {
    const email = `reader-${crypto.randomUUID()}@example.com`;
    const created = await createUser({ email, password_hash: "hashed-value" });

    const byId = await findUserById(created.id);
    const byEmail = await findUserByEmail(email);

    expect(byId).toEqual(created);
    expect(byEmail).toEqual(created);
  });

  it("ac036 retrieves a session created for a user", async () => {
    const user = await createUser({
      email: `reader-${crypto.randomUUID()}@example.com`,
      password_hash: "hashed-value",
    });
    const token = `tok-${crypto.randomUUID()}`;
    const expires_at = new Date(Date.now() + 60_000);

    const created = await createSession({ user_id: user.id, token, expires_at });
    const found = await findSessionByToken(token);
    expect(found).toEqual(created);

    await deleteSessionByToken(token);
    expect(await findSessionByToken(token)).toBeUndefined();
  });

  it("ac036 retrieves shelves and their book counts exactly as left them", async () => {
    const user = await createUser({
      email: `reader-${crypto.randomUUID()}@example.com`,
      password_hash: "hashed-value",
    });
    const shelf = await createShelf({ user_id: user.id, name: "Sci-Fi" });

    await createBook({ shelf_id: shelf.id, title: "Dune", author: "Frank Herbert" });
    await createBook({ shelf_id: shelf.id, title: "Hyperion", author: "Dan Simmons" });

    const found = await findShelfById(shelf.id);
    expect(found).toEqual(shelf);
    expect(await findShelfByUserAndName(user.id, "Sci-Fi")).toEqual(shelf);

    const shelves = await listShelvesByUser(user.id);
    expect(shelves).toEqual([{ ...shelf, bookCount: 2 }]);
  });

  it("ac036 retrieves books newest-first with their read status kept across calls", async () => {
    const user = await createUser({
      email: `reader-${crypto.randomUUID()}@example.com`,
      password_hash: "hashed-value",
    });
    const shelf = await createShelf({ user_id: user.id, name: "Classics" });

    const first = await createBook({ shelf_id: shelf.id, title: "1984", author: "Orwell" });
    const second = await createBook({
      shelf_id: shelf.id,
      title: "Brave New World",
      author: "Huxley",
    });

    expect(await countBooksOnShelf(shelf.id)).toBe(2);
    expect(await listBooksByShelf(shelf.id)).toEqual([second, first]);

    const marked = await updateBookRead(first.id, true);
    expect(marked?.is_read).toBe(true);
    expect((await findBookById(first.id))?.is_read).toBe(true);

    const otherShelf = await createShelf({ user_id: user.id, name: "Moved" });
    const moved = await moveBook(second.id, otherShelf.id);
    expect(moved?.shelf_id).toBe(otherShelf.id);
    expect((await findBookById(second.id))?.shelf_id).toBe(otherShelf.id);

    await deleteBook(first.id);
    expect(await findBookById(first.id)).toBeUndefined();
    expect(await countBooksOnShelf(shelf.id)).toBe(0);
  });

  it("ac036 deleting a shelf removes it", async () => {
    const user = await createUser({
      email: `reader-${crypto.randomUUID()}@example.com`,
      password_hash: "hashed-value",
    });
    const shelf = await createShelf({ user_id: user.id, name: "Temp" });

    await deleteShelf(shelf.id);
    expect(await findShelfById(shelf.id)).toBeUndefined();
  });
});
