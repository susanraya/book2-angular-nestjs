// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.

import { Component, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { api } from "@/api/client";
import { setSessionToken } from "@/lib/api";
import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  @keyframes b2-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .b2-rise { animation: b2-rise 360ms cubic-bezier(0.2, 0.75, 0.2, 1) both; }
  .b2-field { transition: border-color 200ms cubic-bezier(0.2, 0.75, 0.2, 1), background-color 200ms cubic-bezier(0.2, 0.75, 0.2, 1); }
  .b2-press { transition: transform 200ms cubic-bezier(0.2, 0.75, 0.2, 1), opacity 200ms cubic-bezier(0.2, 0.75, 0.2, 1); }
  .b2-press:active:not(:disabled) { transform: translateY(1px); }
  .b2-focus:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
  .b2-dot { display: inline-block; width: 4px; height: 4px; border-radius: 99px; background: currentColor; animation: b2-blink 1080ms cubic-bezier(0.2, 0.75, 0.2, 1) infinite; }
  .b2-dot:nth-child(2) { animation-delay: 160ms; }
  .b2-dot:nth-child(3) { animation-delay: 320ms; }
  @keyframes b2-blink { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .b2-rise, .b2-dot { animation: none; }
    .b2-field, .b2-press { transition-duration: 1ms; }
  }
</style>

<div class="min-h-screen flex flex-col"
     [style.background-color]="brand.backgroundColor"
     [style.color]="brand.primaryColor"
     [style.font-family]="brand.fontBody">

  <header [style.border-bottom]="hairline">
    <div class="mx-auto w-full max-w-[1080px] flex items-center justify-between gap-[16px] px-[21px] py-[16px]">
      <div class="flex items-center gap-[12px]">
        <span aria-hidden="true" class="inline-flex items-end gap-[2px] h-[26px] w-[26px] justify-center pb-[4px]"
              [style.border-radius]="'8px'" [style.background-color]="brand.primaryColor">
          <span class="block w-[3px] h-[12px]" [style.border-radius]="'4px'" [style.background-color]="brand.backgroundColor"></span>
          <span class="block w-[3px] h-[16px]" [style.border-radius]="'4px'" [style.background-color]="brand.backgroundColor"></span>
          <span class="block w-[3px] h-[9px]" [style.border-radius]="'4px'" [style.background-color]="brand.backgroundColor"></span>
        </span>
        <p class="font-semibold tracking-tight" style="font-size:16px">book2 angular nestjs</p>
      </div>
      <div class="flex items-center gap-[12px]">
        <p class="hidden sm:block" style="font-size:15px" [style.color]="brand.neutralColor">Already have an account?</p>
        <button uiButton variant="secondary" size="sm" type="button"
                class="b2-focus b2-press min-h-[44px] px-[21px]"
                style="font-size:15px"
                [style.border-radius]="'99px'"
                [style.border]="hairline"
                [style.background-color]="'rgba(255,255,255,0.72)'"
                [style.color]="brand.primaryColor"
                (click)="navigate('sign-in')">Sign in</button>
      </div>
    </div>
  </header>

  <main class="flex-1">
    <div class="mx-auto w-full max-w-[1080px] px-[21px] py-[36px] grid gap-[36px] lg:grid-cols-[1fr_minmax(360px,420px)] items-start">

      <section class="max-w-[46ch]">
        <h1 class="font-semibold tracking-tight leading-[1.15]" style="font-size:36px">Start your bookshelf</h1>
        <p class="mt-[16px] leading-[1.6]" style="font-size:16px" [style.color]="brand.neutralColor">
          An account takes an email and a password. After that you are straight on your shelves, and nothing you add is visible to anyone else.
        </p>

        <div aria-hidden="true" class="mt-[35px] flex items-end gap-[7px] h-[76px]">
          @for (spine of spines; track spine.id) {
            <span class="block"
                  [style.width.px]="spine.w"
                  [style.height.px]="spine.h"
                  [style.border-radius]="'4px'"
                  [style.background-color]="spine.tone"></span>
          }
        </div>
        <div aria-hidden="true" class="h-[1px] w-full" [style.background-color]="'rgba(23,23,23,0.25)'"></div>
        <p class="mt-[12px]" style="font-size:15px" [style.color]="brand.neutralColor">
          A shelf is just a name. Books sit on it newest first, with their title, author and whether you have read them.
        </p>

        <ul class="mt-[35px]" [style.border-top]="hairline">
          @for (step of steps; track step.id) {
            <li class="flex items-start gap-[12px] py-[16px]" [style.border-bottom]="hairline">
              <ui-icon name="Check" class="h-4 w-4 mt-[3px] shrink-0" aria-hidden="true"></ui-icon>
              <span class="leading-[1.5]" style="font-size:15px">{{ step.text }}</span>
            </li>
          }
        </ul>
      </section>

      <div uiCard class="b2-rise w-full p-[35px]"
           [style.border-radius]="'50px'"
           [style.border]="hairline"
           [style.background-color]="'rgba(255,255,255,0.62)'"
           [style.backdrop-filter]="'blur(14px)'"
           [style.box-shadow]="glassShadow">

        @if (done()) {
          <div uiCardContent class="p-0 b2-rise">
            <ui-icon name="CheckCircle" class="h-6 w-6" aria-hidden="true"></ui-icon>
            <h2 uiCardTitle class="mt-[12px] font-semibold tracking-tight" style="font-size:16px">Account created, and you are signed in</h2>
            <p uiCardDescription class="mt-[7px] leading-[1.6]" style="font-size:15px" [style.color]="brand.neutralColor">
              You are signed in as {{ savedEmail() }}. Your password is stored hashed, never as text.
            </p>
            <div class="mt-[21px] p-[21px]" [style.border-radius]="'50px'" [style.background-color]="'rgba(23,23,23,0.05)'">
              <p class="leading-[1.6]" style="font-size:15px">
                This session stays open until {{ sessionEnds }}. After that, or after a long idle stretch, you sign in again with the same password.
              </p>
            </div>
            <button uiButton type="button"
                    class="b2-focus b2-press mt-[21px] w-full min-h-[48px] font-semibold inline-flex items-center justify-center gap-[7px]"
                    style="font-size:16px"
                    [style.border-radius]="'99px'"
                    [style.background-color]="brand.primaryColor"
                    [style.color]="brand.backgroundColor"
                    (click)="navigate('shelves')">
              Open my shelves
              <ui-icon name="ArrowRight" class="h-4 w-4" aria-hidden="true"></ui-icon>
            </button>
            <p class="mt-[16px] text-center" style="font-size:15px" [style.color]="brand.neutralColor">
              Nothing on them yet. Your first shelf takes a name and one click.
            </p>
          </div>
        } @else {
          <div uiCardHeader class="p-0">
            <h2 uiCardTitle class="font-semibold tracking-tight" style="font-size:16px">Create your account</h2>
            <p uiCardDescription class="mt-[7px] leading-[1.6]" style="font-size:15px" [style.color]="brand.neutralColor">
              Two fields, both required.
            </p>
          </div>

          <div uiCardContent class="p-0 mt-[21px]">
            <form novalidate (ngSubmit)="submit()">
              <div class="mb-[21px]">
                <label uiLabel for="signup-email" class="block font-semibold" style="font-size:15px">Email</label>
                <p id="signup-email-help" class="mt-[7px] leading-[1.5]" style="font-size:15px" [style.color]="brand.neutralColor">
                  You sign in with this. book2 angular nestjs sends no mail to it.
                </p>
                <input uiInput id="signup-email" name="email" type="email" autocomplete="email"
                       class="b2-field b2-focus w-full min-h-[48px] mt-[7px] px-[21px]"
                       style="font-size:16px"
                       [(ngModel)]="email"
                       [disabled]="submitting()"
                       [style.border-radius]="'99px'"
                       [style.border]="emailError() ? '1px solid ' + brand.primaryColor : hairline"
                       [style.background-color]="'rgba(255,255,255,0.78)'"
                       [style.color]="brand.primaryColor"
                       [attr.aria-invalid]="emailError() ? 'true' : null"
                       [attr.aria-describedby]="emailError() ? 'signup-email-help signup-email-error' : 'signup-email-help'" />
                @if (emailError()) {
                  <p id="signup-email-error" role="alert"
                     class="b2-rise mt-[7px] flex items-start gap-[7px] px-[16px] py-[12px] leading-[1.5]"
                     style="font-size:15px"
                     [style.border-radius]="'50px'"
                     [style.background-color]="'rgba(23,23,23,0.07)'">
                    <ui-icon name="AlertCircle" class="h-4 w-4 mt-[2px] shrink-0" aria-hidden="true"></ui-icon>
                    <span>
                      {{ emailError() }}
                      @if (emailTaken()) {
                        <button type="button" class="b2-focus underline underline-offset-2 font-semibold"
                                style="font-size:15px" (click)="navigate('sign-in')">Sign in instead</button>
                      }
                    </span>
                  </p>
                }
              </div>

              <div class="mb-[21px]">
                <label uiLabel for="signup-password" class="block font-semibold" style="font-size:15px">Password</label>
                <p id="signup-password-help" class="mt-[7px] leading-[1.5]" style="font-size:15px" [style.color]="brand.neutralColor">
                  At least 8 characters. Set here once, so pick one you will remember.
                </p>
                <div class="mt-[7px] flex items-center gap-[7px]">
                  <input uiInput id="signup-password" name="password" [type]="showPassword() ? 'text' : 'password'"
                         autocomplete="new-password"
                         class="b2-field b2-focus flex-1 min-w-0 min-h-[48px] px-[21px]"
                         style="font-size:16px"
                         [(ngModel)]="password"
                         [disabled]="submitting()"
                         [style.border-radius]="'99px'"
                         [style.border]="passwordError() ? '1px solid ' + brand.primaryColor : hairline"
                         [style.background-color]="'rgba(255,255,255,0.78)'"
                         [style.color]="brand.primaryColor"
                         [attr.aria-invalid]="passwordError() ? 'true' : null"
                         [attr.aria-describedby]="passwordError() ? 'signup-password-help signup-password-error' : 'signup-password-help'" />
                  <button uiButton variant="secondary" size="sm" type="button"
                          class="b2-focus b2-press min-h-[48px] px-[16px] shrink-0"
                          style="font-size:15px"
                          [style.border-radius]="'99px'"
                          [style.border]="hairline"
                          [style.background-color]="'rgba(255,255,255,0.72)'"
                          [style.color]="brand.primaryColor"
                          [attr.aria-pressed]="showPassword()"
                          (click)="showPassword.set(!showPassword())">{{ showPassword() ? 'Hide' : 'Show' }}</button>
                </div>
                @if (passwordError()) {
                  <p id="signup-password-error" role="alert"
                     class="b2-rise mt-[7px] flex items-start gap-[7px] px-[16px] py-[12px] leading-[1.5]"
                     style="font-size:15px"
                     [style.border-radius]="'50px'"
                     [style.background-color]="'rgba(23,23,23,0.07)'">
                    <ui-icon name="AlertCircle" class="h-4 w-4 mt-[2px] shrink-0" aria-hidden="true"></ui-icon>
                    <span>{{ passwordError() }}</span>
                  </p>
                }
              </div>

              <button uiButton type="submit"
                      class="b2-focus b2-press w-full min-h-[48px] font-semibold inline-flex items-center justify-center gap-[7px]"
                      style="font-size:16px"
                      [disabled]="submitting()"
                      [style.border-radius]="'99px'"
                      [style.background-color]="brand.primaryColor"
                      [style.color]="brand.backgroundColor"
                      [style.opacity]="submitting() ? '0.72' : '1'"
                      [style.cursor]="submitting() ? 'progress' : 'pointer'">
                @if (submitting()) {
                  <span>Creating your account</span>
                  <span aria-hidden="true" class="inline-flex items-center gap-[2px]">
                    <span class="b2-dot"></span><span class="b2-dot"></span><span class="b2-dot"></span>
                  </span>
                } @else {
                  <span>Create account</span>
                }
              </button>
              <p role="status" aria-live="polite" class="sr-only">{{ liveStatus() }}</p>
            </form>
          </div>

          <div uiCardFooter class="p-0 mt-[21px] block">
            <hr uiSeparator class="border-0 h-[1px]" [style.background-color]="'rgba(23,23,23,0.12)'" />
            <p class="mt-[16px] leading-[1.6]" style="font-size:15px" [style.color]="brand.neutralColor">
              There is no reset link. book2 angular nestjs sends no email, so a password is set at sign-up and nowhere else. Sessions last 7 days of use, then you sign in again.
            </p>
          </div>
        }
      </div>
    </div>
  </main>

  <footer class="mt-auto" [style.border-top]="hairline">
    <div class="mx-auto w-full max-w-[1080px] px-[21px] py-[21px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]">
      <p style="font-size:15px" [style.color]="brand.neutralColor">book2 angular nestjs. Shelves and books kept in your own PostgreSQL.</p>
      <p style="font-size:15px" [style.color]="brand.neutralColor">Passwords stored hashed, never as text.</p>
    </div>
  </footer>
</div>
`;

@Component({
  selector: "app-sign-up-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  hairline = "1px solid rgba(23,23,23,0.12)";
  glassShadow =
    "rgba(0, 0, 0, 0.05) 0px 1px 2px 0px, rgba(255, 255, 255, 0.35) 0px 1px 0px 0px inset, rgba(109, 108, 103, 0.15) 0px -18px 28px -16px inset";
  sessionEnds = "29 December 2026";

  spines = [
    { id: "s1", w: 10, h: 62, tone: "rgba(23,23,23,0.88)" },
    { id: "s2", w: 7, h: 48, tone: "rgba(23,23,23,0.42)" },
    { id: "s3", w: 13, h: 70, tone: "rgba(23,23,23,0.68)" },
    { id: "s4", w: 8, h: 40, tone: "rgba(23,23,23,0.28)" },
    { id: "s5", w: 11, h: 56, tone: "rgba(23,23,23,0.8)" },
    { id: "s6", w: 7, h: 66, tone: "rgba(23,23,23,0.5)" },
    { id: "s7", w: 14, h: 44, tone: "rgba(23,23,23,0.22)" },
  ];

  steps = [
    { id: "st1", text: "Name a shelf, say To read or Finished 2026. The name sticks." },
    { id: "st2", text: "Add a book with its title and author. Both are needed." },
    { id: "st3", text: "Mark it read when you finish, or back to unread if you reread it." },
  ];

  email = signal("");
  password = signal("");
  showPassword = signal(false);
  submitting = signal(false);
  done = signal(false);
  savedEmail = signal("");
  emailError = signal("");
  emailTaken = signal(false);
  passwordError = signal("");
  liveStatus = signal("");

  async submit() {
    if (this.submitting()) return;

    const email = (this.email() || "").trim();
    const password = this.password() || "";
    let emailMsg = "";
    let passwordMsg = "";

    if (!email) {
      emailMsg = "Enter the email you will sign in with. It is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailMsg = "That is not a usable email address. Check for a missing @ or a missing dot.";
    }

    if (!password) {
      passwordMsg = "Choose a password. It is required.";
    } else if (password.length < 8) {
      passwordMsg = "Use at least 8 characters. This one has " + password.length + ".";
    }

    this.emailTaken.set(false);
    this.emailError.set(emailMsg);
    this.passwordError.set(passwordMsg);

    if (emailMsg || passwordMsg) {
      this.liveStatus.set("Account not created. Fix the fields marked below.");
      return;
    }

    this.submitting.set(true);
    this.liveStatus.set("Creating your account.");

    const { data, error } = await api.POST("/auth/signup", {
      body: { email, password },
    });

    if (error) {
      this.submitting.set(false);
      if (error.code === "EMAIL_ALREADY_IN_USE") {
        this.emailTaken.set(true);
        this.emailError.set(error.message);
        this.liveStatus.set("Account not created. That email is already in use.");
      } else {
        this.emailError.set(error.message);
        this.liveStatus.set("Account not created. " + error.message);
      }
      return;
    }

    setSessionToken(data.token);
    this.savedEmail.set(data.email);
    this.submitting.set(false);
    this.done.set(true);
    this.password.set("");
    this.liveStatus.set("Account created. You are signed in.");
  }
}
