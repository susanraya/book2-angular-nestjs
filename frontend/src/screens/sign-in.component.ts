// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.

import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { api } from "@/api/client";
import { setSessionToken } from "@/lib/api";
import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen flex flex-col" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <style>
    @keyframes b2rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
    .b2-rise { animation: b2rise 360ms cubic-bezier(0.2, 0.75, 0.2, 1) both; }
    @media (prefers-reduced-motion: reduce) { .b2-rise { animation: none; } * { transition-duration: 1ms !important; } }
  </style>

  <header class="w-full flex items-center justify-between gap-[16px] px-[21px] md:px-[36px] py-[16px]">
    <p class="font-semibold tracking-tight" style="font-size:16px">
      book2 <span [style.color]="mutedColor" class="font-normal">angular nestjs</span>
    </p>
    <button uiButton variant="ghost" size="sm" type="button" class="h-[44px] px-[21px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-all duration-200 ease-[cubic-bezier(0.2,0.75,0.2,1)]"
      style="font-size:15px; border-radius:99px"
      [style.--tw-ring-color]="brand.primaryColor" [style.--tw-ring-offset-color]="brand.backgroundColor"
      (click)="navigate('sign-up')">New here? Create an account</button>
  </header>

  <main class="flex-1 w-full flex justify-center px-[21px] pb-[36px]">
    <div class="w-full max-w-[460px] pt-[21px] md:pt-[35px]">

      @if (notice()) {
        <div class="b2-rise flex items-start gap-[12px] p-[16px] mb-[21px] border" role="status"
          style="border-radius:10px" [style.border-color]="hairline" [style.background-color]="tintSoft">
          <ui-icon name="Clock" class="h-4 w-4 mt-[2px] shrink-0" aria-hidden="true"></ui-icon>
          <div class="flex-1">
            <p class="font-semibold" style="font-size:15px">Your session expired</p>
            <p style="font-size:15px; line-height:1.5; font-variant-numeric: tabular-nums" [style.color]="mutedColor">
              It sat idle for more than 30 minutes, so we closed it and sent you here from My shelves.
            </p>
          </div>
          <button type="button" aria-label="Dismiss the session notice" (click)="notice.set(false)"
            class="h-[44px] w-[44px] -mr-[7px] -mt-[7px] flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 transition-all duration-200 ease-[cubic-bezier(0.2,0.75,0.2,1)] hover:opacity-100 opacity-60"
            style="border-radius:99px" [style.--tw-ring-color]="brand.primaryColor">
            <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
          </button>
        </div>
      }

      <h1 class="font-semibold tracking-tight" style="font-size:32px; line-height:1.15">Sign in to your shelves</h1>
      <p class="mt-[7px] mb-[21px]" style="font-size:16px; line-height:1.5" [style.color]="mutedColor">
        Your shelves and books are yours alone. Nobody else can open them.
      </p>

      <div uiCard class="p-[21px] md:p-[35px] border backdrop-blur-xl"
        style="border-radius:50px; box-shadow: rgba(0,0,0,0.05) 0px 1px 2px 0px, rgba(255,255,255,0.35) 0px 1px 0px 0px inset;"
        [style.background-color]="glassBg" [style.border-color]="hairline">

        <form (ngSubmit)="signIn()" novalidate class="flex flex-col gap-[21px]">

          @if (formError()) {
            <div class="b2-rise flex items-start gap-[12px] p-[16px] border" role="alert"
              style="border-radius:10px" [style.border-color]="hairlineStrong" [style.background-color]="tintSoft">
              <ui-icon name="AlertCircle" class="h-4 w-4 mt-[2px] shrink-0" aria-hidden="true"></ui-icon>
              <div>
                <p class="font-semibold" style="font-size:15px">We could not sign you in</p>
                <p style="font-size:15px; line-height:1.5" [style.color]="mutedColor">{{ formError() }}</p>
                @if (attempts() >= 2) {
                  <p class="mt-[7px]" style="font-size:15px; line-height:1.5; font-variant-numeric: tabular-nums" [style.color]="mutedColor">
                    {{ attempts() }} attempts so far. A password can only be set at sign-up, so if it is gone you will need a new account.
                  </p>
                }
              </div>
            </div>
          }

          <div class="flex flex-col gap-[7px]">
            <label uiLabel for="email" class="font-medium" style="font-size:15px">Email</label>
            <input uiInput id="email" name="email" type="email" autocomplete="email" inputmode="email"
              [(ngModel)]="email" [disabled]="busy()"
              [attr.aria-invalid]="emailError() ? 'true' : null"
              [attr.aria-describedby]="emailError() ? 'email-error' : null"
              class="w-full h-[48px] px-[21px] border bg-transparent focus:outline-none focus-visible:ring-2 transition-all duration-200 ease-[cubic-bezier(0.2,0.75,0.2,1)] disabled:opacity-50"
              style="font-size:16px; border-radius:99px"
              [style.border-color]="emailError() ? brand.primaryColor : hairlineStrong"
              [style.--tw-ring-color]="brand.primaryColor" />
            @if (emailError()) {
              <p id="email-error" class="flex items-center gap-[7px] font-medium" style="font-size:15px">
                <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ emailError() }}
              </p>
            }
          </div>

          <div class="flex flex-col gap-[7px]">
            <label uiLabel for="password" class="font-medium" style="font-size:15px">Password</label>
            <p id="password-hint" style="font-size:15px; line-height:1.45" [style.color]="mutedColor">
              The one you chose at sign-up. At least 8 characters.
            </p>
            <div class="relative">
              <input uiInput id="password" name="password" [type]="reveal() ? 'text' : 'password'"
                autocomplete="current-password" [(ngModel)]="password" [disabled]="busy()"
                [attr.aria-invalid]="passwordError() ? 'true' : null"
                [attr.aria-describedby]="passwordError() ? 'password-hint password-error' : 'password-hint'"
                class="w-full h-[48px] pl-[21px] pr-[86px] border bg-transparent focus:outline-none focus-visible:ring-2 transition-all duration-200 ease-[cubic-bezier(0.2,0.75,0.2,1)] disabled:opacity-50"
                style="font-size:16px; border-radius:99px"
                [style.border-color]="passwordError() ? brand.primaryColor : hairlineStrong"
                [style.--tw-ring-color]="brand.primaryColor" />
              <button type="button" (click)="reveal.set(!reveal())" [disabled]="busy()"
                class="absolute right-[7px] top-[2px] h-[44px] px-[16px] font-medium underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 transition-all duration-200 ease-[cubic-bezier(0.2,0.75,0.2,1)] disabled:opacity-50"
                style="font-size:15px; border-radius:99px" [style.--tw-ring-color]="brand.primaryColor" [style.color]="mutedColor">
                {{ reveal() ? 'Hide' : 'Show' }}
              </button>
            </div>
            @if (passwordError()) {
              <p id="password-error" class="flex items-center gap-[7px] font-medium" style="font-size:15px">
                <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ passwordError() }}
              </p>
            }
          </div>

          <div class="flex items-start gap-[12px]">
            <input type="checkbox" uiCheckbox id="stay" name="stay" [(ngModel)]="stay" [disabled]="busy()"
              class="mt-[2px] focus:outline-none focus-visible:ring-2" [style.--tw-ring-color]="brand.primaryColor" />
            <div>
              <label uiLabel for="stay" class="font-medium" style="font-size:15px">Keep this session for 7 days</label>
              <p style="font-size:15px; line-height:1.45; font-variant-numeric: tabular-nums" [style.color]="mutedColor">
                Off, a session ends after 30 minutes idle. Leave it off on a shared device.
              </p>
            </div>
          </div>

          <button uiButton type="submit" [disabled]="busy()"
            class="w-full h-[48px] font-semibold flex items-center justify-center gap-[7px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-all duration-200 ease-[cubic-bezier(0.2,0.75,0.2,1)] hover:opacity-90 active:scale-[0.99] disabled:opacity-70"
            style="font-size:16px; border-radius:99px; box-shadow: rgba(0,0,0,0.05) 0px 1px 2px 0px;"
            [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor"
            [style.--tw-ring-color]="brand.primaryColor" [style.--tw-ring-offset-color]="glassBg">
            @switch (status()) {
              @case ('signing-in') {
                <span class="h-4 w-4 rounded-full border-2 border-current border-r-transparent animate-spin" aria-hidden="true"></span>
                <span>Signing in</span>
              }
              @case ('signed-in') {
                <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon>
                <span>Signed in, opening My shelves</span>
              }
              @default { <span>Sign in</span> }
            }
          </button>

          <p aria-live="polite" class="sr-only">{{ liveMessage() }}</p>
        </form>

        <hr uiSeparator class="my-[21px] border-0 h-px" [style.background-color]="hairline" />

        <p style="font-size:15px; line-height:1.5" [style.color]="mutedColor">
          There is no password reset. book2 sends no email, so a password is set once, at sign-up, and kept hashed from then on.
        </p>
      </div>

      <p class="mt-[21px] text-center" style="font-size:15px" [style.color]="mutedColor">
        No account yet?
        <button type="button" (click)="navigate('sign-up')"
          class="font-semibold underline underline-offset-4 px-[7px] py-[7px] focus:outline-none focus-visible:ring-2 transition-all duration-200 ease-[cubic-bezier(0.2,0.75,0.2,1)]"
          style="font-size:15px; border-radius:99px" [style.color]="brand.primaryColor" [style.--tw-ring-color]="brand.primaryColor">
          Create one in a minute
        </button>
      </p>
    </div>
  </main>

  <footer class="px-[21px] md:px-[36px] py-[21px] border-t" [style.border-color]="hairline">
    <div class="mx-auto max-w-[460px] flex flex-wrap items-center justify-between gap-[7px]" style="font-size:15px">
      <span [style.color]="mutedColor">book2 angular nestjs</span>
      <span [style.color]="mutedColor">Shelves, books and sessions live in your own account.</span>
    </div>
  </footer>
</div>
`;

@Component({
  selector: "app-sign-in-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  email = signal("");
  password = signal("");
  stay = signal(false);
  reveal = signal(false);
  notice = signal(false);
  status = signal("idle");
  attempts = signal(0);
  formError = signal("");
  fieldErrors = signal({ email: "", password: "" });

  emailError = computed(() => this.fieldErrors().email);
  passwordError = computed(() => this.fieldErrors().password);
  busy = computed(() => this.status() === "signing-in" || this.status() === "signed-in");
  liveMessage = computed(() => {
    if (this.status() === "signing-in") return "Checking your email and password.";
    if (this.status() === "signed-in") return "Signed in. Opening My shelves.";
    if (this.formError()) return this.formError();
    return "";
  });

  get mutedColor() {
    return this.brand.neutralColor;
  }
  get glassBg() {
    return "rgba(255, 255, 255, 0.62)";
  }
  get hairline() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 12%, transparent)";
  }
  get hairlineStrong() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 24%, transparent)";
  }
  get tintSoft() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 6%, transparent)";
  }

  async signIn() {
    if (this.busy()) return;
    const email = (this.email() || "").trim();
    const password = this.password() || "";
    const errors = { email: "", password: "" };

    if (!email) errors.email = "Enter the email you signed up with.";
    else if (email.indexOf("@") < 1 || email.indexOf(".") < 0)
      errors.email = "That is not a full email address yet.";
    if (!password) errors.password = "Enter your password.";

    this.fieldErrors.set(errors);
    this.formError.set("");
    if (errors.email || errors.password) return;

    this.status.set("signing-in");

    const { data, error } = await api.POST("/auth/signin", { body: { email, password } });

    if (error) {
      this.status.set("idle");
      this.attempts.update((n) => n + 1);
      this.formError.set(error.message);
      return;
    }

    setSessionToken(data.token);
    this.notice.set(false);
    this.status.set("signed-in");
    setTimeout(() => this.navigate("shelves"), 700);
  }
}
