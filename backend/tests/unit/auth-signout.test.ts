import { HttpException } from "@nestjs/common";
import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";

import { AuthService, bearerToken } from "../../src/auth/auth.service";
import { db } from "../../src/db";
import { findSessionByToken } from "../../src/persistence/repository";
import { sessions } from "../../src/schema";

function testPassword(): string {
  return "Pw1-" + crypto.randomUUID();
}

describe("US-003 auth service signout", () => {
  it("ac006 revokes the session token so it can no longer be found", async () => {
    const service = new AuthService();
    const email = `noemi-${crypto.randomUUID()}@example.com`;
    const pw = testPassword();

    const signup = await service.signup({ email, password: pw });

    await service.signout(signup.token);

    const stored = await findSessionByToken(signup.token);
    expect(stored).toBeUndefined();
  });

  it("ac007 rejects reusing the same token after sign-out", async () => {
    const service = new AuthService();
    const email = `remy-${crypto.randomUUID()}@example.com`;
    const pw = testPassword();

    const signup = await service.signup({ email, password: pw });

    await service.signout(signup.token);

    let error: unknown;
    try {
      await service.signout(signup.token);
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(401);
    expect((error as HttpException).getResponse()).toMatchObject({ code: "NOT_SIGNED_IN" });
  });

  it("ac007 rejects signing out without a token", async () => {
    const service = new AuthService();

    let error: unknown;
    try {
      await service.signout(undefined);
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(401);
    expect((error as HttpException).getResponse()).toMatchObject({ code: "NOT_SIGNED_IN" });
  });

  it("ac007 rejects an idle-expired session token", async () => {
    const service = new AuthService();
    const email = `pia-${crypto.randomUUID()}@example.com`;
    const pw = testPassword();

    const signup = await service.signup({ email, password: pw });

    const database = await db();
    await database
      .update(sessions)
      .set({ expires_at: new Date(Date.now() - 1000) })
      .where(eq(sessions.token, signup.token));

    let error: unknown;
    try {
      await service.signout(signup.token);
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(401);
    expect((error as HttpException).getResponse()).toMatchObject({ code: "NOT_SIGNED_IN" });
  });

  it("extracts a bearer token from the Authorization header", () => {
    expect(bearerToken("Bearer abc123")).toBe("abc123");
    expect(bearerToken(undefined)).toBeUndefined();
    expect(bearerToken("")).toBeUndefined();
    expect(bearerToken("Basic xyz")).toBeUndefined();
  });
});
