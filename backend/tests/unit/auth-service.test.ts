import { HttpException } from "@nestjs/common";
import { describe, expect, it } from "vitest";

import { AuthService } from "../../src/auth/auth.service";
import { findUserByEmail } from "../../src/persistence/repository";

describe("US-001 auth service signup", () => {
  it("ac001 creates an account, hashes the password and signs the user in", async () => {
    const service = new AuthService();
    const email = `alice-${crypto.randomUUID()}@example.com`;

    const result = await service.signup({ email, password: "Str0ngP@ss1" });

    expect(result.token).toEqual(expect.any(String));
    expect(result.userId).toEqual(expect.any(String));
    expect(result.email).toBe(email);

    const stored = await findUserByEmail(email);
    expect(stored).toBeDefined();
    expect(stored?.password_hash).not.toBe("Str0ngP@ss1");
    expect(stored?.password_hash.includes("Str0ngP@ss1")).toBe(false);
  });

  it("ac002 rejects sign up when the email is missing", async () => {
    const service = new AuthService();

    await expect(
      service.signup({ password: "Str0ngP@ss3" } as unknown as { email: string; password: string }),
    ).rejects.toMatchObject({
      response: { code: "EMAIL_REQUIRED" },
      status: 400,
    });
  });

  it("ac002 rejects sign up when the password is missing", async () => {
    const service = new AuthService();
    const email = `carol-${crypto.randomUUID()}@example.com`;

    let error: unknown;
    try {
      await service.signup({ email } as unknown as { email: string; password: string });
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(400);
    expect((error as HttpException).getResponse()).toMatchObject({ code: "PASSWORD_REQUIRED" });
  });

  it("ac003 rejects sign up when the email is already in use", async () => {
    const service = new AuthService();
    const email = `erin-${crypto.randomUUID()}@example.com`;

    await service.signup({ email, password: "Str0ngP@ss5" });

    let error: unknown;
    try {
      await service.signup({ email, password: "AnotherP@ss6" });
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(409);
    expect((error as HttpException).getResponse()).toMatchObject({ code: "EMAIL_ALREADY_IN_USE" });
  });
});
