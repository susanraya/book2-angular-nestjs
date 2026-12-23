import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { api } from "@/api/client";
import { apiOk } from "@/api/test-responses";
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

describe("Shelves screen wiring", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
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
});
