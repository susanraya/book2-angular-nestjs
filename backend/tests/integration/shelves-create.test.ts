/**
 * US-006: Create a shelf
 * Covers AC-012, AC-013, AC-014, AC-015 via POST /shelves and GET /shelves.
 */
import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createApp } from "../../src/app";

describe("shelves create", () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createApp({ logger: false });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  async function signUp(email: string, pw: string) {
    const signup = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email, password: pw });

    expect(signup.status).toBe(201);
    expect(signup.body).toHaveProperty("token");

    return signup.body.token as string;
  }

  it("TC-028 create shelf with valid name", async () => {
    const pw = "Str0ngP@ss1";
    const tok = await signUp("nina.carlsen@example.com", pw);

    const create = await request(app.getHttpServer())
      .post("/shelves")
      .set("Authorization", `Bearer ${tok}`)
      .send({ name: "To Read" });

    expect(create.status).toBe(201);
    expect(create.body).toHaveProperty("id");
    expect(create.body.name).toBe("To Read");

    const list = await request(app.getHttpServer())
      .get("/shelves")
      .set("Authorization", `Bearer ${tok}`);

    expect(list.status).toBe(200);
    expect(Array.isArray(list.body)).toBe(true);
    expect(list.body.some((shelf: { name: string }) => shelf.name === "To Read")).toBe(true);
  });

  it("TC-030 reject shelf creation with empty name", async () => {
    const pw = "Str0ngP@ss2";
    const tok = await signUp("liam.fenwick@example.com", pw);

    const create = await request(app.getHttpServer())
      .post("/shelves")
      .set("Authorization", `Bearer ${tok}`)
      .send({ name: "" });

    expect(create.status).toBe(400);
    expect(JSON.stringify(create.body).toLowerCase()).toContain("name");

    const list = await request(app.getHttpServer())
      .get("/shelves")
      .set("Authorization", `Bearer ${tok}`);

    expect(list.status).toBe(200);
    expect(list.body).toEqual([]);
  });

  it("TC-032 reject shelf creation with name over 100 characters", async () => {
    const pw = "Str0ngP@ss3";
    const tok = await signUp("priya.nandan@example.com", pw);
    const longName = "A".repeat(101);

    const create = await request(app.getHttpServer())
      .post("/shelves")
      .set("Authorization", `Bearer ${tok}`)
      .send({ name: longName });

    expect(create.status).toBe(400);
    expect(JSON.stringify(create.body).toLowerCase()).toContain("100");

    const list = await request(app.getHttpServer())
      .get("/shelves")
      .set("Authorization", `Bearer ${tok}`);

    expect(list.status).toBe(200);
    expect(list.body).toEqual([]);
  });

  it("TC-034 reject duplicate shelf name", async () => {
    const pw = "Str0ngP@ss4";
    const tok = await signUp("aaron.kent@example.com", pw);

    const first = await request(app.getHttpServer())
      .post("/shelves")
      .set("Authorization", `Bearer ${tok}`)
      .send({ name: "Favorites" });

    expect(first.status).toBe(201);
    expect(first.body.name).toBe("Favorites");

    const second = await request(app.getHttpServer())
      .post("/shelves")
      .set("Authorization", `Bearer ${tok}`)
      .send({ name: "Favorites" });

    expect(second.status).toBe(409);
    expect(JSON.stringify(second.body).toLowerCase()).toContain("name");

    const list = await request(app.getHttpServer())
      .get("/shelves")
      .set("Authorization", `Bearer ${tok}`);

    expect(list.status).toBe(200);
    const favorites = list.body.filter((shelf: { name: string }) => shelf.name === "Favorites");
    expect(favorites.length).toBe(1);
  });
});
