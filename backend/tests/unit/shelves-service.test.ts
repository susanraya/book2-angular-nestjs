import { HttpException } from "@nestjs/common";
import { describe, expect, it } from "vitest";

import { AuthService } from "../../src/auth/auth.service";
import { ShelvesService } from "../../src/shelves/shelves.service";

async function signedInToken(authService: AuthService): Promise<string> {
  const email = `reader-${crypto.randomUUID()}@example.com`;
  const pw = `Pw1-${crypto.randomUUID()}`;
  const { token } = await authService.signup({ email, password: pw });
  return token;
}

describe("US-006 shelves service", () => {
  it("ac012 creates a shelf under the signed-in person's account and lists it", async () => {
    const authService = new AuthService();
    const shelvesService = new ShelvesService();
    const token = await signedInToken(authService);

    const created = await shelvesService.createShelf(token, { name: "To Read" });
    expect(created.name).toBe("To Read");
    expect(created.id).toEqual(expect.any(String));

    const list = await shelvesService.listShelves(token);
    expect(list).toContainEqual({ id: created.id, name: "To Read" });
  });

  it("ac013 rejects an empty name without creating a shelf", async () => {
    const authService = new AuthService();
    const shelvesService = new ShelvesService();
    const token = await signedInToken(authService);

    let error: unknown;
    try {
      await shelvesService.createShelf(token, { name: "" });
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(400);
    expect((error as HttpException).getResponse()).toMatchObject({
      code: "SHELF_NAME_REQUIRED",
    });
    expect(await shelvesService.listShelves(token)).toEqual([]);
  });

  it("ac014 rejects a name longer than 100 characters without creating a shelf", async () => {
    const authService = new AuthService();
    const shelvesService = new ShelvesService();
    const token = await signedInToken(authService);
    const name = "A".repeat(101);

    let error: unknown;
    try {
      await shelvesService.createShelf(token, { name });
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(400);
    expect((error as HttpException).getResponse()).toMatchObject({
      code: "SHELF_NAME_TOO_LONG",
    });
    expect(await shelvesService.listShelves(token)).toEqual([]);
  });

  it("ac015 rejects a second shelf with a name already taken by the same person", async () => {
    const authService = new AuthService();
    const shelvesService = new ShelvesService();
    const token = await signedInToken(authService);

    await shelvesService.createShelf(token, { name: "Favorites" });

    let error: unknown;
    try {
      await shelvesService.createShelf(token, { name: "Favorites" });
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(409);
    expect((error as HttpException).getResponse()).toMatchObject({
      code: "SHELF_NAME_TAKEN",
    });

    const list = await shelvesService.listShelves(token);
    expect(list.filter((shelf) => shelf.name === "Favorites")).toHaveLength(1);
  });

  it("rejects listing and creating shelves without a signed-in session", async () => {
    const shelvesService = new ShelvesService();

    let error: unknown;
    try {
      await shelvesService.listShelves(undefined);
    } catch (caught) {
      error = caught;
    }
    expect((error as HttpException).getStatus()).toBe(401);
    expect((error as HttpException).getResponse()).toMatchObject({ code: "NOT_SIGNED_IN" });

    let createError: unknown;
    try {
      await shelvesService.createShelf("not-a-real-token", { name: "To Read" });
    } catch (caught) {
      createError = caught;
    }
    expect((createError as HttpException).getStatus()).toBe(401);
    expect((createError as HttpException).getResponse()).toMatchObject({ code: "NOT_SIGNED_IN" });
  });
});
