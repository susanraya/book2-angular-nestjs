# API Reference

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start endpoints -->
| Method | Path | Handler | Source | Summary |
|---|---|---|---|---|
| POST | /auth/signin | postAuthSignin | `backend/src/api/api.controller.ts:53` | — |
| POST | /auth/signout | postAuthSignout | `backend/src/api/api.controller.ts:66` | — |
| POST | /auth/signup | postAuthSignup | `backend/src/api/api.controller.ts:40` | — |
| DELETE | /books/{bookId} | deleteBooksBookid | `backend/src/api/api.controller.ts:150` | — |
| PATCH | /books/{bookId}/move | patchBooksBookidMove | `backend/src/api/api.controller.ts:139` | — |
| PATCH | /books/{bookId}/read | patchBooksBookidRead | `backend/src/api/api.controller.ts:128` | — |
| GET | /health | health | `backend/src/health.controller.ts:6` | — |
| GET | /shelves | getShelves | `backend/src/api/api.controller.ts:76` | — |
| POST | /shelves | postShelves | `backend/src/api/api.controller.ts:86` | — |
| DELETE | /shelves/{shelfId} | deleteShelvesShelfid | `backend/src/api/api.controller.ts:97` | — |
| GET | /shelves/{shelfId}/books | getShelvesShelfidBooks | `backend/src/api/api.controller.ts:108` | — |
| POST | /shelves/{shelfId}/books | postShelvesShelfidBooks | `backend/src/api/api.controller.ts:118` | — |
<!-- sdlc:auto:end endpoints -->

<!-- sdlc:auto:start drift -->
**Designed but missing:**

- DELETE /books/:bookId
- DELETE /shelves/:shelfId
- GET /shelves/:shelfId/books
- PATCH /books/:bookId/move
- PATCH /books/:bookId/read
- POST /shelves/:shelfId/books

**Code only:**

- DELETE /books/{bookId}
- DELETE /shelves/{shelfId}
- GET /shelves/{shelfId}/books
- PATCH /books/{bookId}/move
- PATCH /books/{bookId}/read
- POST /shelves/{shelfId}/books
<!-- sdlc:auto:end drift -->

<!-- sdlc:auto:start source -->
Generated from commit `f4d7055`
<!-- sdlc:auto:end source -->
