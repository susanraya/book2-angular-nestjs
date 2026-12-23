import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { api } from "@/api/client";
import { apiError, apiOk } from "@/api/test-responses";
import { getSessionToken } from "@/lib/api";

import Screen from "./sign-up.component";

vi.mock("@/api/client", () => ({ api: { GET: vi.fn(), POST: vi.fn() } }));

function setup() {
  TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(Screen);
  fixture.autoDetectChanges(true);
  return fixture;
}

function fill(fixture: ReturnType<typeof setup>, email: string, password: string) {
  const emailInput = fixture.nativeElement.querySelector("#signup-email") as HTMLInputElement;
  const passwordInput = fixture.nativeElement.querySelector("#signup-password") as HTMLInputElement;
  emailInput.value = email;
  emailInput.dispatchEvent(new Event("input"));
  passwordInput.value = password;
  passwordInput.dispatchEvent(new Event("input"));
}

function submitForm(fixture: ReturnType<typeof setup>) {
  const form = fixture.nativeElement.querySelector("form") as HTMLFormElement;
  form.dispatchEvent(new Event("submit", { cancelable: true }));
}

describe("Sign-up screen wiring", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it("[AC-001] creates the account, stores the session token and signs the user in", async () => {
    const token = crypto.randomUUID();
    vi.mocked(api.POST).mockResolvedValueOnce(
      apiOk({ token, userId: crypto.randomUUID(), email: "new.reader@example.com" }, 201),
    );

    const fixture = setup();
    await fixture.whenStable();
    fill(fixture, "new.reader@example.com", "a-strong-password");
    submitForm(fixture);
    await fixture.whenStable();

    expect(api.POST).toHaveBeenCalledWith("/auth/signup", {
      body: { email: "new.reader@example.com", password: "a-strong-password" },
    });
    expect(getSessionToken()).toBe(token);
    expect(fixture.nativeElement.textContent).toContain("Account created, and you are signed in");
    expect(fixture.nativeElement.textContent).toContain("new.reader@example.com");
  });

  it("[AC-002] tells the user the email is required when it is missing", async () => {
    const fixture = setup();
    await fixture.whenStable();
    fill(fixture, "", "a-strong-password");
    submitForm(fixture);
    await fixture.whenStable();

    expect(api.POST).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain(
      "Enter the email you will sign in with. It is required.",
    );
  });

  it("[AC-002] tells the user the password is required when it is missing", async () => {
    const fixture = setup();
    await fixture.whenStable();
    fill(fixture, "new.reader@example.com", "");
    submitForm(fixture);
    await fixture.whenStable();

    expect(api.POST).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain("Choose a password. It is required.");
  });

  it("[AC-003] tells the user the email is already in use and creates no second account", async () => {
    vi.mocked(api.POST).mockResolvedValueOnce(
      apiError(
        { code: "EMAIL_ALREADY_IN_USE", message: "An account with this email already exists." },
        409,
      ),
    );

    const fixture = setup();
    await fixture.whenStable();
    fill(fixture, "taken@example.com", "a-strong-password");
    submitForm(fixture);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain(
      "An account with this email already exists.",
    );
    expect(fixture.nativeElement.textContent).not.toContain(
      "Account created, and you are signed in",
    );
    expect(getSessionToken()).toBeNull();
  });
});
