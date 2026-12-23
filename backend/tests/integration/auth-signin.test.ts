/**
 * US-002: Sign in to my account
 * Covers AC-004, AC-005 via POST /auth/signin.
 */
import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createApp } from "../../src/app";

describe("auth signin", () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createApp({ logger: false });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("TC-001 sign in with correct email and password succeeds", async () => {
    const pw = "Passw0rd1!";

    const signup = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "alice@example.com", password: pw });

    expect(signup.status).toBe(201);

    const response = await request(app.getHttpServer())
      .post("/auth/signin")
      .send({ email: "alice@example.com", password: pw });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("token");
    expect(typeof response.body.token).toBe("string");
    expect(response.body.token.length).toBeGreaterThan(0);
    expect(response.body).toHaveProperty("userId");
    expect(response.body.email).toBe("alice@example.com");
  });

  it("TC-003 sign in with wrong password is rejected with a generic error", async () => {
    const pw = "Passw0rd1!";

    const signup = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "alice2@example.com", password: pw });

    expect(signup.status).toBe(201);

    const response = await request(app.getHttpServer())
      .post("/auth/signin")
      .send({ email: "alice2@example.com", password: "WrongPass9" });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message");
    expect(response.body.message.toLowerCase()).toContain("invalid email or password");
  });

  it("TC-004 sign in with an unknown email is rejected with the same generic error", async () => {
    const response = await request(app.getHttpServer())
      .post("/auth/signin")
      .send({ email: "unknown@example.com", password: "Whatever123" });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message");
    expect(response.body.message.toLowerCase()).toContain("invalid email or password");
  });
});
