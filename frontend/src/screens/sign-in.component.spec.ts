import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { api } from "@/api/client";
import { apiError, apiOk } from "@/api/test-responses";
import { getSessionToken } from "@/lib/api";

import Screen from "./sign-in.component";

vi.mock("@/api/client", () => ({ api: { GET: vi.fn(), POST: vi.fn() } }));

function setup() {
  TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(Screen);
  fixture.autoDetectChanges(true);
  return fixture;
}

function fill(fixture: ReturnType<typeof setup>, email: string, password: string) {
  const emailInput = fixture.nativeElement.querySelector("#email") as HTMLInputElement;
  const passwordInput = fixture.nativeElement.querySelector("#password") as HTMLInputElement;
  emailInput.value = email;
  emailInput.dispatchEvent(new Event("input"));
  passwordInput.value = password;
  passwordInput.dispatchEvent(new Event("input"));
}

function submitForm(fixture: ReturnType<typeof setup>) {
  const form = fixture.nativeElement.querySelector("form") as HTMLFormElement;
  form.dispatchEvent(new Event("submit", { cancelable: true }));
}

describe("Sign-in screen wiring", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it("[AC-004] signs the user in, stores the session token and navigates to the dashboard", async () => {
    const token = crypto.randomUUID();
    vi.mocked(api.POST).mockResolvedValueOnce(
      apiOk({ token, userId: crypto.randomUUID(), email: "reader@example.com" }),
    );

    const fixture = setup();
    await fixture.whenStable();
    fill(fixture, "reader@example.com", "a-strong-password");
    submitForm(fixture);
    await fixture.whenStable();

    expect(api.POST).toHaveBeenCalledWith("/auth/signin", {
      body: { email: "reader@example.com", password: "a-strong-password" },
    });
    expect(getSessionToken()).toBe(token);
    expect(fixture.nativeElement.textContent).toContain("Signed in, opening My shelves");
  });

  it("[AC-005] shows the generic invalid-credentials message without naming the wrong field", async () => {
    vi.mocked(api.POST).mockResolvedValueOnce(
      apiError({ code: "INVALID_CREDENTIALS", message: "Invalid email or password." }, 401),
    );

    const fixture = setup();
    await fixture.whenStable();
    fill(fixture, "reader@example.com", "wrong-password");
    submitForm(fixture);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Invalid email or password.");
    expect(fixture.nativeElement.textContent).not.toContain("email is wrong");
    expect(fixture.nativeElement.textContent).not.toContain("password is wrong");
    expect(getSessionToken()).toBeNull();
  });
});
