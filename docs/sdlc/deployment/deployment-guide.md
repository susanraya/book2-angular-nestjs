# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web Static Host | Amazon S3 + CloudFront | Angular 22 static build | CDN edge, no servers | dev |
| API Container | AWS ECS Fargate | NestJS 11 on Node.js (container) | 1 task for dev, horizontally scalable | dev |
| Database | Amazon RDS for PostgreSQL | PostgreSQL 16 | single small instance (db.t-class), automated backups | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p6a3d1756e68e.dshared.amplifyapp.local

**Backend URL:** https://6a3d1756e68e.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_6a3d1756e68e

**Version:** f4d70558fa79

**Commit:** `f4d7055`

**Finished:** 2026-12-23
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_Web_Static_Host["Web Static Host<br/>Amazon S3 + CloudFront"]
  n_API_Container["API Container<br/>AWS ECS Fargate"]
  n_Database["Database<br/>Amazon RDS for PostgreSQL"]
  n_Web_Static_Host -->|"HTTPS"| n_API_Container
  n_API_Container -->|"PostgreSQL/TLS"| n_Database
```
<!-- sdlc:auto:end topology -->
