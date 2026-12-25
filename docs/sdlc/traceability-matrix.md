# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Sign up with email and password | US-001 | 1 | POST /auth/signup, api, db, users, web | backend/src/api/api.controller.ts, backend/src/api/api.module.ts, backend/src/app.module.ts, backend/src/auth/auth.service.ts, backend/src/auth/dto/signup.dto.ts +7 more | 8938d53 | delivered | failed | 0 | No tests | 0/3 tested · 0/3 passing | 06e1aa94843a |
| US-002 | EPIC-001 | Sign in to my account | US-002 | 1 | POST /auth/signin, api, db, sessions, users, web | backend/src/api/api.controller.ts, backend/src/auth/auth.service.ts, backend/src/auth/dto/signin.dto.ts, backend/src/errors.ts, backend/tests/integration/auth-signin.test.ts +5 more | 5e7a031 | delivered | succeeded | 0 | No tests | 0/2 tested · 0/2 passing | 06e1aa94843a |
| US-003 | EPIC-001 | Sign out | US-003 | 1 | POST /auth/signout, api, sessions, web | backend/src/api/api.controller.ts, backend/src/auth/auth.service.ts, backend/src/errors.ts, backend/tests/integration/auth-signout.test.ts, backend/tests/unit/auth-signout.test.ts +9 more | fd29586 | delivered | succeeded | 0 | No tests | 0/2 tested · 0/2 passing | 06e1aa94843a |
| US-004 | EPIC-001 | Signed-out visitors are restricted to the sign-in page | US-004 | 5 | api, sessions, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-005 | EPIC-001 | Sessions expire and no password reset flow exists | US-005 | 5 | api, sessions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Create a shelf | US-006 | 2 | GET /shelves, POST /shelves, api, db, shelves, web | backend/src/api/api.controller.ts, backend/src/api/api.module.ts, backend/src/auth/auth.service.ts, backend/src/errors.ts, backend/src/persistence/repository.ts +10 more | c1e87d2 | delivered | failed | 0 | No tests | 0/4 tested · 0/4 passing | 06e1aa94843a |
| US-007 | EPIC-002 | Shelf names cannot be renamed | US-007 | 2 | shelves, web | — | — | failed | failed | 0 | No tests | 0/1 tested · 0/1 passing | 06e1aa94843a |
| US-008 | EPIC-002 | Delete a shelf and its books | US-008 | 2 | DELETE /shelves/:shelfId, api, books, db, shelves | — | — | failed | failed | 0 | No tests | 0/2 tested · 0/2 passing | 06e1aa94843a |
| US-009 | EPIC-002 | Shelf capacity limit | US-009 | 2 | api, books, shelves | — | — | failed | skipped | 0 | No tests | 0/2 tested · 0/2 passing | 06e1aa94843a |
| US-010 | EPIC-003 | Add a book to a shelf | US-010 | 3 | POST /shelves/:shelfId/books, api, books, db, shelves, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-011 | EPIC-003 | View books on a shelf newest-first | US-011 | 3 | GET /shelves/:shelfId/books, api, books, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-003 | Mark a book read or unread | US-012 | 3 | PATCH /books/:bookId/read, api, books, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-013 | EPIC-003 | Move a book to another of my shelves | US-013 | 3 | PATCH /books/:bookId/move, api, books, db, shelves | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-003 | Delete a book | US-014 | 3 | DELETE /books/:bookId, api, books, db | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-015 | EPIC-003 | Book title and author cannot be edited after adding | US-015 | 3 | books, web | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-016 | EPIC-004 | See only my own shelves and books | US-016 | 4 | GET /shelves, GET /shelves/:shelfId/books, api, books, shelves, users | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-017 | EPIC-004 | Another person's shelf or book appears as not found | US-017 | 4 | api, books, shelves | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-018 | EPIC-005 | View my dashboard of shelves | US-018 | 4 | GET /shelves, api, shelves, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-019 | EPIC-006 | Persist all data in PostgreSQL | US-019 | 1 | api, books, db, sessions, shelves, users | .env.example, README.md, backend/README.md, backend/src/persistence/repository.ts, backend/src/schema.ts +3 more | b051bab | delivered | skipped | 0 | No tests | 0/2 tested · 0/2 passing | 06e1aa94843a |
| US-020 | EPIC-006 | REST API for shelves and books | US-020 | 5 | DELETE /books/:bookId, DELETE /shelves/:shelfId, GET /shelves, GET /shelves/:shelfId/books, PATCH /books/:bookId/move, PATCH /books/:bookId/read, POST /auth/signin, POST /auth/signout, POST /auth/signup, POST /shelves, POST /shelves/:shelfId/books, api, books, shelves, users | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-021 | EPIC-006 | Basic setup documentation | US-021 | 5 | — | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->
