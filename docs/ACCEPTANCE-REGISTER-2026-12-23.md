# Institution ERP frontend acceptance register

**Review date:** 23 December 2026  
**Repository:** `abilashkannan155/EDUERP-Frontend`  
**Branch:** `feat/international-premium-ui-refresh`  
**Purpose:** Track automated evidence separately from human acceptance and backend integration.

## Status rules

- **Automated:** only mark passed when a CI run on the exact commit exercised the behaviour.
- **Human screen-reader / keyboard:** leave pending until a reviewer runs the app with the named assistive technology and records versions and evidence.
- **Human visual:** leave pending until a reviewer inspects the actual running UI and screenshots for that module at the required breakpoints and records defects.
- **Backend:** leave blocked/unknown until the correct backend repository and authoritative OpenAPI/schema are available and the contract is tested end-to-end.
- A screenshot artifact or axe scan is supporting evidence, not human sign-off.

## Application-wide acceptance gates

| Gate | Evidence / expected result | Current disposition |
|---|---|---|
| Unit and component tests | Vitest suite on current commit | Pending current-head CI |
| TypeScript | Strict TypeScript check on current commit | Pending current-head CI |
| ESLint | No blocking lint errors on current commit | Pending current-head CI |
| Dependency security | High-severity audit gate passes | Pending current-head CI |
| Public entry and role coverage | Homepage, login, directory of all 17 demo identities, role landing route and sign-out for every identity | Pending current-head CI |
| Browser behaviour | All 44 module routes and sections, CRUD previews, keyboard flows and responsive states | Pending current-head CI |
| Automated accessibility | axe WCAG 2.1 A/AA scans for route, section and dialog states | Existing baseline coverage; new states pending current-head CI |
| Manual screen-reader | NVDA with Chrome/Firefox and VoiceOver with Safari; exact versions and reviewer recorded | **Pending human reviewer** |
| Manual keyboard-only | Shell, tabs, command palette, notification drawer, all forms/drawers and focus restoration | **Pending human reviewer** |
| Human visual review | Public homepage, all 17 role landings, every module at 390px/820px/1440px, representative specialist states, empty/error/success states | **Pending human reviewer** |
| Theme review | Light/dark/system preference, high-contrast preference and forced-colour behaviour | Implemented in the gap-closure pass; automated and human visual review pending on the new commit |
| Backend contract | Correct backend repo, versioned OpenAPI and auth/scope model | **Blocked: backend source/contract not available in connected repos** |
| End-to-end backend | Persisted reads/writes, auth, tenant scope, audit and integrations | **Blocked until backend contract is available** |
| Performance | Production build, route and workbench chunk sizes, browser startup and section transition timings | Previous commit passed build/budgets; re-run after theme/offline changes before acceptance |

## Per-module human visual and assistive-technology matrix

For every module, record the reviewer, OS/browser/AT versions, screenshots, breakpoints, findings and retest evidence in the matching issue or this register. Do not mark a cell passed from automated CI alone.

| Code | Module | Mobile 390px | Tablet 820px | Desktop 1440px | Keyboard-only | Screen reader | Human sign-off |
|---|---|---|---|---|---|---|---|
| EDU-001 | Institution Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-002 | Website CMS | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-003 | Authentication & Identity | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-004 | Authorization & Access Control | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-005 | Admissions | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-006 | Student Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-007 | Guardian Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-008 | Employee Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-009 | HRMS | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-010 | Academic Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-011 | Timetable & Scheduling | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-012 | Attendance Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-013 | QR Identification | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-014 | Examination Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-015 | Results & Marksheet | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-016 | Assignments & Learning Resources | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-017 | Laboratory Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-018 | Inventory & Stores | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-019 | Fees & Student Finance | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-020 | Payroll | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-021 | Communication & Collaboration | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-022 | Notifications | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-023 | Certificates & Verification | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-024 | Document Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-025 | Approval & Workflow Engine | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-026 | Academic Calendar | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-027 | Transfers & Student Movement | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-028 | Alumni Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-029 | Complaints & Grievances | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-030 | Library Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-031 | Transport Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-032 | Asset Management | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-033 | Placement & Career Services | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-034 | Backup & Recovery | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-035 | Reports & Analytics | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-036 | Audit & Compliance Monitoring | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-037 | Advanced Education Analytics | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-038 | Student Performance & Development | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-039 | Teacher Performance & Evaluation | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-040 | Physical Education | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-041 | Sports & Competition | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-042 | Tours & Educational Visits | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-043 | Industrial Visits & Industry Engagement | Pending | Pending | Pending | Pending | Pending | Pending |
| EDU-044 | Student Intervention & Academic Support | Pending | Pending | Pending | Pending | Pending | Pending |

## Reproducible reviewer procedure

1. Use the current PR commit in a non-production environment. Record the exact commit SHA, OS, browser and assistive-technology versions.
2. Check each route first at 390px, 820px and 1440px. Include long labels, long values, empty tables, validation errors, success messages, disabled actions, drawers and dialogs.
3. Use keyboard-only navigation to reach every interactive control. Confirm logical order, visible focus, arrow-key tab movement, Escape dismissal and focus restoration.
4. Repeat with NVDA and VoiceOver. Confirm labels, headings, landmarks, table associations, dialog names, error associations and dynamic status announcements.
5. Raise defects with route code, viewport, exact steps, expected/actual result, screenshot or recording, and severity.
6. Retest fixes against the exact resulting commit. Only then change the matching human status from Pending.

## Backend integration gate

The frontend has a central Axios client and a proposed resource-name map for EDU-001–044. The map is not proof that those resources exist. The client exposes list/create helpers, but live update/delete, authentication, server-side policy, tenant/branch/relationship scope, approval execution, audit persistence, notification delivery, document storage, signature, report generation and backup/restore operations are not accepted as integrated.

Do not activate live writes until the backend owner supplies:
- the correct repository and integration branch;
- versioned OpenAPI or another authoritative contract;
- auth/session and server-side authorization model;
- tenant, institution, branch and relationship-scope model;
- stable error codes, correlation-ID and idempotency semantics;
- record version/concurrency rules;
- audit, approval, notification/outbox, document and export schemas;
- non-production URL, test identities, seeded data and CI contract-test instructions.

The connected GitHub scopes reviewed for this acceptance pass did not expose a matching EDUERP backend repository. Similarly named repositories returned by repository search belong to unrelated owners and were not used.

## Performance optimisation gate

The previously validated baseline build showed an initial entry chunk of 260.33 kB (81.66 kB gzip) and a lazy-loaded ModulePage chunk of 378.26 kB (100.19 kB gzip). This branch adds section-on-first-visit loading and explicit module-to-specialist-workbench ownership. The resulting production chunk sizes and first-visit network requests must be measured by CI on the current commit before claiming a reduction.



## Frontend production-gap closure — 23 December 2026

Frontend-owned controls added after the earlier successful automated run:
- Light, Dark and System theme selection with local preference persistence and OS preference handling.
- Standard and High contrast preference independent of color theme, plus forced-colors CSS support.
- Shared asynchronous loading/error/empty/denied/success state with accessible announcements, retry controls and correlation references.
- API error classification for offline, unauthenticated, forbidden, validation, conflict, rate-limit and unavailable responses.
- Online/demo-data and offline/demo-only connectivity status.
- Service-worker allowlist for app shell and hashed static build assets. API/auth/file and arbitrary same-origin data routes are not cached.
- AES-GCM encrypted outbox foundation using a session-provided non-exportable key, IndexedDB encrypted payloads, idempotency keys and injected transport. It is not activated because the identity key provider and authoritative backend command contracts are unavailable.

The new theme, API error, asynchronous state and encrypted-payload tests are included in the new CI run. This does not mark server authentication, tenant authorization, persistent CRUD, payment/payroll execution, notifications, approvals, reports, backup/restore or immutable audit as complete.

**Current new-commit CI:** Pending.  
**Manual screen-reader/keyboard review:** Pending human reviewer.  
**Human visual review:** Pending human reviewer.  
**Backend contract and end-to-end integration:** Blocked pending the correct backend repository/OpenAPI and non-production services.
