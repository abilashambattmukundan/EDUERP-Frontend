# EDUERP Backend Integration Contract Register

**Status:** Contract-planning baseline; no backend implementation or OpenAPI contract has been verified.
**Frontend branch:** `feat/international-premium-ui-refresh`
**SRS baseline:** EDU-SRS-001 v1.0; FR-COM-001 through FR-COM-010.
**Last reviewed:** 2026-12-23

## 1. Purpose and non-goals

This register converts the frontend SRS audit into an integration gate. It identifies the backend capabilities and contract evidence required before local demo state can be replaced with live operations.

This document does **not** define deployable endpoint paths, claim that APIs exist, or authorize enabling live mutations. No EDUERP backend repository or OpenAPI document was available in the connected repository set during this review. Proposed resource names in the frontend remain unverified.

## 2. Contract acceptance rules

A backend capability is eligible for frontend integration only when all of the following are available:

1. An authoritative OpenAPI document or versioned contract owned by the backend.
2. Request and response schemas, including nullability, validation constraints, enum values and pagination.
3. Authentication requirements and server-enforced tenant, institution, branch, role, relationship and record scope.
4. Error model with stable machine-readable codes and correlation identifiers.
5. Mutation semantics: idempotency, concurrency/version handling, transaction boundaries and retry rules.
6. Audit and approval behaviour for protected operations.
7. Contract tests and representative success, validation, denied, conflict and failure examples.
8. A non-production environment and test identities/data suitable for end-to-end verification.

Do not infer an endpoint from a UI label, resource-family map, route name or sample data.

## 3. Shared API contract baseline

The following are required contract capabilities, not proposed URL paths.

| Capability | Required contract behaviour | Frontend integration evidence |
|---|---|---|
| Identity/session | Sign-in, sign-out, refresh/renewal, session expiry, recovery and MFA challenge where enabled | OpenAPI schemas, token/session lifecycle tests, expiry and revoked-session behaviour |
| Authorization/scope | Server-side permission decisions and institution/branch/relationship/record scope | Policy matrix, denied responses, cross-tenant and cross-branch negative tests |
| Institution context | Resolve active institution, branch and academic period from trusted server context | Context response schema and tests proving client-supplied scope cannot elevate access |
| Audit | Correlated actor, action, resource, outcome, reason and UTC timestamp; append-only server record | Audit schema, mutation-to-audit linkage, restricted audit-read policy and tamper-resistance evidence |
| Idempotency | Duplicate-safe mutation processing with defined key scope, retention and replay response | Key format, conflict/replay semantics and duplicate-submit tests |
| Concurrency | Version/ETag or equivalent precondition for mutable records | Stale-write response, conflict payload and reload/resolve interaction contract |
| Approvals | Server-enforced approval policy, eligible approvers, delegation, decision reason, escalation and history | Workflow schema, transition matrix, authorization tests and approval audit evidence |
| Events/outbox | Versioned event envelope, stable event ID, delivery state, retry and deduplication | Event schema/version policy, outbox/inbox evidence and replay tests |
| Exports | Authorized purpose/scope, sensitive-field policy, approval where required and export history | Export contract, permission tests, audit record and retention policy |
| Retention/legal hold | Retention schedule, archive, legal hold and guarded disposal | Policy metadata, hold/release permissions and disposal evidence |
| Operational states | Stable errors and service-health semantics; no sensitive data in error payloads | Error catalogue, correlation ID propagation and outage/retry tests |
| Entitlements | Server-resolved module/feature entitlement and disabled/unavailable reasons | Entitlement contract and tests for expired, disabled and unauthorized features |

## 4. Standard request and response expectations

These expectations must be reconciled with the backend's existing conventions before implementation.

### Read operations

- Support server-side filtering, sorting and pagination for large collections.
- Return stable record identifiers and explicit state values.
- Include a record version or equivalent concurrency token for mutable records.
- Define UTC timestamp format and timezone display rules.
- Distinguish an empty result from denied, unavailable and failed requests.
- Never return records outside the caller's effective scope.

### Mutation operations

- Validate authorization and scope on the server for every command.
- Accept a documented idempotency key where retry could duplicate a business action.
- Require a current record version or documented concurrency precondition for contested updates.
- Return the authoritative persisted record and new version after success.
- Return stable validation codes and field paths for user-correctable failures.
- Return a conflict response for stale updates; do not silently overwrite.
- Record audit events for protected and material business actions.
- Enforce approval state transitions on the server, not by trusting a client-provided status.

### Error handling

The final backend contract must define stable codes for at least: unauthenticated, forbidden, out-of-scope, validation failure, not found, conflict/stale version, duplicate/idempotency replay, rate limited, dependency unavailable and unexpected failure. The frontend must not treat all non-2xx responses as the same error.

## 5. SRS cross-cutting traceability

| SRS requirement | Backend contract gate | Frontend work after contract approval |
|---|---|---|
| FR-COM-001 | Identity, authorization and scoped access | Session lifecycle, access-denied and scope-aware states |
| FR-COM-002 | Durable append-only audit | Correlated audit detail and history views |
| FR-COM-003 | Idempotent commands | Safe retry, duplicate-submit and replay feedback |
| FR-COM-004 | Optimistic concurrency/locking | Stale record warning and conflict resolution |
| FR-COM-005 | Central approval policy | Pending/blocked states, decision detail and approval history |
| FR-COM-006 | Versioned event/outbox reliability | Delivery status and actionable retry/failure visibility |
| FR-COM-007 | Controlled sensitive exports | Purpose, scope, approval and export-history UI |
| FR-COM-008 | Retention, archive and legal hold | Retention labels and guarded lifecycle actions |
| FR-COM-009 | Operational health/error contract | Loading, empty, denied, error, retry and dependency states |
| FR-COM-010 | Server-side entitlement checks | Entitlement-aware module and action availability |

## 6. Priority workflow integration register

No route is asserted below. Each row describes a business capability that must be found in the backend contract or designed with the backend owner.

| Priority | Frontend areas | Required backend capabilities | Minimum acceptance evidence |
|---|---|---|---|
| P0 | EDU-003–004 identity and access | Session lifecycle, MFA policy, role/permission evaluation, tenant/branch/relationship scope | Unauthorized and cross-scope negative tests; expiry/revocation tests |
| P0 | EDU-025 approvals | Approval definitions, tasks, eligible approvers, delegation, decisions and escalation | Server rejects invalid transitions; approval history and audit verified |
| P0 | EDU-036 audit/compliance | Audit search, security events, immutable event persistence and access controls | Mutation correlation, append-only verification and restricted-read tests |
| P1 | EDU-005–007 admissions, students and guardians | Application lifecycle, document metadata, eligibility, relationship verification and consent | Full lifecycle contract tests and per-child scope/consent tests |
| P1 | EDU-012–013 attendance and QR | Session registers, correction approvals, credential issue/revoke/expiry and verification | Replay, expiry, device-binding and duplicate attendance tests |
| P1 | EDU-014–015 examinations/results | Exam setup, question bank, submissions, marks, moderation, publication and correction | Role-gated state transitions, bounds and concurrency tests |
| P1 | EDU-019–020 fees/payroll | Fee plans, allocation, receipts, refunds/reconciliation, payroll calculation and approval | Financial invariants, idempotency and auditable approval tests |
| P1 | EDU-029, EDU-044 grievance/support | Confidential intake, evidence, assignment, investigation, referral and outcome | Restricted record access, evidence history and escalation tests |
| P1 | EDU-034 backup/recovery | Backup scheduling, integrity, isolated restore and approval | Restore drill with evidence and recovery objective results |
| P2 | EDU-022–024 messaging, notifications, certificates and documents | Delivery providers, retry, templates, signatures, secure files, versioning and retention | Delivery/retry evidence, signature verification and file-access tests |
| P2 | EDU-031–033 operations | Transport, assets, placement and partner workflows | Domain validation, capacity/ownership constraints and lifecycle tests |
| P2 | EDU-035, EDU-037 reporting/analytics | Authorized queries, metric definitions, exports and freshness | Dataset reconciliation, privacy thresholds and export audit tests |
| P2 | EDU-041–043 sports/visits/industry | Rosters, events, visit risk, guardian consent, partner and outcome records | Consent/approval evidence and lifecycle acceptance tests |

## 7. Frontend implementation constraints until backend evidence exists

- Keep local demo repositories and sample data clearly labelled as demo-only.
- Do not switch the existing module resource adapter to live mode based on guessed paths.
- Do not treat the role switcher, hidden navigation or client-side validation as authorization.
- Do not persist credentials or private API responses in the service-worker cache.
- Do not create fake payment, approval, attendance, signing, backup or delivery success states.
- Keep the central Axios client as the transport boundary; add typed domain adapters only after the corresponding backend schema is verified.
- Parse and validate server responses at the boundary. Keep API DTOs separate from UI view models.
- Propagate correlation identifiers and map stable server error codes to accessible UI states.

## 8. Required artefacts from backend owner

Before the first live integration pass, obtain:

- Backend repository URL and the intended integration branch.
- Versioned OpenAPI document and API base-path/version policy.
- Authentication/session and authorization policy documentation.
- Institution, branch, academic-year and relationship-scope model.
- Error-code catalogue and correlation-ID rules.
- Idempotency and concurrency semantics.
- Approval and audit event schemas.
- Event/outbox contract and delivery guarantees.
- Export, retention, legal-hold and data-disposal policies.
- Non-production base URL, test accounts, seeded data and CI contract-test instructions.

## 9. Completion tracking

Track each capability independently using these states:

- **Unknown:** no authoritative backend evidence inspected.
- **Specified:** approved contract and schemas available.
- **Implemented:** backend capability exists on the integration environment.
- **Contract-tested:** success and negative contract tests pass.
- **Frontend-integrated:** typed adapter and user workflow connected.
- **End-to-end verified:** cross-application tests pass against the integration environment.
- **Accepted:** business owner signs off with evidence.

At this baseline, all capabilities in this register are **Unknown** unless separately evidenced by a backend-owned contract. This is an integration inventory, not a backend implementation report.

## 10. Next execution gate

1. Identify and confirm the EDUERP backend repository and owner.
2. Inspect its OpenAPI document, auth model, tenant/branch scope and CI.
3. Map verified operations to the existing frontend resource adapter; mark unsupported operations explicitly.
4. Integrate one vertical slice beginning with session/scope and read-only institution context.
5. Add contract tests before enabling mutations.
6. Proceed through audit, approval, idempotency and concurrency before connecting high-risk workflows.

## 11. Frontend adapter audit — 23 December 2026

The following source-level facts were checked in the frontend branch. They describe the frontend adapter only; they do not verify a backend implementation.

| Area | Current source evidence | Acceptance implication |
|---|---|---|
| HTTP client | `src/lib/api.ts` uses Axios, defaults `VITE_API_BASE_URL` to `/api/v1`, sets a 20-second timeout and generates an `X-Correlation-ID` per request | Confirm the backend base path and correlation header name/semantics against its OpenAPI and gateway |
| Error handling | Axios errors are normalised to a frontend `ApiRequestError` using `code`, `message`, `fieldErrors`, `correlationId` and `retryable` | This shape is a frontend expectation, not proof the backend returns it |
| Module map | `src/services/moduleApi.ts` maps EDU-001–EDU-044 to proposed resource names | All 44 resource names remain unverified until reconciled to backend contract paths |
| Read operation | The adapter exposes `list` and expects `PageResult<T>` with items/page/pageSize/total/hasMore | Verify pagination envelope, filters and sort parameter names |
| Create operation | The adapter exposes `create` with an optional `Idempotency-Key` header | Verify which mutations accept idempotency keys and define replay semantics |
| Update/delete | No update or delete helper is exposed by this module adapter | Do not invent verbs, concurrency headers or delete semantics before backend contract review |
| Identity and scope | The inspected Axios client adds a correlation ID but does not itself attach a verified access-token or trusted institution/branch context | Identify the authoritative auth/context integration before live calls; never trust client-supplied tenant scope |
| File/event/report operations | The generic resource adapter does not define upload scanning, signing, notification outbox, export authorization, backup/restore or event contracts | Keep these UI flows in demo-only mode until specific contracts and end-to-end evidence exist |

### Boundary decision

The current code remains a contract-planning adapter. No endpoint paths, DTOs, authentication flows or server policy decisions were changed during this review because the correct backend repository/OpenAPI could not be identified in the connected GitHub repository scopes. Similarly named public repositories owned by unrelated users were excluded.

### Next backend handoff

Obtain the backend repository URL and authoritative OpenAPI/spec. Then reconcile each proposed `resources` entry against actual paths and schemas, add typed request/response adapters at the transport boundary, and add contract tests for success, validation, unauthenticated, forbidden/out-of-scope, conflict, idempotent replay and dependency failure cases before enabling mutations.
