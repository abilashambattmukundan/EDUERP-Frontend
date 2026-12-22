# Dedicated domain workspace implementation

## Scope added

The feature branch now includes a module-specific domain workbench for every SRS module EDU-001 through EDU-044.

Each module has its own explicitly defined:
- screen/work-area names;
- primary workflow intent;
- task/action checklist;
- lifecycle state vocabulary; and
- evidence expected from the authoritative workflow.

The workbench is rendered from the module code and replaces the former shared five-tab operations console in the module route. The generic record table remains available for browsing and local UI prototyping.

## Important runtime boundary

The new workbench is a frontend interaction and workflow-design surface. It does not create, approve, publish, issue, settle, sign, or persist domain transactions. Its checklist, notes and selected lifecycle state are browser-local preview state.

The existing record create/edit/delete table is also explicitly local demo state. CSV export from that table is based on the current local records; it is not a live report service.

## Backend integration still required

No backend repository or OpenAPI contract was supplied as part of this implementation request. Consequently, the following cannot be honestly marked complete:
- production authentication, MFA, session revocation and identity-provider integration;
- server-side role/permission enforcement and tenant/branch scoping;
- persistent domain repositories, transaction boundaries and concurrency control;
- admissions document storage and verification;
- timetable conflict detection and authoritative scheduling;
- attendance capture, correction approval and immutable attendance history;
- question-bank security, exam session controls, moderation and result publication;
- payroll calculation, fee ledger, refunds, payment reconciliation and settlement;
- document signing provider, confidential case access and configurable approval execution;
- server-backed report queries, row-level privacy, export authorization and audit;
- operational backup/restore, notifications and external provider integrations.

Each domain integration must use a versioned API contract, authenticated actor context, scoped resource identifiers, server-side validation, idempotency where applicable, concurrency/version checks, auditable decisions and authoritative response data.

## Validation

A Vitest coverage test asserts that all 44 SRS module codes have a domain specification with at least four work areas, four actions, three lifecycle states and an evidence description. Existing module and role mapping tests remain in place.

CI is triggered on the feature branch for the latest commit. Browser-based acceptance, keyboard-only workflows, assistive-technology checks and live API contract tests remain separate release gates and must be run before claiming full SRS completion.
