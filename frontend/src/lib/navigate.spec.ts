import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { setSessionToken } from "@/lib/api";

import { requireSessionGuard } from "./navigate";

@Component({ selector: "test-protected", template: "protected page" })
class ProtectedStub {}

@Component({ selector: "test-sign-in", template: "sign-in page" })
class SignInStub {}

function setup() {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: "shelves", component: ProtectedStub, canActivate: [requireSessionGuard] },
        { path: "sign-in", component: SignInStub },
      ]),
    ],
  });
  return TestBed.inject(Router);
}

describe("requireSessionGuard", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("[AC-007] sends a protected route to the Sign in screen when there is no session", async () => {
    const router = setup();
    await router.navigateByUrl("/shelves");
    expect(router.url).toBe("/sign-in");
  });

  it("[AC-007] lets a protected route load when a session is present", async () => {
    setSessionToken(crypto.randomUUID());
    const router = setup();
    await router.navigateByUrl("/shelves");
    expect(router.url).toBe("/shelves");
  });
});
