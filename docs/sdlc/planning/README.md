# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Sign-up, sign-in and sign-out for the app; a signed-out person can only reach the sign-in page.

Passwords are set at sign-up and stored hashed. Note: email is excluded, so there is no password reset / 'forgot password' flow -- a password can only be set at sign-up (assumption).

**Related:** US-001, US-002, US-003, US-004, US-005

### EPIC-002 · approved · source: planning:EPIC-002

Signed-in people create and delete shelves; shelf names are required, capped at 100 characters, unique per person, and fixed once created.

Shelves cannot be renamed after creation (assumption: renaming was not selected as a needed action). Deleting a shelf also deletes its books. Each shelf holds at most MAX_BOOKS_PER_SHELF books.

**Related:** US-006, US-007, US-008, US-009

### EPIC-003 · approved · source: planning:EPIC-003

Signed-in people add books to shelves, view them newest-first, mark read/unread, move between their own shelves, and delete them.

Title and author are required at add time and cannot be edited afterwards (assumption: editing was not selected as a needed action).

**Related:** US-010, US-011, US-012, US-013, US-014, US-015

### EPIC-004 · approved · source: planning:EPIC-004

Each person can see and change only their own shelves and books; another person's shelf or book must appear as 'not found'.

Covers data isolation and access control across screens and API.

**Related:** US-016, US-017

### EPIC-005 · approved · source: planning:EPIC-005

A signed-in person's landing view listing their shelves and giving access to create shelves and open a shelf's books.

Dashboard serves as the central navigation point for shelf and book management.

**Related:** US-018

### EPIC-006 · approved · source: planning:EPIC-006

Technical foundation: a web application (pages and API) backed by PostgreSQL, with basic setup documentation.

Assumption: served to a small number of individual users with modest data volumes; load and performance testing are out of scope.

**Related:** US-019, US-020, US-021
<!-- sdlc:auto:end narrative -->
