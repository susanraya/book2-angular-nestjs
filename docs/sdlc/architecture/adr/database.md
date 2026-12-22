<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-22

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Approved stack. Relational tables model users, shelves and books directly; a unique composite index enforces one shelf name per person, ON DELETE CASCADE removes a deleted shelf's books, and a COUNT backs the capacity check.

## Consequences

Needs a managed instance to run, but RDS removes the operational burden and data volumes here are tiny.
<!-- sdlc:auto:end adr -->