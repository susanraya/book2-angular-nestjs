// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.

import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { api } from "@/api/client";
import { clearSessionToken } from "@/lib/api";
import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen w-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <style>
    .bk-row { animation: bk-in 360ms cubic-bezier(0.2, 0.75, 0.2, 1) both; }
    .bk-panel { animation: bk-fade 360ms cubic-bezier(0.2, 0.75, 0.2, 1) both; }
    .bk-confirm { animation: bk-open 200ms cubic-bezier(0.2, 0.75, 0.2, 1) both; }
    .bk-skel { animation: bk-pulse 1200ms cubic-bezier(0.2, 0.75, 0.2, 1) infinite; }
    @keyframes bk-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
    @keyframes bk-fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes bk-open { from { opacity: 0; transform: scaleY(0.9); transform-origin: top; } to { opacity: 1; transform: none; } }
    @keyframes bk-pulse { 0%, 100% { opacity: 0.45; } 50% { opacity: 0.8; } }
    @media (prefers-reduced-motion: reduce) {
      .bk-row, .bk-panel, .bk-confirm, .bk-skel { animation: none !important; }
    }
  </style>

  <div class="mx-auto w-full max-w-[920px] px-[21px] pb-[36px] pt-[36px]">

    <header class="mb-[35px] flex flex-wrap items-end justify-between gap-[16px]">
      <div class="min-w-0">
        <h1 class="text-[34px] font-semibold leading-[1.15] tracking-[-0.02em]" [style.font-family]="brand.fontHeading">My shelves</h1>
        <p class="mt-[7px] text-[15px] tabular-nums" [style.color]="muted">{{ shelves().length }} shelves, {{ totalBooks() }} books. Every shelf holds up to {{ MAX }} books.</p>
      </div>
      <div class="flex items-center gap-[12px]">
        <ui-avatar name="Susan Raya"></ui-avatar>
        <p class="hidden text-[15px] sm:block" [style.color]="muted">susan.raya&#64;quorq.ai</p>
        <button uiButton variant="secondary" size="sm" class="min-h-[44px]" (click)="signOut()">Sign out</button>
      </div>
    </header>

    @if (stale()) {
      <div class="bk-panel mb-[21px] flex flex-wrap items-center gap-[12px] border px-[21px] py-[12px]" role="status"
           [style.border-radius.px]="99" [style.border-color]="hair" [style.background-color]="surfaceSoft">
        <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>
        <p class="flex-1 text-[15px] tabular-nums">Showing the copy saved on this device, from 09:14 today. Your shelves live in the account, not the browser.</p>
        <button uiButton variant="ghost" size="sm" class="min-h-[44px]" (click)="retrySync()" [disabled]="loading()">{{ loading() ? 'Loading shelves' : 'Load the latest' }}</button>
      </div>
    }

    <section aria-labelledby="create-heading" class="mb-[35px] border px-[21px] py-[21px] sm:px-[35px] sm:py-[35px]"
             [style.border-radius.px]="50" [style.border-color]="hair" [style.background-color]="surface" [style.box-shadow]="glass">
      <h2 id="create-heading" class="text-[16px] font-semibold" [style.font-family]="brand.fontHeading">Start a new shelf</h2>
      <p class="mt-[7px] text-[15px]" [style.color]="muted">Name it once. The name is fixed after that, and it has to be different from your other shelves.</p>

      <form class="mt-[21px]" (ngSubmit)="createShelf()" novalidate>
        <div class="flex flex-col gap-[12px] sm:flex-row sm:items-start">
          <div class="flex-1">
            <label uiLabel for="shelf-name" class="text-[15px]">Shelf name</label>
            <input uiInput id="shelf-name" name="shelfName" type="text" autocomplete="off" class="mt-[7px] w-full text-[16px]"
                   [(ngModel)]="name"
                   [style.border-radius.px]="99"
                   [attr.aria-invalid]="formError() ? 'true' : null"
                   aria-describedby="shelf-name-hint">
            <p id="shelf-name-hint" class="mt-[7px] text-[15px] tabular-nums" [style.color]="muted">{{ name().length }} of 100 characters used.</p>
          </div>
          <button uiButton type="submit" size="lg" class="min-h-[48px] sm:mt-[28px]">
            <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
            Create shelf
          </button>
        </div>

        @if (formError()) {
          <p class="bk-confirm mt-[12px] flex items-start gap-[7px] text-[15px]" role="alert" [style.color]="brand.primaryColor">
            <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
            <span>{{ formError() }}</span>
          </p>
        }
      </form>
    </section>

    @if (notice()) {
      <div class="bk-panel mb-[21px] flex items-center gap-[12px] border px-[21px] py-[12px]" role="status"
           [style.border-radius.px]="99" [style.border-color]="brand.primaryColor" [style.background-color]="surface">
        <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
        <p class="flex-1 text-[15px]">{{ notice() }}</p>
        <button type="button" class="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[99px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                [style.outline-color]="brand.primaryColor" (click)="notice.set('')" aria-label="Dismiss this message">
          <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
        </button>
      </div>
    }

    <div class="mb-[21px] flex flex-wrap items-end justify-between gap-[16px]">
      <div class="flex flex-wrap items-end gap-[12px]">
        <div>
          <label uiLabel for="shelf-filter" class="text-[15px]">Find a shelf</label>
          <input uiInput id="shelf-filter" type="search" autocomplete="off" class="mt-[7px] w-[220px] max-w-full text-[16px]"
                 [(ngModel)]="query" [style.border-radius.px]="99">
        </div>
        <div>
          <label uiLabel for="shelf-sort" class="text-[15px]">Order</label>
          <select uiSelect id="shelf-sort" class="mt-[7px] text-[16px]" [(ngModel)]="sort" [style.border-radius.px]="99">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name, A to Z</option>
          </select>
        </div>
      </div>
      <p class="text-[15px] tabular-nums" [style.color]="muted">
        {{ visible().length }} of {{ shelves().length }} shelves shown
      </p>
    </div>

    @if (loading()) {
      <ul class="space-y-[12px]" aria-label="Loading your shelves">
        @for (row of [1, 2, 3]; track row) {
          <li class="flex items-center gap-[16px] border px-[21px] py-[21px]" [style.border-radius.px]="99" [style.border-color]="hair" [style.background-color]="surfaceSoft">
            <span class="bk-skel block h-[40px] w-[40px] rounded-[99px]" [style.background-color]="hairStrong"></span>
            <span class="flex-1">
              <span class="bk-skel mb-[7px] block h-[12px] w-[40%] rounded-[99px]" [style.background-color]="hairStrong"></span>
              <span class="bk-skel block h-[10px] w-[24%] rounded-[99px]" [style.background-color]="hair"></span>
            </span>
          </li>
        }
      </ul>
    } @else if (shelves().length === 0) {
      <div class="bk-panel border px-[21px] py-[35px]" [style.border-radius.px]="50" [style.border-color]="hair" [style.background-color]="surface">
        <ui-empty title="Your bookshelf is empty" description="Shelves are how this app keeps books together: To read, Finished in 2026, Borrowed from Mum. Name your first one above and it appears here.">
          <button uiButton size="lg" class="min-h-[48px]" (click)="focusName()">Name your first shelf</button>
        </ui-empty>
      </div>
    } @else if (visible().length === 0) {
      <div class="bk-panel border px-[21px] py-[35px]" [style.border-radius.px]="50" [style.border-color]="hair" [style.background-color]="surface">
        <ui-empty title="No shelf called that" [description]="'Nothing on your account matches ' + query() + '. Check the spelling, or clear the search to see all ' + shelves().length + ' shelves.'">
          <button uiButton variant="secondary" size="lg" class="min-h-[48px]" (click)="query.set('')">Clear the search</button>
        </ui-empty>
      </div>
    } @else {
      <ul class="space-y-[12px]">
        @for (shelf of visible(); track shelf.id) {
          <li class="bk-row border px-[21px] py-[16px]" [style.border-radius.px]="99" [style.border-color]="hair" [style.background-color]="surface" [style.box-shadow]="glass"
              (keydown.escape)="confirmId.set('')">
            <div class="flex flex-wrap items-center gap-[16px]">
              <ui-avatar [name]="shelf.name"></ui-avatar>

              <div class="min-w-0 flex-1">
                <h3 class="text-[16px] font-semibold leading-tight" [style.font-family]="brand.fontHeading">
                  <button type="button" class="rounded-[99px] text-left underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                          [style.outline-color]="brand.primaryColor" (click)="navigate('shelf-detail')">
                    {{ shelf.name }}
                  </button>
                </h3>
                <p class="mt-[7px] text-[15px] tabular-nums" [style.color]="muted">
                  {{ shelf.books }} of {{ MAX }} books, created {{ shelf.created }}
                </p>
                <span class="mt-[7px] block h-[4px] w-full max-w-[220px] overflow-hidden rounded-[99px]" [style.background-color]="hair" aria-hidden="true">
                  <span class="block h-full rounded-[99px]" [style.width.%]="pct(shelf)" [style.background-color]="brand.primaryColor"
                        style="transition: width 360ms cubic-bezier(0.2, 0.75, 0.2, 1)"></span>
                </span>
              </div>

              @if (shelf.books >= MAX) {
                <span uiBadge variant="warning" class="text-[15px]">Full</span>
              } @else {
                <span class="text-[15px] tabular-nums" [style.color]="muted">Room for {{ MAX - shelf.books }}</span>
              }

              <div class="flex items-center gap-[7px]">
                <button uiButton variant="secondary" size="sm" class="min-h-[44px]" (click)="navigate('shelf-detail')">
                  Open books
                  <ui-icon name="ChevronRight" class="h-4 w-4" aria-hidden="true"></ui-icon>
                </button>
                <button type="button"
                        class="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[99px] border transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        style="transition-duration: 200ms; transition-timing-function: cubic-bezier(0.2, 0.75, 0.2, 1)"
                        [style.border-color]="hair" [style.outline-color]="brand.primaryColor"
                        [attr.aria-expanded]="confirmId() === shelf.id"
                        [attr.aria-label]="'Delete the shelf ' + shelf.name"
                        (click)="askDelete(shelf.id)">
                  <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                </button>
              </div>
            </div>

            @if (confirmId() === shelf.id) {
              <div class="bk-confirm mt-[12px] flex flex-wrap items-center gap-[12px] border-t pt-[12px]" role="alertdialog" [attr.aria-label]="'Confirm deleting ' + shelf.name" [style.border-color]="hair">
                <p class="flex-1 text-[15px] tabular-nums">
                  Delete {{ shelf.name }} and the {{ shelf.books }} books on it? Your other shelves are untouched. This cannot be undone.
                </p>
                <button uiButton variant="ghost" size="sm" class="min-h-[44px]" (click)="confirmId.set('')">Keep the shelf</button>
                <button uiButton variant="destructive" size="sm" class="min-h-[44px]" (click)="deleteShelf(shelf)">Delete shelf and books</button>
              </div>
            }
          </li>
        }
      </ul>
    }

    <hr uiSeparator class="my-[35px]" [style.border-color]="hair">

    <footer class="pb-[12px] text-[15px]" [style.color]="muted">
      <p>A shelf keeps the name it was created with. To call a shelf something else, create the new shelf and move the books across from the shelf's own page.</p>
      <p class="mt-[7px]">Only shelves on your own account are listed here. Anyone else's shelf comes back as not found.</p>
    </footer>

  </div>
</div>
`;

@Component({
  selector: "app-shelves-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  MAX = 50;

  shelves = signal([
    { id: "s-6", name: "Danish crime", books: 9, created: "19 Dec 2026", ts: 20261219 },
    { id: "s-5", name: "Borrowed from Mum", books: 6, created: "11 Dec 2026", ts: 20261211 },
    { id: "s-4", name: "Poetry, slowly", books: 3, created: "28 Nov 2026", ts: 20261128 },
    { id: "s-3", name: "Type and lettering", books: 17, created: "2 Nov 2026", ts: 20261102 },
    { id: "s-2", name: "Finished in 2026", books: 50, created: "6 Jan 2026", ts: 20260106 },
    { id: "s-1", name: "To read", books: 24, created: "4 Jan 2026", ts: 20260104 },
  ]);

  name = signal("");
  query = signal("");
  sort = signal("newest");
  formError = signal("");
  notice = signal("");
  confirmId = signal("");
  loading = signal(false);
  stale = signal(true);
  seq = 7;
  timer = null;

  visible = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.shelves().filter((s) => !q || s.name.toLowerCase().includes(q));
    const order = this.sort();
    return list.slice().sort((a, b) => {
      if (order === "name") return a.name.localeCompare(b.name);
      if (order === "oldest") return a.ts - b.ts;
      return b.ts - a.ts;
    });
  });

  totalBooks = computed(() => this.shelves().reduce((sum, s) => sum + s.books, 0));

  get muted() {
    return this.brand.neutralColor;
  }
  get hair() {
    return this.rgba(this.brand.neutralColor, 0.18);
  }
  get hairStrong() {
    return this.rgba(this.brand.neutralColor, 0.3);
  }
  get surface() {
    return "rgba(255, 255, 255, 0.66)";
  }
  get surfaceSoft() {
    return "rgba(255, 255, 255, 0.42)";
  }
  get glass() {
    return "rgba(0, 0, 0, 0.05) 0px 1px 2px 0px, rgba(255, 255, 255, 0.35) 0px 1px 0px 0px inset";
  }

  rgba(hex, alpha) {
    const raw = String(hex).replace("#", "");
    const full =
      raw.length === 3
        ? raw
            .split("")
            .map((c) => c + c)
            .join("")
        : raw;
    const n = parseInt(full, 16);
    return (
      "rgba(" + ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255) + ", " + alpha + ")"
    );
  }

  pct(shelf) {
    return Math.min(100, Math.round((shelf.books / this.MAX) * 100));
  }

  focusName() {
    const el = document.getElementById("shelf-name");
    if (el) el.focus();
  }

  createShelf() {
    const raw = this.name();
    const trimmed = raw.trim();
    this.notice.set("");

    if (!trimmed) {
      this.formError.set("A shelf needs a name. Type one, such as Winter reading.");
      this.focusName();
      return;
    }
    if (trimmed.length > 100) {
      this.formError.set(
        "A shelf name can be at most 100 characters. Yours is " +
          trimmed.length +
          ". Trim " +
          (trimmed.length - 100) +
          " and try again.",
      );
      this.focusName();
      return;
    }
    const taken = this.shelves().some((s) => s.name.toLowerCase() === trimmed.toLowerCase());
    if (taken) {
      this.formError.set("That name is taken. You already have a shelf called " + trimmed + ".");
      this.focusName();
      return;
    }

    const shelf = {
      id: "s-" + this.seq,
      name: trimmed,
      books: 0,
      created: "22 Dec 2026",
      ts: 20261222 + this.seq,
    };
    this.seq = this.seq + 1;
    this.shelves.set([shelf].concat(this.shelves()));
    this.name.set("");
    this.query.set("");
    this.sort.set("newest");
    this.formError.set("");
    this.notice.set(trimmed + " is on your bookshelf. Open it to add the first book.");
  }

  askDelete(id) {
    this.notice.set("");
    this.confirmId.set(this.confirmId() === id ? "" : id);
  }

  deleteShelf(shelf) {
    this.shelves.set(this.shelves().filter((s) => s.id !== shelf.id));
    this.confirmId.set("");
    this.notice.set("Deleted " + shelf.name + " and its " + shelf.books + " books.");
  }

  async signOut() {
    try {
      await api.POST("/auth/signout");
    } catch {
      // The session ends locally either way: an unreachable server should not trap
      // someone on a device they meant to sign out of.
    } finally {
      clearSessionToken();
      this.navigate("sign-in");
    }
  }

  retrySync() {
    if (this.loading()) return;
    this.loading.set(true);
    this.confirmId.set("");
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.loading.set(false);
      this.stale.set(false);
      this.notice.set("Shelves are up to date with your account.");
    }, 700);
  }
}
