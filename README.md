# xeni-rebuild

Standalone rebuild repository for Xeni.

This repository is intentionally separate from the legacy `xeni-phase2/main` prototype. Legacy code is reference-only and must not be used as the runtime source of truth.

Current mode:

- demo-first Next.js product prototype
- correct information architecture first
- typed mock domain data instead of full backend implementation
- legacy UI ideas may be reused, legacy state model may not

## Workspace

- `apps/web`: main demo app and current implementation focus
- `apps/api`: reserved for future service extraction if needed
- `apps/worker`: reserved for future async workflows if needed
- `packages/domain`: domain model and aggregates
- `packages/application`: use cases and workflows
- `packages/knowledge`: route, checklist, mapping, and risk knowledge
- `packages/ui`: shared UI assets
- `packages/integrations`: external service adapters

## Local infrastructure

See `docker-compose.yml` and `.env.example`.
