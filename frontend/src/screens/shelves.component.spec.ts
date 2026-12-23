import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { api } from "@/api/client";
import { apiError, apiOk } from "@/api/test-responses";
import { getSessionToken, setSessionToken } from "@/lib/api";

import Screen from "./shelves.component";

vi.mock("@/api/client", () => ({ api: { GET: vi.fn(), POST: vi.fn() } }));

function setup() {
  TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(Screen);
  fixture.autoDetectChanges(true);
  return fixture;
}

function findButtonByText(fixture: ReturnType<typeof setup>, text: string): HTMLButtonElement {
  const buttons = Array.from(
    fixture.nativeElement.querySelectorAll("button"),
  ) as HTMLButtonElement[];
  const match = buttons.find((button) => button.textContent?.trim() === text);
  if (!match) throw new Error(`No button with text "${text}"`);
  return match;
}

function fillName(fixture: ReturnType<typeof setup>, value: string): void {
  const input = fixture.nativeElement.querySelector("#shelf-name") as HTMLInputElement;
  input.value = value;
  input.dispatchEvent(new Event("input"));
}

function submitForm(fixture: ReturnType<typeof setup>): void {
  const form = fixture.nativeElement.querySelector("form") as HTMLFormElement;
  form.dispatchEvent(new Event("submit", { cancelable: true }));
}

describe("Shelves screen wiring", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
    vi.mocked(api.GET).mockResolvedValue(apiOk([]));
  });

  it("[AC-006] signs out: ends the session, clears it locally and returns to sign-in", async () => {
    setSessionToken(crypto.randomUUID());
    vi.mocked(api.POST).mockResolvedValueOnce(apiOk(undefined as never, 204));

    const fixture = setup();
    await fixture.whenStable();
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, "navigateByUrl");

    findButtonByText(fixture, "Sign out").click();
    await fixture.whenStable();

    expect(api.POST).toHaveBeenCalledWith("/auth/signout");
    expect(getSessionToken()).toBeNull();
    expect(navigateSpy).toHaveBeenCalledWith("/sign-in");
  });

  it("[AC-006] still clears the session and returns to sign-in when the sign-out call fails", async () => {
    setSessionToken(crypto.randomUUID());
    vi.mocked(api.POST).mockRejectedValueOnce(new Error("network down"));

    const fixture = setup();
    await fixture.whenStable();
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, "navigateByUrl");

    findButtonByText(fixture, "Sign out").click();
    await fixture.whenStable();

    expect(getSessionToken()).toBeNull();
    expect(navigateSpy).toHaveBeenCalledWith("/sign-in");
  });

  it("[AC-012] creates a shelf named 'To Read' and it appears in the shelf list", async () => {
    vi.mocked(api.POST).mockResolvedValueOnce(apiOk({ id: "shelf-1", name: "To Read" }, 201));
    vi.mocked(api.GET).mockResolvedValueOnce(apiOk([{ id: "shelf-1", name: "To Read" }]));

    const fixture = setup();
    await fixture.whenStable();

    fillName(fixture, "To Read");
    submitForm(fixture);
    await fixture.whenStable();

    expect(api.POST).toHaveBeenCalledWith("/shelves", { body: { name: "To Read" } });
    expect(api.GET).toHaveBeenCalledWith("/shelves");
    expect(fixture.nativeElement.textContent).toContain("To Read");
  });

  it("[AC-013] submitting an empty name does not call the API and tells the user a name is required", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fillName(fixture, "   ");
    submitForm(fixture);
    await fixture.whenStable();

    expect(api.POST).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain("A name is required.");
  });

  it("[AC-014] submitting a name over 100 characters does not call the API and tells the user the limit", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fillName(fixture, "a".repeat(101));
    submitForm(fixture);
    await fixture.whenStable();

    expect(api.POST).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain("The name may be at most 100 characters.");
  });

  it("[AC-015] creating a shelf with a name already taken tells the user the name is taken", async () => {
    vi.mocked(api.POST).mockResolvedValueOnce(
      apiError(
        { code: "SHELF_NAME_TAKEN", message: "You already have a shelf with this name." },
        409,
      ),
    );

    const fixture = setup();
    await fixture.whenStable();

    fillName(fixture, "To Read");
    submitForm(fixture);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("You already have a shelf with this name.");
  });
});
