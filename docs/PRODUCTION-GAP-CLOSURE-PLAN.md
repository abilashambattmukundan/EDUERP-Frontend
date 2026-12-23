# Institution ERP — Production Gap Closure
**Repository:** `abilashkannan155/EDUERP-Frontend`  
**Feature branch:** `feat/international-premium-ui-refresh`  
**Review date:** 23 December 2026

## Frontend-owned controls implemented
- Light, Dark and System themes, persisted locally and responsive to OS appearance changes.
- Standard and High contrast preference, independent from theme, with native forced-colors support.
- Accessible async states for loading, empty, success, error and denied; error/denied alerts, retry action, error code and correlation reference.
- API error classification for offline, expired session, forbidden, validation, conflict, rate-limit and unavailable responses.
- Connectivity awareness for online demo data and offline demo-only state.
- Service worker restricted to the app shell and whitelisted hashed static assets. API/auth/file and arbitrary same-origin data routes are not cached.
- AES-GCM encrypted offline outbox foundation using a non-exportable key supplied by an authenticated-session provider, IndexedDB encrypted payloads, idempotency keys and injected transport.

## Backend-blocked capabilities
| Capability | Required deliverable | Status |
|---|---|---|
| Login / session / MFA / recovery | Identity provider, session/refresh/revocation contract and MFA/recovery flows | Blocked — no verified provider |
| RBAC / ABAC / tenant scope | Server policy engine and institution/branch/relationship scope | Blocked — client role selection is demo presentation |
| Persistent CRUD | Authoritative APIs and schemas for all 44 domains | Blocked — module records remain local previews |
| Admissions / student / HRMS | Durable lifecycle commands, evidence and clearances | Blocked — contracts unavailable |
| Fees / payment / payroll | Gateway, settlement, statutory calculation and disbursement contracts | Blocked — no execution service |
| Academics / attendance / exams / results | Authoritative schedules, attendance, examination and result services | Blocked — no live institutional records |
| Documents / scanning / signing | Secure object store, malware scan, signing provider and retention service | Blocked — metadata staging only |
| Notifications | Email/SMS/WhatsApp/push provider and outbox contract | Blocked — UI previews only |
| Approval engine | Server-enforced policies, delegation, quorum, escalation and immutable decisions | Blocked — local review only |
| Reports / exports | Scoped datasets, report runner, scheduler and export audit | Blocked — local preview only |
| Backup / restore | Infrastructure scheduler, encrypted destination and isolated restore | Blocked — no production backup job |
| Immutable audit | Append-only actor/action/resource events and restricted read policy | Blocked — in-memory demo timeline |

## Offline outbox activation conditions
The encrypted outbox is infrastructure only until identity/API owners provide:
1. A non-exportable AES-GCM session key or documented key wrapping that can unlock the same data key after re-authentication.
2. Server authorization and tenant-scope checks for every queued command.
3. Versioned command contracts, idempotency semantics and conflict responses.
4. Duplicate-safe synchronization endpoints and auditable acknowledgements.
5. Explicit offline eligibility by domain. Financial, identity, payroll and other high-risk commands remain unavailable offline unless separately threat-modelled and approved.

The outbox does not generate or persist a long-lived local key. The service worker does not cache API responses, identity material or uploaded documents.

## Human acceptance required
- NVDA with supported browser and VoiceOver with Safari; record OS, browser and assistive-technology versions.
- Keyboard-only acceptance for shell menus, dialogs, tabs, forms, tables and responsive navigation.
- Human visual review of all 44 modules at mobile/tablet/desktop, in light/dark/high-contrast modes.
- Windows forced-colors validation in the real OS setting.
- Product-owner acceptance of mobile density, workflow wording and institutional branding.
- Security review of CSP, XSS posture, key lifecycle, offline eligibility, local retention and session expiry.

## Release rule
Do not mark the product production-ready or switch demo repositories to live writes until backend contract tests, human accessibility/visual sign-off, security review, deployment and business-owner acceptance are recorded against the exact release commit.
