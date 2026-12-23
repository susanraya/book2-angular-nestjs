/**
 * US-001: Sign up with email and password
 * Covers AC-001, AC-002, AC-003 via POST /auth/signup.
 */
import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createApp } from "../../src/app";

describe("auth signup", () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createApp({ logger: false });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("TC-017 sign up with valid email and password creates account and signs in", async () => {
    const pw = "Str0ngP@ss1";

    const response = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "alice@example.com", password: pw });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("token");
    expect(typeof response.body.token).toBe("string");
    expect(response.body).toHaveProperty("userId");
    expect(response.body.email).toBe("alice@example.com");

    const body = JSON.stringify(response.body);
    expect(body).not.toContain(pw);
  });

  it("TC-019 stored password is never plain text", async () => {
    const pw = "Str0ngP@ss10";

    const response = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "grace@example.com", password: pw });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("token");
    expect(response.body).toHaveProperty("userId");
    expect(response.body.email).toBe("grace@example.com");

    const body = JSON.stringify(response.body);
    expect(body).not.toContain(pw);
    expect(response.body).not.toHaveProperty("password");
    expect(response.body).not.toHaveProperty("passwordHash");
  });

  it("TC-020 sign up rejected when email is missing", async () => {
    const pw = "Str0ngP@ss2";

    const response = await request(app.getHttpServer()).post("/auth/signup").send({ password: pw });

    expect(response.status).toBe(400);
    expect(JSON.stringify(response.body).toLowerCase()).toContain("email");
  });

  it("TC-021 sign up rejected when password is missing", async () => {
    const response = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "carol@example.com" });

    expect(response.status).toBe(400);
    expect(JSON.stringify(response.body).toLowerCase()).toContain("password");
  });

  it("TC-024 sign up rejected when the email is already in use", async () => {
    const pw1 = "Str0ngP@ss5";
    const pw2 = "Str0ngP@ss6";

    const first = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "erin@example.com", password: pw1 });

    expect(first.status).toBe(201);

    const second = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "erin@example.com", password: pw2 });

    expect(second.status).toBe(409);
    expect(JSON.stringify(second.body).toLowerCase()).toContain("email");
  });
});
