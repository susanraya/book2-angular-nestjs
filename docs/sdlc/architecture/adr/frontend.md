<!-- sdlc:auto:start adr -->
# ADR-0001: Use Angular 22 for Frontend

Status: Accepted  
Date: 2026-12-22

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Angular 22
- React
- Vue

## Decision Outcome

Chosen option: Angular 22, because Approved stack. Serves the sign-in/sign-up pages, the dashboard and shelf-book views as a single-page app with route guards that keep signed-out visitors on the auth pages, and stores the opaque session token to send as a Bearer header.

## Consequences

A full framework is heavier than needed for a small app, but its built-in router guards, forms and HTTP client cover every screen without extra libraries.
<!-- sdlc:auto:end adr -->