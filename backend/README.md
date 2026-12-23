# backend

A NestJS 11 service in TypeScript, persisting users, sessions, shelves and books in
PostgreSQL (see `src/schema.ts` and `src/persistence/repository.ts`).

## Configuration

Copy `../.env.example` to `.env` at the repository root (or export the same variables):

- `DATABASE_URL` -- the PostgreSQL connection string. When it is not set, the app falls
  back to an in-memory PostgreSQL (PGlite) that keeps nothing between restarts, which is
  how local runs with no database server and the test suite work. A real deployment
  always sets this.
- `MAX_BOOKS_PER_SHELF` -- how many books one shelf can hold before the app refuses
  another (default 50).

Never put a real credential in source: `.env.example` only ever holds a placeholder such
as `<database-connection-string>`.

## Running it

```bash
npm install
npm run dev     # start the API
npm test        # unit tests (Vitest)
npm run lint
npm run format
```

With `docker compose up` at the repository root, a local PostgreSQL is available at the
`DATABASE_URL` in `.env.example`.
