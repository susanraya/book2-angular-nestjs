# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture

Overall system architecture approved as version 1: Angular SPA, NestJS REST API, PostgreSQL database on AWS, realizing all stated sign-up/in/out, shelf, book and capacity requirements.

Lightweight personal bookshelf app built on the approved stack (Angular 22 frontend, NestJS 11 backend, PostgreSQL 16 on AWS). Supports sign-up/sign-in/sign-out; create/delete shelves (name required, ≤100 chars, unique per person); add books (title and author required); view books newest-first; toggle read/unread; move and delete books. MAX_BOOKS_PER_SHELF (default 50) is enforced server-side, and every query is scoped to the signed-in user so another person's data returns not-found. Because the SPA and API are on different origins, sign-in uses a server-side session with an opaque bearer token returned in the response body and sent as Authorization: Bearer on every call; sign-out and idle expiry revoke it in the database.

**Related:** US-001, US-002, US-003, US-004, US-005, US-006, US-007, US-008, US-009, US-010, US-011, US-012, US-013, US-014, US-015, US-016, US-017, US-018, US-019, US-020, US-021

### ARCH-002 · approved · source: architecture:component:web

Angular 22 single-page frontend covering auth pages, dashboard and shelf/book views, with route guards for signed-out visitors.

Component 'web': Angular 22 SPA. Provides sign-in/sign-up pages, a dashboard of shelves, and shelf-book views with forms. Route guards keep signed-out visitors on the auth pages. Stores the opaque session token returned at sign-in and sends it as Authorization: Bearer on every API call.

**Related:** US-001, US-002, US-003, US-004

### ARCH-003 · approved · source: architecture:component:api

NestJS 11 backend with Auth, Shelves and Books modules handling authentication, input validation, ownership enforcement and the shelf capacity limit.

Component 'api': NestJS 11 REST API. Handles sign-up/sign-in/sign-out, validates input, hashes passwords, issues and validates opaque session tokens, enforces per-user ownership on every request, enforces the shelf capacity limit (MAX_BOOKS_PER_SHELF), and exposes all REST endpoints used by the web app.

**Related:** US-001, US-002, US-003, US-005, US-006, US-007, US-008, US-015, US-016, US-017, US-018, US-019, US-020, US-021

### ARCH-004 · approved · source: architecture:component:db

PostgreSQL 16 durable store for users, sessions, shelves and books, enforcing shelf-name uniqueness and cascading deletes.

Component 'db': PostgreSQL 16. Stores users, sessions, shelves and books. Enforces the per-user unique shelf name constraint, cascades shelf deletion to its books, and backs the book-count check used for the capacity limit.

**Related:** US-005, US-006, US-019, US-020, US-021

### ARCH-005 · approved · source: architecture:critical_path:signup

Sign-up immediately establishes a session: duplicate emails and missing fields are rejected, the password is hashed, and an opaque token is returned to the frontend.

A new visitor submits email and password. The API rejects duplicate emails and missing fields, hashes the password, creates the user, opens a session, and returns an opaque token in the response body, which the frontend stores.

**Related:** US-001, US-002

### ARCH-006 · approved · source: architecture:critical_path:add_book

Adding a book requires a live session, verified shelf ownership, and confirmation the shelf is below its capacity limit before insert.

A signed-in person adds a book. The auth guard resolves the bearer token to a live, non-expired session; the Books service then verifies the target shelf belongs to the caller and that it is below MAX_BOOKS_PER_SHELF before inserting the book.

**Related:** US-007, US-008, US-015, US-019, US-021

### ARCH-007 · approved · source: architecture:critical_path:signout

Signing out deletes the session row for the presented token so it can no longer be used, returning the frontend to the sign-in page.

A signed-in person signs out. The API deletes the session row for the presented token so any later use of that token is rejected; the frontend then returns to the sign-in page.

**Related:** US-003

### ARCH-008 · approved · source: architecture:entities

Data model: users, sessions, shelves and books tables back authentication, session revocation, shelf ownership/uniqueness and book attributes.

users: id, email, password_hash, created_at. sessions: id, token, user_id, created_at, expires_at. shelves: id, user_id, name, created_at. books: id, shelf_id, title, author, is_read, created_at.

**Related:** US-001, US-005, US-006, US-007, US-008, US-012, US-013, US-019, US-020, US-021

### ARCH-009 · approved · source: architecture:endpoints

REST API surface: auth endpoints, shelf CRUD/listing, book add/list/read-toggle/move/delete, all scoped to the signed-in user.

POST /auth/signup — create account (email+password required, email unused) and sign in immediately. POST /auth/signin — sign in, returns opaque session token in body. POST /auth/signout — revoke presented token. GET /shelves — list signed-in person's shelves. POST /shelves — create shelf (name required, ≤100 chars, unique per person). DELETE /shelves/:shelfId — delete a shelf and its books. GET /shelves/:shelfId/books — list books on a shelf, newest-first, with title/author/read status. POST /shelves/:shelfId/books — add a book (title and author required) to a shelf below capacity; starts unread. PATCH /books/:bookId/read — mark a book read or not read. PATCH /books/:bookId/move — move a book to another of the person's shelves that is below capacity, keeping title, author and read status. DELETE /books/:bookId — delete a book. Note: the move endpoint is an architecture addition not explicitly called out in the original feature description; flagged for confirmation.

**Related:** US-001, US-002, US-003, US-005, US-006, US-007, US-008, US-009, US-010, US-011, US-012, US-013, US-014, US-015, US-016, US-017, US-018, US-019, US-020, US-021

### ARCH-010 · approved · source: architecture:deployment_nodes

Three managed AWS services host the system: S3+CloudFront for the Angular build, ECS Fargate for the NestJS API, and RDS for PostgreSQL.

Web Static Host: Amazon S3 + CloudFront serving the Angular 22 static build. API Container: AWS ECS Fargate running NestJS 11 on Node.js (container). Database: Amazon RDS for PostgreSQL 16. No hand-maintained servers.

### ARCH-011 · approved · source: architecture:technology_decisions

Approved technology stack: Angular 22, NestJS 11, PostgreSQL 16, on AWS, each chosen over listed alternatives.

Frontend: Angular 22 (alternatives considered: React, Vue) — serves auth pages, dashboard and shelf-book views as an SPA with route guards and bearer-token storage. Backend: NestJS 11 (alternatives: Express, Fastify) — module/controller/service structure separates Auth, Shelves and Books; guards enforce bearer-session, ownership and capacity rules consistently. Database: PostgreSQL 16 (alternatives: MySQL, SQLite) — relational tables for users/shelves/books; unique composite index enforces one shelf name per person; ON DELETE CASCADE removes a deleted shelf's books; COUNT backs the capacity check. Cloud: AWS (alternatives: Azure, Google Cloud) — S3+CloudFront, ECS Fargate and RDS chosen as managed services with small-usage tiers.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web | Angular Web App | Angular 22 | Single-page frontend: sign-in/sign-up pages, dashboard of shelves, shelf-book views, forms and route guards that keep signed-out visitors on the auth pages. Stores the opaque session token and sends it as Authorization: Bearer on every API call. | api |
| api | NestJS REST API | NestJS 11 | Backend application with Auth, Shelves and Books modules. Handles sign-up/sign-in/sign-out, validates input, hashes passwords, issues and validates opaque session tokens, enforces per-user ownership and the shelf capacity limit, and exposes the REST endpoints the web app uses. | db |
| db | PostgreSQL Database | PostgreSQL 16 | Durable store for users, sessions, shelves and books. Enforces the per-user unique shelf name, cascades shelf deletion to its books, and backs the book-count check for the capacity limit. | — |

```mermaid
graph TD
  c_web["Angular Web App"]
  c_api["NestJS REST API"]
  c_db["PostgreSQL Database"]
  c_web --> c_api
  c_api --> c_db
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Sign up and auto sign-in

A new visitor submits email and password. The API rejects duplicate emails and missing fields, hashes the password, creates the user, opens a session and returns an opaque token in the response body which the frontend stores.

- **Components:** web, api, db
- **Modules:** AuthModule, AuthController, AuthService, UsersRepository, SessionsRepository
- **Key functions:** signUp(email: string, password: string), hashPassword(password: string), createSession(userId: string)

```mermaid
sequenceDiagram
  participant W as Web
  participant A as API
  participant D as DB
  W->>A: POST /auth/signup email, password
  A->>D: SELECT user by email
  D-->>A: none
  A->>A: hash password
  A->>D: INSERT user
  A->>D: INSERT session token
  A-->>W: 201 token, user
  W->>W: store token for Bearer header
```

### Authenticated request with ownership and capacity check (add book)

A signed-in person adds a book. The auth guard resolves the bearer token to a live, non-expired session, then the Books service verifies the shelf belongs to the caller and that it is below MAX_BOOKS_PER_SHELF before inserting.

- **Components:** web, api, db
- **Modules:** AuthGuard, BooksModule, BooksController, BooksService, ShelvesRepository, BooksRepository
- **Key functions:** validateSession(token: string), addBook(userId: string, shelfId: string, title: string, author: string), assertShelfOwnedAndNotFull(userId: string, shelfId: string)

```mermaid
sequenceDiagram
  participant W as Web
  participant A as API
  participant D as DB
  W->>A: POST /shelves/:id/books Bearer token
  A->>D: SELECT session by token not expired
  D-->>A: session userId
  A->>D: SELECT shelf by id and userId
  D-->>A: shelf or none
  A->>D: COUNT books on shelf
  D-->>A: count
  alt not owned
    A-->>W: 404 not found
  else full
    A-->>W: 409 shelf is full
  else ok
    A->>D: INSERT book is_read false
    A-->>W: 201 book
  end
```

### Sign out revokes session

A signed-in person signs out. The API deletes the session row for the presented token so any later use of that token is rejected and the frontend returns to the sign-in page.

- **Components:** web, api, db
- **Modules:** AuthModule, AuthController, AuthService, SessionsRepository
- **Key functions:** signOut(token: string), revokeSession(token: string)

```mermaid
sequenceDiagram
  participant W as Web
  participant A as API
  participant D as DB
  W->>A: POST /auth/signout Bearer token
  A->>D: DELETE session by token
  A-->>W: 204 no content
  W->>W: clear stored token, go to sign-in
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web Static Host | Amazon S3 + CloudFront | Angular 22 static build | CDN edge, no servers | dev |
| API Container | AWS ECS Fargate | NestJS 11 on Node.js (container) | 1 task for dev, horizontally scalable | dev |
| Database | Amazon RDS for PostgreSQL | PostgreSQL 16 | single small instance (db.t-class), automated backups | dev |

| Source | Target | Protocol |
|---|---|---|
| Web Static Host | API Container | HTTPS |
| API Container | Database | PostgreSQL/TLS |

```mermaid
graph LR
  n_Web_Static_Host["Web Static Host<br/>Amazon S3 + CloudFront"]
  n_API_Container["API Container<br/>AWS ECS Fargate"]
  n_Database["Database<br/>Amazon RDS for PostgreSQL"]
  n_Web_Static_Host -->|"HTTPS"| n_API_Container
  n_API_Container -->|"PostgreSQL/TLS"| n_Database
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Angular 22 | [ADR-0001](adr/frontend.md) |
| Backend | NestJS 11 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
