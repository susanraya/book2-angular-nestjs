# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-001 · approved · source: requirements:technology-stack

Technology stack approved by the product owner: NestJS backend, Angular frontend, PostgreSQL database, hosted on AWS.

- Backend: NestJS 11.
- Cloud: AWS -- rationale given: a small app like this needs only a container for the backend, a managed PostgreSQL instance (RDS), and somewhere to serve web pages; AWS covers all three with managed services and low-cost small-usage tiers.
- Database: PostgreSQL 16 -- rationale given: users/shelves/books are relational, and rules such as unique shelf name per user, cascading delete of books on shelf delete, and counting books to enforce the cap are reliably enforced by a relational database; data volumes are small so no tuning is needed.
- Frontend: Angular 22.
Design is to use exactly this stack, no substitutions.

### REQ-002 · approved · source: requirements:capabilities-in-scope

The capabilities/services the project will deliver, as approved in requirements.

Capabilities in scope: Authentication, Basic Project Structure, Dashboard, CRUD Screens, REST APIs, Database Integration, Basic Documentation.

### REQ-003 · approved · source: requirements:scope

Delivery scope is lightweight; email sending, payments, and file uploads are explicitly excluded.

Delivery scope: lightweight. Requirements version 1.
Out of scope -- do not design or build: email sending, payments, and file uploads (e.g. book cover images).

### REQ-004 · approved · source: requirements:sign-in-and-accounts

Account creation, sign-in, sign-out, and restriction of signed-out visitors to the sign-in/sign-up pages.

- Create an account: email and password both required, same email cannot be used twice, signed in immediately on success.
- Sign in: email and password; on mismatch a single generic 'invalid email or password' message is shown (no field-specific detail); on success, taken to dashboard.
- Sign out: ends the session and returns to the sign-in page.
- Restrict signed-out visitors: a signed-out person can only reach sign-in and sign-up pages; any other page redirects to sign-in and shows no shelf or book data; any data request is refused.

### REQ-005 · approved · source: requirements:dashboard

A signed-in person lands on a dashboard listing their shelves, with an empty state when they have none.

After signing in, a person lands on a dashboard listing their shelves; selecting a shelf opens its books. When there are no shelves yet, an empty state offers to create the first shelf.

### REQ-006 · approved · source: requirements:shelves

Rules for creating, naming, deleting, and capacity-limiting shelves.

- Create a shelf: name required, at most 100 characters, must differ from the person's other shelf names (otherwise the app explains the problem, e.g. name taken).
- Shelf names are fixed: cannot be changed after creation; no rename option offered.
- Delete a shelf and its books: deletes the shelf and every book on it; other shelves/books untouched.
- Shelf capacity limit: each shelf holds at most a configured number of books, MAX_BOOKS_PER_SHELF, default 50, same for all shelves; adding or moving a book into a full shelf is refused with a 'shelf is full' message.

### REQ-007 · approved · source: requirements:books

Rules for adding, viewing, marking read/unread, moving, and deleting books; title/author fixed after creation.

- Add a book: title and author both required; starts as 'unread'; refused if the shelf is already full.
- View books newest-first: each shows title, author, read status; empty state when a shelf has no books.
- Mark a book read or unread: toggles status, shown on the shelf.
- Move a book between the owner's shelves: keeps title, author, and read status; refused if the target shelf is full.
- Delete a book: removed and no longer appears.
- Book details are fixed: title and author cannot be changed after adding; no edit option offered.

### REQ-008 · approved · source: requirements:platform-and-documentation

Data persistence in PostgreSQL, REST API parity with the screens, and basic setup documentation requirements.

- Store data in PostgreSQL: accounts, shelves and books persisted so a person's data is retrieved exactly as left after sign-out/sign-in.
- REST API for shelves and books: endpoints for sign-in, shelves, and books; each endpoint applies the same ownership, capacity, and required-field rules as the screens.
- Basic setup documentation: explains how to supply the PostgreSQL connection and the shelf capacity value (default 50) using placeholders rather than real credentials, how to run the app, and records that load/performance testing are out of scope.

### REQ-009 · approved · source: requirements:NFR-001

[security] Passwords must be stored only as hashes, never as plain text.

Account passwords are stored only in hashed form and never as plain text, so a person's password cannot be read back from the stored data.

### REQ-010 · approved · source: requirements:NFR-002

[security] Sessions end on sign-out and expire after an idle period.

A signed-in session ends when the person signs out, and expires after its configured idle lifetime; after either, the next request needing authentication requires signing in again.

### REQ-011 · approved · source: requirements:NFR-003

[security] Unauthenticated access is refused for pages and API requests.

People who are not signed in are redirected to the sign-in page with no shelf or book data shown; any data API request made without being signed in is rejected as unauthorised.

### REQ-012 · approved · source: requirements:NFR-004

[security] Sign-in failures show one generic message, revealing nothing about which field was wrong.

When sign-in details do not match an account, the app shows a single generic 'invalid email or password' message without indicating which field was wrong.

### REQ-013 · approved · source: requirements:NFR-005

[privacy] Each person can see and change only their own shelves and books.

A signed-in person can view and change only their own shelves and books; a shelf or book belonging to someone else appears as 'not found', whether reached through the screens or by its identifier on the API.

### REQ-014 · approved · source: requirements:NFR-006

[maintainability] Configuration and secrets are supplied externally, never hardcoded.

The PostgreSQL connection and the shelf capacity value (default 50) are supplied through configuration using placeholders such as <database-connection-string>, with no real credentials kept in source.

### REQ-015 · approved · source: requirements:NFR-007

[security, accepted risk] No password reset flow is offered since email is out of scope.

Because email sending is out of scope, no 'forgot password' or password reset flow is offered; a password can only be set at sign-up. This is an accepted limitation recorded in the documentation.

### REQ-016 · approved · source: requirements:NFR-008

[performance, accepted risk] Load and performance testing are out of scope given the expected small user base.

The app is expected to serve a small number of individual users with modest data volumes, so load and performance testing are not carried out. This is an accepted limitation recorded in the documentation.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-22

**Capabilities in scope:** Authentication, Basic Project Structure, Dashboard, CRUD Screens, REST APIs, Database Integration, Basic Documentation

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | NestJS | — |
| cloud | AWS | A small app like this needs only a container for the backend, a managed PostgreSQL instance, and somewhere to serve the web pages. AWS covers all three with managed services (RDS for the database) so you are not maintaining servers by hand, and its small-usage tiers keep cost low while your user numbers stay modest. |
| database | PostgreSQL | You explicitly required PostgreSQL, and it is the right fit: users, shelves, and books are plainly related tables, and the rules you described (unique shelf name per user, deleting a shelf deletes its books, counting books to enforce the cap) are exactly what a relational database enforces reliably. Your data volumes are small, so it will be fast with no tuning. |
| frontend | Angular | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Authentication & Account Access

Sign-up, sign-in and sign-out for the personal bookshelf app. A signed-out person can only reach the sign-in page. Passwords are set at sign-up and stored hashed. Note: email is excluded, so there is no password reset / 'forgot password' flow — a password can only be set at sign-up (assumption).

### US-001: Sign up with email and password

**Priority:** critical

> As a new visitor, I want to create an account with my email and a password, so that I can start building my own bookshelves.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the sign-up page and no account exists for the email I enter | I submit a valid email and a password | my account is created, my password is stored only in hashed form (never in plain text), and I am signed in |
| AC-002 | I am on the sign-up page | I submit with the email or the password missing | the account is not created and the app tells me the missing field is required |
| AC-003 | an account already exists for the email I enter | I submit the sign-up form with that email | no second account is created and the app tells me the email is already in use |

### US-002: Sign in to my account

**Priority:** critical

> As a registered person, I want to sign in with my email and password, so that I can access my shelves and books.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have an account | I submit my correct email and password on the sign-in page | I am signed in and taken to my dashboard |
| AC-005 | I am on the sign-in page | I submit an email and password that do not match any account | I am not signed in and the app shows a generic 'invalid email or password' message without revealing which field was wrong |

### US-003: Sign out

**Priority:** high

> As a signed-in person, I want to sign out, so that my session ends and no one else using this device can reach my shelves.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am signed in | I choose sign out | my session ends and I am returned to the sign-in page |
| AC-007 | I have just signed out | I try to open a page that requires signing in | I am shown the sign-in page instead |

### US-004: Signed-out visitors are restricted to the sign-in page

**Priority:** critical

> As a person who is not signed in, I want to be prevented from reaching any shelf or book page, so that no one can view bookshelf data without signing in.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I am not signed in | I request any page other than sign-in or sign-up | I am redirected to the sign-in page and shown no shelf or book data |
| AC-009 | I am not signed in | I call any data API endpoint | the request is rejected as unauthorised |

### US-005: Sessions expire and no password reset flow exists

**Priority:** medium

> As a account owner, I want my session to expire and to know a password is set only at sign-up, so that I understand how access is secured given email features are excluded.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I signed in and left my session idle beyond its configured lifetime | I next make a request that requires authentication | my session is treated as expired and I must sign in again |
| AC-011 | email sending is excluded from this product | I look for a 'forgot password' or password reset option | none is offered, and the documentation records that a password can only be set at sign-up (assumption: no reset flow because email is out of scope) |

## EPIC-002: Shelf Management

Signed-in people create and delete shelves. Shelf names are required, at most 100 characters, and unique per person. Shelves cannot be renamed after creation (assumption: renaming was not selected as a needed action). Deleting a shelf also deletes its books. Each shelf holds at most MAX_BOOKS_PER_SHELF books.

### US-006: Create a shelf

**Priority:** critical

> As a signed-in person, I want to create a shelf with a name, so that I can organise my books.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I am signed in and have no shelf named 'To Read' | I create a shelf named 'To Read' | the shelf is created under my account and appears in my shelf list |
| AC-013 | I am creating a shelf | I submit with an empty name | the shelf is not created and the app tells me a name is required |
| AC-014 | I am creating a shelf | I submit a name longer than 100 characters | the shelf is not created and the app tells me the name may be at most 100 characters |
| AC-015 | I already have a shelf named 'To Read' | I try to create another shelf named 'To Read' | the shelf is not created and the app tells me the name is taken |

### US-007: Shelf names cannot be renamed

**Priority:** low

> As a signed-in person, I want to understand that a shelf name is fixed once created, so that I have clear expectations about editing shelves.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I have an existing shelf | I view the shelf | no option to rename the shelf is offered (assumption: renaming was not selected as a needed action) |

### US-008: Delete a shelf and its books

**Priority:** high

> As a signed-in person, I want to delete one of my shelves, so that I can remove shelves I no longer need.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I own a shelf that holds some books | I delete that shelf | the shelf and all books on it are removed and no longer appear in my account |
| AC-018 | I own a shelf | I delete it | my other shelves and their books are unaffected |

### US-009: Shelf capacity limit

**Priority:** high

> As a signed-in person, I want each shelf to hold at most MAX_BOOKS_PER_SHELF books, so that shelves stay within the configured limit.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | MAX_BOOKS_PER_SHELF is a server-side configuration value (environment variable) with a default of 50, applying to all shelves and not editable per user | the application starts | the configured value is used as the capacity for every shelf (assumption: it is global server-side config, not a per-user setting) |
| AC-020 | one of my shelves already holds MAX_BOOKS_PER_SHELF books | I try to add another book to it | the book is not added and the app tells me the shelf is full |

## EPIC-003: Book Management

Signed-in people add books to their shelves, view them newest-first, mark them read or unread, move them between their own shelves, and delete them. Title and author are required at add time and cannot be edited afterwards (assumption: editing was not selected as a needed action).

### US-010: Add a book to a shelf

**Priority:** critical

> As a signed-in person, I want to add a book with a title and author to one of my shelves, so that I can track the books I own or want to read.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | I own a shelf that is below its capacity | I add a book with a title and an author to it | the book is created on that shelf with read status 'unread' by default |
| AC-022 | I am adding a book | I submit with the title or the author missing | the book is not added and the app tells me the missing field is required |
| AC-023 | the target shelf already holds MAX_BOOKS_PER_SHELF books | I try to add a book to it | the book is not added and the app tells me the shelf is full |

### US-011: View books on a shelf newest-first

**Priority:** high

> As a signed-in person, I want to see the books on a shelf in newest-first order with their details, so that I can review what is on the shelf.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I own a shelf with several books added at different times | I open the shelf | its books are listed newest-first, each showing title, author and read status |
| AC-025 | I own a shelf with no books | I open the shelf | the shelf shows an empty state indicating it has no books |

### US-012: Mark a book read or unread

**Priority:** high

> As a signed-in person, I want to toggle a book between read and unread, so that I can track my reading progress.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | one of my books is marked unread | I mark it as read | its read status becomes read and the change is shown on the shelf |
| AC-027 | one of my books is marked read | I mark it as unread | its read status becomes unread and the change is shown on the shelf |

### US-013: Move a book to another of my shelves

**Priority:** medium

> As a signed-in person, I want to move a book from one of my shelves to another, so that I can reorganise my collection.

| ID | Given | When | Then |
|---|---|---|---|
| AC-028 | I own both the source and target shelves and the target shelf is below capacity | I move a book to the target shelf | the book leaves the source shelf and appears on the target shelf, keeping its title, author and read status |
| AC-029 | the target shelf already holds MAX_BOOKS_PER_SHELF books | I try to move a book into it | the book is not moved and the app shows the same 'shelf is full' message as when adding (assumption) |

### US-014: Delete a book

**Priority:** medium

> As a signed-in person, I want to delete a book from a shelf, so that I can remove books I no longer want to track.

| ID | Given | When | Then |
|---|---|---|---|
| AC-030 | I own a book on one of my shelves | I delete that book | the book is removed and no longer appears on the shelf |

### US-015: Book title and author cannot be edited after adding

**Priority:** low

> As a signed-in person, I want to understand that a book's title and author are fixed once added, so that I have clear expectations about editing books.

| ID | Given | When | Then |
|---|---|---|---|
| AC-031 | I have an existing book | I view the book | no option to edit its title or author is offered (assumption: editing was not selected as a needed action) |

## EPIC-004: Data Isolation & Access Control

Each person can see and change only their own shelves and books. Another person's shelf or book must appear as 'not found'.

### US-016: See only my own shelves and books

**Priority:** critical

> As a signed-in person, I want my dashboard and lists to show only my own shelves and books, so that my data stays private to me.

| ID | Given | When | Then |
|---|---|---|---|
| AC-032 | other people have their own shelves and books | I view my shelves and their books | only shelves and books belonging to my account are shown |

### US-017: Another person's shelf or book appears as not found

**Priority:** critical

> As a signed-in person, I want to be unable to view or change shelves and books that are not mine, so that no one can reach another person's data by guessing identifiers.

| ID | Given | When | Then |
|---|---|---|---|
| AC-033 | a shelf or book belongs to another person | I request or try to act on it by its identifier | the app responds as 'not found' and the action is not performed |

## EPIC-005: Dashboard

A signed-in person's landing view listing their shelves and giving access to create shelves and open a shelf's books.

### US-018: View my dashboard of shelves

**Priority:** high

> As a signed-in person, I want a dashboard listing my shelves, so that I can navigate to any shelf and manage my collection from one place.

| ID | Given | When | Then |
|---|---|---|---|
| AC-034 | I am signed in and have one or more shelves | I open the dashboard | my shelves are listed, each opening its books when selected |
| AC-035 | I am signed in and have no shelves yet | I open the dashboard | an empty state is shown with the option to create my first shelf |

## EPIC-006: Platform, Data Store & Documentation

Technical foundation: a web application (web pages and API) backed by PostgreSQL, with basic setup documentation. Assumption: served to a small number of individual users with modest data volumes; load and performance testing are out of scope.

### US-019: Persist all data in PostgreSQL

**Priority:** critical

> As a account owner, I want all accounts, shelves and books stored in PostgreSQL, so that my data is kept reliably between sessions.

| ID | Given | When | Then |
|---|---|---|---|
| AC-036 | I create accounts, shelves and books | I sign out and sign in again later | my shelves and books are retrieved from PostgreSQL exactly as I left them |
| AC-037 | the application needs a database connection | it is configured | the PostgreSQL connection is supplied via configuration using a placeholder such as <database-connection-string> and never a real credential in source |

### US-020: REST API for shelves and books

**Priority:** high

> As a developer integrating the front end, I want REST endpoints for authentication, shelves and books, so that the web pages can perform all supported actions.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | I am signed in | I call the REST endpoints to create, list, move or delete shelves and books | each endpoint performs the action and enforces ownership, the capacity limit and required-field rules consistently with the web pages |
| AC-039 | a request is unauthenticated or targets another person's data | it reaches any API endpoint | it is rejected as unauthorised or responds 'not found' respectively |

### US-021: Basic setup documentation

**Priority:** medium

> As a developer setting up the project, I want basic documentation covering configuration and running the app, so that I can install, configure and run it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | I have the project source | I follow the documentation | it explains how to set the PostgreSQL connection and MAX_BOOKS_PER_SHELF (default 50), using placeholders such as <database-password> rather than real credentials, and how to run the app |
| AC-041 | the product is expected to serve a small number of users with modest data volumes | I read the documentation | it records that load and performance testing are out of scope (assumption) |
<!-- sdlc:auto:end epics -->
