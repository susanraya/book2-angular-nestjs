# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Covers sign-up, sign-in and sign-out for the app, restricting signed-out visitors to the sign-in page only. Passwords set at sign-up are stored hashed; there is no password-reset flow since email is out of scope.

Epic goal: sign-up, sign-in and sign-out for the personal bookshelf app; a signed-out person can only reach the sign-in page; passwords set at sign-up are stored hashed. Documented assumption: no 'forgot password' flow exists because email is excluded from scope.

**Related:** US-001, US-002, US-003, US-004, US-005

### EPIC-002 · approved · source: planning:EPIC-002

Signed-in people create and delete shelves; shelf names are required, capped at 100 characters, and unique per person. Deleting a shelf also deletes its books, and each shelf is capped at MAX_BOOKS_PER_SHELF books.

Epic goal: shelf creation and deletion with name validation (required, ≤100 chars, unique per person) and a per-shelf capacity limit. Documented assumptions: shelves cannot be renamed after creation (renaming not selected as a needed action), and MAX_BOOKS_PER_SHELF is global server-side config (default 50), not a per-user setting.

**Related:** US-006, US-007, US-008, US-009

### EPIC-003 · approved · source: planning:EPIC-003

Signed-in people add books (title and author required) to shelves, view them newest-first, toggle read/unread, move books between their own shelves, and delete books.

Epic goal: book management across a person's own shelves -- add, list (newest-first with title/author/read status), mark read/unread, move between own shelves, and delete. Documented assumption: title and author cannot be edited after adding (editing not selected as a needed action).

**Related:** US-010, US-011, US-012, US-013, US-014, US-015

### EPIC-004 · approved · source: planning:EPIC-004

Each person sees and can act only on their own shelves and books; another person's shelf or book must appear as not found rather than revealing it exists.

Epic goal: data isolation and access control -- dashboards/lists show only the signed-in person's own data, and requests targeting another person's shelf or book by identifier respond as not found with no action performed.

**Related:** US-016, US-017

### EPIC-005 · approved · source: planning:EPIC-005

Provides the signed-in person's landing dashboard listing their shelves, with an empty state and option to create a first shelf when none exist.

Epic goal: a dashboard view listing a signed-in person's shelves and giving access to create shelves and open a shelf's books.

**Related:** US-018

### EPIC-006 · approved · source: planning:EPIC-006

Establishes the technical foundation: a web app and REST API backed by PostgreSQL, plus basic setup documentation covering configuration and running the app.

Epic goal: technical foundation -- persist all data in PostgreSQL, expose REST endpoints for auth/shelves/books enforcing ownership/capacity/required-field rules, and provide basic setup documentation (DB connection, MAX_BOOKS_PER_SHELF, run instructions). Documented assumption: the product serves a small number of individual users with modest data volumes, so load and performance testing are out of scope.

**Related:** US-019, US-020, US-021

### SPRINT-1 · approved · source: planning:SPRINT-1

Sprint 1 targets EPIC-006 (Platform, Data Store & Documentation) and EPIC-001 (Authentication & Account Access), capacity 30.

Goal: 'EPIC-006 Platform, Data Store & Documentation + EPIC-001 Authentication & Account Access'. Items inferred from matching story epics to the stated goal (not explicitly linked per-item in the input): US-019 Persist all data in PostgreSQL (5pt, backend-agent), US-020 REST API for shelves and books (5pt, qa-agent), US-021 Basic setup documentation (2pt, devops-agent), US-001 Sign up (3pt, backend-agent), US-002 Sign in (3pt, backend-agent), US-003 Sign out (2pt, backend-agent), US-004 Signed-out visitors restricted (3pt, backend-agent), US-005 Sessions expire / no reset flow (3pt, backend-agent). Sum of inferred points: 26 of 30 capacity.

**Related:** US-019, US-020, US-021, US-001, US-002, US-003, US-004, US-005

### SPRINT-2 · approved · source: planning:SPRINT-2

Sprint 2 targets EPIC-002 (Shelf Management), capacity 30.

Goal: 'EPIC-002 Shelf Management'. Items inferred from epic match: US-006 Create a shelf (3pt, backend-agent), US-007 Shelf names cannot be renamed (1pt, frontend-agent), US-008 Delete a shelf and its books (3pt, backend-agent), US-009 Shelf capacity limit (3pt, backend-agent). Sum of inferred points: 10 of 30 capacity.

**Related:** US-006, US-007, US-008, US-009

### SPRINT-3 · approved · source: planning:SPRINT-3

Sprint 3 targets EPIC-003 (Book Management), capacity 30.

Goal: 'EPIC-003 Book Management'. Items inferred from epic match: US-010 Add a book (3pt, backend-agent), US-011 View books newest-first (2pt, backend-agent), US-012 Mark read/unread (2pt, backend-agent), US-013 Move a book (5pt, backend-agent), US-014 Delete a book (2pt, backend-agent), US-015 Title/author not editable (1pt, frontend-agent). Sum of inferred points: 15 of 30 capacity.

**Related:** US-010, US-011, US-012, US-013, US-014, US-015

### SPRINT-4 · approved · source: planning:SPRINT-4

Sprint 4 targets EPIC-004 (Data Isolation & Access Control) and EPIC-005 (Dashboard), capacity 30.

Goal: 'EPIC-004 Data Isolation & Access Control + EPIC-005 Dashboard'. Items inferred from epic match: US-016 See only my own shelves and books (3pt, backend-agent), US-017 Another person's shelf or book appears as not found (3pt, backend-agent), US-018 View my dashboard of shelves (3pt, frontend-agent). Sum of inferred points: 9 of 30 capacity.

**Related:** US-016, US-017, US-018

### SPRINT-5 · approved · source: planning:SPRINT-5

Sprint 5 goal is 'Non-functional requirements and validation', capacity 30, but the input lists no backlog items matching this goal.

Goal: 'Non-functional requirements and validation'. No stories or epics in the provided item list correspond to this goal; no items can be attributed to this sprint from the given input.
<!-- sdlc:auto:end narrative -->
