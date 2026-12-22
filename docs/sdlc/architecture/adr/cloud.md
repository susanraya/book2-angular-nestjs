<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-22

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- Google Cloud

## Decision Outcome

Chosen option: AWS, because Approved stack. S3+CloudFront serve the Angular build, ECS Fargate runs the NestJS container, and RDS hosts PostgreSQL 16 — three managed services with small-usage tiers and no hand-maintained servers.

## Consequences

Managing three services has some setup cost, but each is managed and scales down to small, low-cost tiers for modest usage.
<!-- sdlc:auto:end adr -->