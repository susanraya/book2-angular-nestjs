<!-- sdlc:auto:start adr -->
# ADR-0002: Use NestJS 11 for Backend

Status: Accepted  
Date: 2026-12-22

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- NestJS 11
- Express
- Fastify

## Decision Outcome

Chosen option: NestJS 11, because Approved stack. Its module/controller/service structure cleanly separates Auth, Shelves and Books, and guards enforce the bearer-session, ownership and capacity rules consistently across every endpoint.

## Consequences

More structure/boilerplate than a bare Express app, but the clarity pays off for the per-user isolation and validation rules this app needs.
<!-- sdlc:auto:end adr -->