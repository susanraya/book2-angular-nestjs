// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.

import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="bk-screen min-h-screen pb-[36px]"
     [style.background-color]="brand.backgroundColor"
     [style.color]="brand.primaryColor"
     [style.font-family]="brand.fontBody"
     (keydown.escape)="closePanels()">

  <style>
    .bk-screen :focus-visible { outline: 2px solid; outline-offset: 3px; }
    .bk-t { transition: background-color 200ms cubic-bezier(0.2,0.75,0.2,1), opacity 200ms cubic-bezier(0.2,0.75,0.2,1), transform 200ms cubic-bezier(0.2,0.75,0.2,1); }
    @keyframes bk-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .bk-rise { animation: bk-rise 360ms cubic-bezier(0.2,0.75,0.2,1) both; }
    @keyframes bk-breathe { 0%, 100% { opacity: .3 } 50% { opacity: .65 } }
    .bk-skel { animation: bk-breathe 1400ms ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) { .bk-rise, .bk-skel { animation: none; } .bk-t { transition: none; } }
  </style>

  <div class="mx-auto w-full max-w-[940px] px-[16px] pt-[21px]">

    <button uiButton variant="ghost" size="sm" class="bk-t mb-[12px] inline-flex min-h-[44px] items-center gap-[7px] rounded-[99px] px-[16px] text-[15px]" (click)="navigate('shelves')">
      <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
      All my shelves
    </button>

    <header class="flex flex-wrap items-end justify-between gap-[21px]">
      <div class="min-w-[260px] flex-1">
        <h1 class="text-[30px] font-semibold leading-tight tracking-tight">{{ current().name }}</h1>
        <p class="mt-[7px] text-[15px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums;">
          {{ current().total }} of {{ MAX }} books. Newest first. Shelf started {{ current().created }}.
        </p>
      </div>
      <div class="w-full sm:w-[260px]">
        <label uiLabel for="shelf-switch" class="text-[15px]">Open another shelf</label>
        <select uiSelect id="shelf-switch" name="shelfSwitch" class="mt-[7px] h-[44px] w-full rounded-[99px] px-[16px] text-[15px]"
                style="background-color: rgba(255,255,255,0.62); border: 1px solid rgba(23,23,23,0.12);"
                [ngModel]="shelfId()" (ngModelChange)="selectShelf($event)">
          @for (s of shelves(); track s.id) {
            <option [value]="s.id">{{ s.name }}</option>
          }
        </select>
      </div>
    </header>

    @if (status() === 'ready') {
      <div class="mt-[16px] flex flex-wrap items-center gap-[12px]">
        <div class="h-[6px] w-full max-w-[300px] overflow-hidden rounded-[99px]" style="background-color: rgba(23,23,23,0.1);"
             role="img" [attr.aria-label]="current().total + ' of ' + MAX + ' places used on this shelf'">
          <div class="bk-t h-full rounded-[99px]" [style.width]="fillPct()" [style.background-color]="brand.primaryColor"></div>
        </div>
        <p class="text-[15px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums;">
          {{ remaining() }} places left
        </p>
      </div>
    }

    @if (toast()) {
      <div class="bk-rise mt-[16px] flex items-center justify-between gap-[12px] rounded-[99px] py-[7px] pl-[21px] pr-[7px]"
           style="background-color: rgba(23,23,23,0.06); border: 1px solid rgba(23,23,23,0.08);" role="status">
        <span class="flex items-center gap-[7px] text-[15px]">
          <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ toast() }}
        </span>
        <button uiButton variant="ghost" size="sm" class="bk-t min-h-[44px] min-w-[44px] rounded-[99px]" aria-label="Dismiss this message" (click)="toast.set('')">
          <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
        </button>
      </div>
    }

    @switch (status()) {

      @case ('loading') {
        <div class="mt-[21px]" aria-live="polite">
          <p class="text-[15px]" [style.color]="brand.neutralColor">Opening {{ current().name }}.</p>
          <ul class="mt-[16px] space-y-[12px]">
            @for (row of skeletons; track row) {
              <li class="bk-skel flex items-center gap-[16px] rounded-[99px] px-[21px] py-[16px]"
                  style="background-color: rgba(255,255,255,0.5); border: 1px solid rgba(23,23,23,0.08);">
                <span class="h-[34px] w-[6px] rounded-[99px]" style="background-color: rgba(23,23,23,0.14);"></span>
                <span class="h-[14px] flex-1 rounded-[99px]" style="background-color: rgba(23,23,23,0.12);"></span>
                <span class="h-[14px] w-[96px] rounded-[99px]" style="background-color: rgba(23,23,23,0.08);"></span>
              </li>
            }
          </ul>
        </div>
      }

      @case ('notfound') {
        <section class="bk-rise mt-[21px] rounded-[50px] p-[35px]"
                 style="background-color: rgba(255,255,255,0.62); border: 1px solid rgba(23,23,23,0.08); box-shadow: rgba(0,0,0,0.05) 0px 1px 2px 0px, rgba(255,255,255,0.35) 0px 1px 0px 0px inset;">
          <h2 class="flex items-center gap-[7px] text-[20px] font-semibold">
            <ui-icon name="AlertCircle" class="h-5 w-5" aria-hidden="true"></ui-icon>
            That shelf is not here
          </h2>
          <p class="mt-[12px] max-w-[62ch] text-[15px] leading-relaxed" [style.color]="brand.neutralColor">
            {{ current().name }} is not on your account. It was either deleted, or it belongs to someone else. You only ever see
            the shelves and books saved under susan.raya&#64;quorq.ai.
          </p>
          <div class="mt-[21px] flex flex-wrap gap-[12px]">
            <button uiButton class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]"
                    [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor"
                    (click)="navigate('shelves')">Back to my shelves</button>
            <button uiButton variant="secondary" class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]"
                    (click)="selectShelf('s1')">Open To Read instead</button>
          </div>
        </section>
      }

      @case ('error') {
        <section class="bk-rise mt-[21px] rounded-[50px] p-[35px]"
                 style="background-color: rgba(255,255,255,0.62); border: 1px solid rgba(23,23,23,0.08); box-shadow: rgba(0,0,0,0.05) 0px 1px 2px 0px, rgba(255,255,255,0.35) 0px 1px 0px 0px inset;">
          <h2 class="flex items-center gap-[7px] text-[20px] font-semibold">
            <ui-icon name="AlertCircle" class="h-5 w-5" aria-hidden="true"></ui-icon>
            The books on {{ current().name }} did not load
          </h2>
          <p class="mt-[12px] max-w-[62ch] text-[15px] leading-relaxed" [style.color]="brand.neutralColor">
            The server closed the connection while reading this shelf. Nothing was changed, and every book is still saved.
            Try again, and if it keeps failing, check that the database is running.
          </p>
          <div class="mt-[21px] flex flex-wrap gap-[12px]">
            <button uiButton class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]"
                    [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor"
                    (click)="retryLoad()">Try again</button>
            <button uiButton variant="ghost" class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]"
                    (click)="navigate('shelves')">Back to my shelves</button>
          </div>
        </section>
      }

      @default {
        <section class="mt-[21px] rounded-[50px] p-[21px] sm:p-[35px]"
                 style="background-color: rgba(255,255,255,0.72); border: 1px solid rgba(23,23,23,0.08); box-shadow: rgba(0,0,0,0.05) 0px 1px 2px 0px, rgba(255,255,255,0.35) 0px 1px 0px 0px inset;">
          <h2 class="text-[20px] font-semibold">Add a book to {{ current().name }}</h2>
          <p class="mt-[7px] max-w-[62ch] text-[15px]" [style.color]="brand.neutralColor">
            Title and author are both needed. Neither can be changed after the book is on the shelf, so check the spelling.
          </p>

          @if (isFull()) {
            <p class="mt-[16px] flex items-start gap-[7px] rounded-[50px] px-[21px] py-[12px] text-[15px] leading-relaxed"
               style="background-color: rgba(23,23,23,0.06); border: 1px solid rgba(23,23,23,0.1);" role="status">
              <ui-icon name="AlertCircle" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
              <span>{{ current().name }} is full. A shelf holds at most {{ MAX }} books. Delete or move one to make room, or add this book to another shelf.</span>
            </p>
          }
          @if (formNotice()) {
            <p class="bk-rise mt-[16px] flex items-start gap-[7px] rounded-[50px] px-[21px] py-[12px] text-[15px]"
               style="background-color: rgba(23,23,23,0.06); border: 1px solid rgba(23,23,23,0.1);" role="alert">
              <ui-icon name="AlertCircle" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
              <span>{{ formNotice() }}</span>
            </p>
          }

          <form class="mt-[16px] grid gap-[12px] sm:grid-cols-[1fr_1fr_auto]" (ngSubmit)="addBook()">
            <div>
              <label uiLabel for="book-title" class="text-[15px]">Title</label>
              <input uiInput id="book-title" name="title" [(ngModel)]="newTitle"
                     class="mt-[7px] h-[44px] w-full rounded-[99px] px-[16px] text-[15px]"
                     style="background-color: rgba(255,255,255,0.9); border: 1px solid rgba(23,23,23,0.14);"
                     [attr.disabled]="isFull() ? '' : null"
                     [attr.aria-invalid]="titleError() ? 'true' : null"
                     [attr.aria-describedby]="titleError() ? 'title-error' : null">
              @if (titleError()) {
                <p id="title-error" class="mt-[7px] flex items-center gap-[7px] text-[15px]">
                  <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ titleError() }}
                </p>
              }
            </div>
            <div>
              <label uiLabel for="book-author" class="text-[15px]">Author</label>
              <input uiInput id="book-author" name="author" [(ngModel)]="newAuthor"
                     class="mt-[7px] h-[44px] w-full rounded-[99px] px-[16px] text-[15px]"
                     style="background-color: rgba(255,255,255,0.9); border: 1px solid rgba(23,23,23,0.14);"
                     [attr.disabled]="isFull() ? '' : null"
                     [attr.aria-invalid]="authorError() ? 'true' : null"
                     [attr.aria-describedby]="authorError() ? 'author-error' : null">
              @if (authorError()) {
                <p id="author-error" class="mt-[7px] flex items-center gap-[7px] text-[15px]">
                  <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ authorError() }}
                </p>
              }
            </div>
            <div class="flex items-start sm:mt-[28px]">
              <button uiButton type="submit"
                      class="bk-t inline-flex min-h-[44px] w-full items-center justify-center gap-[7px] rounded-[99px] px-[21px] text-[15px] disabled:opacity-40 sm:w-auto"
                      [disabled]="isFull()"
                      [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor">
                <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
                Add book
              </button>
            </div>
          </form>
        </section>

        <div class="mt-[36px] flex flex-wrap items-end justify-between gap-[16px]">
          <h2 class="text-[20px] font-semibold">Books on this shelf</h2>
          <div class="flex items-end gap-[12px]">
            <div>
              <label uiLabel for="book-search" class="text-[15px]">Search this shelf</label>
              <input uiInput id="book-search" name="q" [(ngModel)]="query" placeholder="Title or author"
                     class="mt-[7px] h-[44px] w-[220px] rounded-[99px] px-[16px] text-[15px]"
                     style="background-color: rgba(255,255,255,0.9); border: 1px solid rgba(23,23,23,0.14);">
            </div>
          </div>
        </div>

        <ui-tabs class="mt-[16px] block" [tabs]="tabs()" [(value)]="tab"></ui-tabs>

        @if (books().length < current().total) {
          <p class="mt-[12px] flex items-center gap-[7px] text-[15px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums;">
            <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>
            Showing the {{ books().length }} newest of {{ current().total }} books saved here.
          </p>
        }

        @if (shown().length === 0) {
          <div class="mt-[16px] rounded-[50px] p-[35px]"
               style="background-color: rgba(255,255,255,0.62); border: 1px solid rgba(23,23,23,0.08);">
            @if (books().length === 0) {
              <ui-empty title="This shelf is waiting for its first book"
                        description="Nothing is on it yet. Add a title and an author above and it will appear here, newest first, marked unread.">
                <button uiButton variant="secondary" class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]" (click)="focusTitle()">
                  Add the first book
                </button>
              </ui-empty>
            } @else {
              <ui-empty title="Nothing on this shelf matches"
                        description="No book here matches that search and filter. Try part of a title or an author's surname.">
                <button uiButton variant="secondary" class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]" (click)="clearFilters()">
                  Clear search and filter
                </button>
              </ui-empty>
            }
          </div>
        } @else {
          <ul class="mt-[16px] space-y-[12px]">
            @for (b of shown(); track b.id) {
              <li class="bk-rise">
                <div class="flex flex-wrap items-center gap-[16px] rounded-[99px] px-[21px] py-[12px]"
                     style="background-color: rgba(255,255,255,0.62); border: 1px solid rgba(23,23,23,0.08); box-shadow: rgba(0,0,0,0.05) 0px 1px 2px 0px, rgba(255,255,255,0.35) 0px 1px 0px 0px inset;">
                  <span class="bk-t h-[38px] w-[6px] shrink-0 rounded-[99px]" aria-hidden="true"
                        [style.background-color]="b.is_read ? brand.primaryColor : 'rgba(23,23,23,0.16)'"></span>
                  <div class="min-w-[180px] flex-1">
                    <p class="text-[16px] font-semibold">{{ b.title }}</p>
                    <p class="text-[15px]" [style.color]="brand.neutralColor">{{ b.author }}</p>
                  </div>
                  <p class="hidden w-[140px] text-[15px] lg:block" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums;">
                    Added {{ b.added }}
                  </p>
                  <span class="inline-flex items-center gap-[7px] rounded-[99px] px-[12px] py-[7px] text-[15px]"
                        [style.background-color]="b.is_read ? brand.primaryColor : 'rgba(23,23,23,0.06)'"
                        [style.color]="b.is_read ? brand.backgroundColor : brand.primaryColor">
                    <ui-icon [name]="b.is_read ? 'Check' : 'Clock'" class="h-4 w-4" aria-hidden="true"></ui-icon>
                    {{ b.is_read ? 'Read' : 'Unread' }}
                  </span>
                  <div class="flex flex-wrap items-center gap-[7px]">
                    <button uiButton variant="secondary" size="sm" class="bk-t min-h-[44px] rounded-[99px] px-[16px] text-[15px]" (click)="toggleRead(b)">
                      {{ b.is_read ? 'Mark unread' : 'Mark read' }}
                    </button>
                    <button uiButton variant="ghost" size="sm" class="bk-t min-h-[44px] rounded-[99px] px-[16px] text-[15px]"
                            [attr.aria-expanded]="moveFor() === b.id" (click)="openMove(b)">
                      Move
                    </button>
                    <button uiButton variant="ghost" size="sm" class="bk-t inline-flex min-h-[44px] items-center gap-[7px] rounded-[99px] px-[16px] text-[15px]"
                            [attr.aria-expanded]="deleteFor() === b.id" (click)="openDelete(b)">
                      <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                      Delete
                    </button>
                  </div>
                </div>

                @if (moveFor() === b.id) {
                  <div class="bk-rise mt-[12px] rounded-[50px] p-[21px]"
                       style="background-color: rgba(255,255,255,0.86); border: 1px solid rgba(23,23,23,0.12);">
                    <h3 class="text-[16px] font-semibold">Move {{ b.title }} to another shelf</h3>
                    <p class="mt-[7px] text-[15px]" [style.color]="brand.neutralColor">
                      It keeps its author and its read status. Only your own shelves are listed.
                    </p>
                    <div class="mt-[12px] flex flex-wrap items-end gap-[12px]">
                      <div>
                        <label uiLabel [attr.for]="'move-' + b.id" class="text-[15px]">Shelf</label>
                        <select uiSelect [id]="'move-' + b.id" [name]="'move-' + b.id"
                                class="mt-[7px] h-[44px] w-[260px] rounded-[99px] px-[16px] text-[15px]"
                                style="background-color: rgba(255,255,255,0.95); border: 1px solid rgba(23,23,23,0.14);"
                                [ngModel]="moveTarget()" (ngModelChange)="moveTarget.set($event)">
                          <option value="">Choose a shelf</option>
                          @for (s of otherShelves(); track s.id) {
                            <option [value]="s.id">{{ s.name }} ({{ s.total }} of {{ MAX }})</option>
                          }
                        </select>
                      </div>
                      <button uiButton class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]"
                              [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor"
                              (click)="confirmMove(b)">Move book</button>
                      <button uiButton variant="ghost" class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]" (click)="closePanels()">Cancel</button>
                    </div>
                    @if (moveError()) {
                      <p class="mt-[12px] flex items-center gap-[7px] text-[15px]" role="alert">
                        <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ moveError() }}
                      </p>
                    }
                  </div>
                }

                @if (deleteFor() === b.id) {
                  <div class="bk-rise mt-[12px] flex flex-wrap items-center justify-between gap-[12px] rounded-[50px] p-[21px]"
                       style="background-color: rgba(23,23,23,0.06); border: 1px solid rgba(23,23,23,0.14);">
                    <p class="max-w-[52ch] text-[15px]">
                      Delete {{ b.title }} from {{ current().name }}? The book is removed for good. Nothing else on the shelf changes.
                    </p>
                    <div class="flex gap-[12px]">
                      <button uiButton class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]"
                              [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor"
                              (click)="deleteBook(b)">Delete book</button>
                      <button uiButton variant="ghost" class="bk-t min-h-[44px] rounded-[99px] px-[21px] text-[15px]" (click)="closePanels()">Keep it</button>
                    </div>
                  </div>
                }
              </li>
            }
          </ul>
        }

        <hr uiSeparator class="mt-[36px]" style="border-color: rgba(23,23,23,0.1);">
        <p class="mt-[16px] max-w-[72ch] text-[15px] leading-relaxed" [style.color]="brand.neutralColor">
          A title and an author are fixed once the book is added, so there is no edit here. Every shelf holds up to {{ MAX }} books,
          set on the server as MAX_BOOKS_PER_SHELF.
        </p>
      }
    }
  </div>
</div>
`;

@Component({
  selector: "app-shelf-detail-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  MAX = 50;
  skeletons = [1, 2, 3, 4];

  shelfId = signal("s1");
  status = signal("ready");
  retried = signal(false);
  query = signal("");
  tab = signal("all");
  newTitle = signal("");
  newAuthor = signal("");
  titleError = signal("");
  authorError = signal("");
  formNotice = signal("");
  toast = signal("");
  moveFor = signal(null);
  moveTarget = signal("");
  moveError = signal("");
  deleteFor = signal(null);
  seq = 200;

  shelves = signal([
    { id: "s1", name: "To Read", total: 7, created: "3 November 2026" },
    { id: "s2", name: "Finished 2026", total: 50, created: "2 January 2026" },
    { id: "s3", name: "Lent to friends", total: 0, created: "19 December 2026" },
    { id: "s4", name: "Signed copies", total: 4, created: "7 August 2026" },
    { id: "s5", name: "Wishlist", total: 0, created: "14 May 2026" },
  ]);

  data = signal({
    s1: [
      {
        id: "b1",
        title: "The Bee Sting",
        author: "Paul Murray",
        is_read: false,
        added: "21 Dec 2026",
      },
      {
        id: "b2",
        title: "Orbital",
        author: "Samantha Harvey",
        is_read: true,
        added: "18 Dec 2026",
      },
      {
        id: "b3",
        title: "Birnam Wood",
        author: "Eleanor Catton",
        is_read: false,
        added: "16 Dec 2026",
      },
      { id: "b4", title: "The Wager", author: "David Grann", is_read: true, added: "12 Dec 2026" },
      {
        id: "b5",
        title: "Piranesi",
        author: "Susanna Clarke",
        is_read: false,
        added: "9 Dec 2026",
      },
      {
        id: "b6",
        title: "Small Things Like These",
        author: "Claire Keegan",
        is_read: true,
        added: "5 Dec 2026",
      },
      { id: "b7", title: "Trust", author: "Hernan Diaz", is_read: false, added: "1 Dec 2026" },
    ],
    s2: [
      {
        id: "b10",
        title: "Demon Copperhead",
        author: "Barbara Kingsolver",
        is_read: true,
        added: "20 Dec 2026",
      },
      {
        id: "b11",
        title: "The Covenant of Water",
        author: "Abraham Verghese",
        is_read: true,
        added: "14 Dec 2026",
      },
      {
        id: "b12",
        title: "Tomorrow, and Tomorrow, and Tomorrow",
        author: "Gabrielle Zevin",
        is_read: true,
        added: "8 Dec 2026",
      },
      {
        id: "b13",
        title: "Klara and the Sun",
        author: "Kazuo Ishiguro",
        is_read: true,
        added: "2 Dec 2026",
      },
      {
        id: "b14",
        title: "The Secret History",
        author: "Donna Tartt",
        is_read: true,
        added: "27 Nov 2026",
      },
      {
        id: "b15",
        title: "North Woods",
        author: "Daniel Mason",
        is_read: true,
        added: "19 Nov 2026",
      },
      { id: "b16", title: "Stoner", author: "John Williams", is_read: true, added: "11 Nov 2026" },
      {
        id: "b17",
        title: "Chain-Gang All-Stars",
        author: "Nana Kwame Adjei-Brenyah",
        is_read: false,
        added: "3 Nov 2026",
      },
    ],
    s3: [],
    s4: [
      {
        id: "b20",
        title: "Lincoln in the Bardo",
        author: "George Saunders",
        is_read: true,
        added: "17 Dec 2026",
      },
      {
        id: "b21",
        title: "Shuggie Bain",
        author: "Douglas Stuart",
        is_read: false,
        added: "10 Dec 2026",
      },
      {
        id: "b22",
        title: "Normal People",
        author: "Sally Rooney",
        is_read: true,
        added: "29 Nov 2026",
      },
      {
        id: "b23",
        title: "Girl, Woman, Other",
        author: "Bernardine Evaristo",
        is_read: false,
        added: "21 Nov 2026",
      },
    ],
    s5: [],
  });

  current = computed(
    () => this.shelves().find((s) => s.id === this.shelfId()) || this.shelves()[0],
  );
  books = computed(() => this.data()[this.shelfId()] || []);
  isFull = computed(() => this.current().total >= this.MAX);
  remaining = computed(() => Math.max(0, this.MAX - this.current().total));
  fillPct = computed(() => Math.round((this.current().total / this.MAX) * 100) + "%");
  readCount = computed(() => this.books().filter((b) => b.is_read).length);
  otherShelves = computed(() =>
    this.shelves().filter((s) => s.id !== this.shelfId() && s.id !== "s5"),
  );

  tabs = computed(() => {
    const all = this.books().length;
    const read = this.readCount();
    return [
      { value: "all", label: "All " + all },
      { value: "unread", label: "Unread " + (all - read) },
      { value: "read", label: "Read " + read },
    ];
  });

  shown = computed(() => {
    const q = this.query().trim().toLowerCase();
    const t = this.tab();
    return this.books().filter((b) => {
      const byTab = t === "all" || (t === "read" ? b.is_read : !b.is_read);
      const byQuery = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      return byTab && byQuery;
    });
  });

  closePanels() {
    this.moveFor.set(null);
    this.deleteFor.set(null);
    this.moveError.set("");
  }

  clearFilters() {
    this.query.set("");
    this.tab.set("all");
  }

  focusTitle() {
    const el = document.getElementById("book-title");
    if (el) el.focus();
  }

  selectShelf(id) {
    this.shelfId.set(id);
    this.closePanels();
    this.toast.set("");
    this.formNotice.set("");
    this.query.set("");
    this.tab.set("all");
    this.status.set("loading");
    setTimeout(() => {
      if (this.shelfId() !== id) return;
      if (id === "s5") this.status.set("notfound");
      else if (id === "s4" && !this.retried()) this.status.set("error");
      else this.status.set("ready");
    }, 420);
  }

  retryLoad() {
    this.retried.set(true);
    this.selectShelf(this.shelfId());
  }

  addBook() {
    const t = this.newTitle().trim();
    const a = this.newAuthor().trim();
    this.titleError.set(t ? "" : "Enter the book title.");
    this.authorError.set(a ? "" : "Enter the author.");
    this.formNotice.set("");
    if (!t || !a) return;
    if (this.isFull()) {
      this.formNotice.set(
        this.current().name +
          " is full at " +
          this.MAX +
          " books. Delete or move one, then add this book.",
      );
      return;
    }
    const id = "n" + ++this.seq;
    const key = this.shelfId();
    const book = { id: id, title: t, author: a, is_read: false, added: "just now" };
    this.data.update((d) => {
      const next = Object.assign({}, d);
      next[key] = [book].concat(d[key] || []);
      return next;
    });
    this.shelves.update((list) =>
      list.map((s) => (s.id === key ? Object.assign({}, s, { total: s.total + 1 }) : s)),
    );
    this.newTitle.set("");
    this.newAuthor.set("");
    this.query.set("");
    this.tab.set("all");
    this.toast.set('Added "' + t + '" to ' + this.current().name + ". It starts as unread.");
  }

  toggleRead(b) {
    const key = this.shelfId();
    this.data.update((d) => {
      const next = Object.assign({}, d);
      next[key] = d[key].map((x) =>
        x.id === b.id ? Object.assign({}, x, { is_read: !x.is_read }) : x,
      );
      return next;
    });
    this.toast.set('"' + b.title + '" is now ' + (b.is_read ? "unread" : "read") + ".");
  }

  openMove(b) {
    this.deleteFor.set(null);
    this.moveError.set("");
    this.moveTarget.set("");
    this.moveFor.set(this.moveFor() === b.id ? null : b.id);
  }

  openDelete(b) {
    this.moveFor.set(null);
    this.deleteFor.set(this.deleteFor() === b.id ? null : b.id);
  }

  confirmMove(b) {
    const targetId = this.moveTarget();
    if (!targetId) {
      this.moveError.set("Choose the shelf to move it to.");
      return;
    }
    const target = this.shelves().find((s) => s.id === targetId);
    if (target.total >= this.MAX) {
      this.moveError.set(target.name + " is full. A shelf holds at most " + this.MAX + " books.");
      return;
    }
    const from = this.shelfId();
    this.data.update((d) => {
      const next = Object.assign({}, d);
      next[from] = d[from].filter((x) => x.id !== b.id);
      next[targetId] = [b].concat(d[targetId] || []);
      return next;
    });
    this.shelves.update((list) =>
      list.map((s) => {
        if (s.id === from) return Object.assign({}, s, { total: s.total - 1 });
        if (s.id === targetId) return Object.assign({}, s, { total: s.total + 1 });
        return s;
      }),
    );
    this.closePanels();
    this.toast.set(
      'Moved "' +
        b.title +
        '" to ' +
        target.name +
        ". It stays marked " +
        (b.is_read ? "read" : "unread") +
        ".",
    );
  }

  deleteBook(b) {
    const key = this.shelfId();
    this.data.update((d) => {
      const next = Object.assign({}, d);
      next[key] = d[key].filter((x) => x.id !== b.id);
      return next;
    });
    this.shelves.update((list) =>
      list.map((s) => (s.id === key ? Object.assign({}, s, { total: s.total - 1 }) : s)),
    );
    this.closePanels();
    this.toast.set('Deleted "' + b.title + '" from ' + this.current().name + ".");
  }
}
