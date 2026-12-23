import { HttpException } from "@nestjs/common";
import { describe, expect, it } from "vitest";

import { AuthService } from "../../src/auth/auth.service";

describe("US-002 auth service signin", () => {
  it("ac004 signs in with correct email and password", async () => {
    const service = new AuthService();
    const email = `alice-${crypto.randomUUID()}@example.com`;
    const password = "Str0ngP@ss1";

    await service.signup({ email, password });
    const result = await service.signin({ email, password });

    expect(result.token).toEqual(expect.any(String));
    expect(result.userId).toEqual(expect.any(String));
    expect(result.email).toBe(email);
  });

  it("ac005 rejects a wrong password with a generic message", async () => {
    const service = new AuthService();
    const email = `bob-${crypto.randomUUID()}@example.com`;

    await service.signup({ email, password: "Str0ngP@ss1" });

    let error: unknown;
    try {
      await service.signin({ email, password: "WrongPass9" });
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(401);
    expect((error as HttpException).getResponse()).toMatchObject({ code: "INVALID_CREDENTIALS" });
  });

  it("ac005 rejects an unknown email with the same generic message", async () => {
    const service = new AuthService();
    const email = `unknown-${crypto.randomUUID()}@example.com`;

    let error: unknown;
    try {
      await service.signin({ email, password: "Whatever123" });
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(401);
    expect((error as HttpException).getResponse()).toMatchObject({ code: "INVALID_CREDENTIALS" });
  });
});
