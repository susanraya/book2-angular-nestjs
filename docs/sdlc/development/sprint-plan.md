# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

EPIC-006 Platform, Data Store & Documentation + EPIC-001 Authentication & Account Access

Capacity: 30 points · Committed: 13

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-019 | Story | Persist all data in PostgreSQL | 5 | backend-agent | — |
| US-001 | Story | Sign up with email and password | 3 | backend-agent | US-019 |
| US-002 | Story | Sign in to my account | 3 | backend-agent | US-001 |
| US-003 | Story | Sign out | 2 | backend-agent | US-002 |

## Sprint 2: Sprint 2

EPIC-002 Shelf Management

Capacity: 30 points · Committed: 10

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-006 | Story | Create a shelf | 3 | backend-agent | US-001 |
| US-008 | Story | Delete a shelf and its books | 3 | backend-agent | US-006 |
| US-009 | Story | Shelf capacity limit | 3 | backend-agent | US-006 |
| US-007 | Story | Shelf names cannot be renamed | 1 | frontend-agent | US-006 |

## Sprint 3: Sprint 3

EPIC-003 Book Management

Capacity: 30 points · Committed: 15

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-010 | Story | Add a book to a shelf | 3 | backend-agent | US-006, US-009 |
| US-011 | Story | View books on a shelf newest-first | 2 | backend-agent | US-010 |
| US-012 | Story | Mark a book read or unread | 2 | backend-agent | US-010 |
| US-013 | Story | Move a book to another of my shelves | 5 | backend-agent | US-010, US-009 |
| US-014 | Story | Delete a book | 2 | backend-agent | US-010 |
| US-015 | Story | Book title and author cannot be edited after adding | 1 | frontend-agent | US-010 |

## Sprint 4: Sprint 4

EPIC-004 Data Isolation & Access Control + EPIC-005 Dashboard

Capacity: 30 points · Committed: 9

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-016 | Story | See only my own shelves and books | 3 | backend-agent | US-006, US-010 |
| US-017 | Story | Another person's shelf or book appears as not found | 3 | backend-agent | US-006, US-010 |
| US-018 | Story | View my dashboard of shelves | 3 | frontend-agent | US-006 |

## Sprint 5: Sprint 5

Non-functional requirements and validation

Capacity: 30 points · Committed: 13

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-004 | Story | Signed-out visitors are restricted to the sign-in page | 3 | backend-agent | US-002 |
| US-020 | Story | REST API for shelves and books | 5 | qa-agent | US-006, US-008, US-009, US-010, US-011, US-012, US-013, US-014, US-016, US-017 |
| US-005 | Story | Sessions expire and no password reset flow exists | 3 | backend-agent | US-002 |
| US-021 | Story | Basic setup documentation | 2 | devops-agent | US-019, US-009 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
