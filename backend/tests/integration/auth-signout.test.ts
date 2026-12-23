/**
 * US-003: Sign out
 * Covers AC-006, AC-007 via POST /auth/signout.
 */
import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createApp } from "../../src/app";

describe("auth signout", () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createApp({ logger: false });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("TC-006 signing out ends the session and the token can no longer be used", async () => {
    const pw = "Str0ngP@ss1";

    const signup = await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "noemi.falk@example.com", password: pw });

    expect(signup.status).toBe(201);
    expect(signup.body).toHaveProperty("token");
    expect(signup.body).toHaveProperty("userId");
    expect(signup.body.email).toBe("noemi.falk@example.com");

    const tok = signup.body.token;

    const signout = await request(app.getHttpServer())
      .post("/auth/signout")
      .set("Authorization", `Bearer ${tok}`)
      .send();

    expect(signout.status).toBe(204);
    expect(signout.body).toEqual({});

    const reuse = await request(app.getHttpServer())
      .post("/auth/signout")
      .set("Authorization", `Bearer ${tok}`)
      .send();

    expect(reuse.status).toBe(401);
  });

  it("TC-007 signing out without a valid session is rejected", async () => {
    const response = await request(app.getHttpServer()).post("/auth/signout").send();

    expect(response.status).toBe(401);
  });
});
