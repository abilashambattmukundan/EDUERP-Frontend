# Forma — Education ERP Frontend

A modular, responsive glassmorphism Education ERP frontend mapped to the Education ERP Requirements Pack v1.0.

## Included in this branch

- Aurora glassmorphism app shell with desktop sidebar, mobile navigation, collapsible navigation, role switcher, command palette and notification drawer.
- Role-oriented portal experiences for Institution Admin, Platform Owner, Teacher, Student and Parent/Guardian, plus specialist role workspaces.
- Full 44-module catalogue (EDU-001–EDU-044), with expanded module-specific data-entry models (at least seven fields per module), descriptions and role visibility.
- Dedicated operational workspace for every module: overview, next-action checklist, interactive screen-area navigator, action checklist, validation catalogue, lifecycle stage preview and module report catalogue.
- Configurable record tables with search, status filtering, sortable columns, column visibility preferences, pagination and CSV export.
- Dynamic create/edit forms with required, email, numeric, date and cross-field date-range validation, accessible dialog focus management and local demo CRUD.
- Approval inbox and session audit timeline demonstrations.
- Personal dashboards for Teacher, Student and Parent with schedule previews, task checklists and contextual shortcuts.
- Responsive dashboard, platform control-plane preview, mobile/tablet layouts and reduced-motion support.
- Central Axios client with versioned API base path, correlation IDs, normalized API errors, pagination contracts and idempotency-key support.
- Module API resource adapter for all 44 module codes. Resource paths are proposed from illustrative API families and must be verified against backend OpenAPI before enabling live calls.
- PWA manifest, app icon, service worker and offline fallback. API requests are never cached by the service worker.
- GitHub Actions dependency audit, Vitest tests, TypeScript typecheck and production build.


## Dedicated workflow interfaces added

The module workspace now mounts additional domain-specific UI for the highest-risk academic and finance workflows:

- **Timetable (EDU-011):** draft slot creation and overlapping teacher/room detection.
- **Attendance (EDU-012):** session register status editing and reason-required correction request preparation.
- **Examinations (EDU-014):** question-bank draft creation and review-state tracking.
- **Results (EDU-015):** marks entry bounds and moderation exception review.
- **Fees (EDU-019):** sample fee ledger, student balance calculation, refund amount/reference validation and reconciliation review prompt.
- **Payroll (EDU-020):** prorated gross, deductions and estimated net-pay calculation preview.

These controls intentionally operate on local sample state only. They do not submit attendance, publish timetable or marks, approve refunds, contact a payment gateway, reconcile bank settlements or pay employees. They are frontend workflow prototypes pending confirmed server contracts.


Additional dedicated interfaces now cover:

- **Documents (EDU-024):** classification, version metadata and signature request state preview.
- **Approvals (EDU-025):** decision inbox with reason-required local approve/reject preview.
- **Investigations (EDU-029):** case search, severity/status, owner assignment and restricted-case boundary notes.
- **Reports (EDU-035):** report type, date range and cohort filter definition with parameter preview.

These are UI prototypes. They do not perform cryptographic signing, enforce confidential case authorization, execute approvals, or query/export authoritative report datasets.

## Run locally

```bash
npm ci
cp .env.example .env
npm run dev
```

## Validate

```bash
npm test
npm run typecheck
npm run build
npm run test:e2e
```

## Browser and accessibility acceptance

Install Chromium for Playwright once with:

```bash
npx playwright install chromium
npm run test:e2e
```

The Playwright suite covers all 44 module routes and local create flows, record lifecycle, demo-role access presentation, responsive viewport checks, automated axe WCAG scans, specialist workflow journeys and screenshot capture for human visual review. CI uploads screenshots and traces as a workflow artifact. The manual NVDA/VoiceOver protocol and reviewer sign-off template are in `docs/MANUAL-SCREEN-READER-AND-VISUAL-SIGNOFF.md`.

## Important implementation boundaries

- The portal role switcher and route visibility are demo presentation controls, not an authorization boundary. Production access must be enforced by authenticated backend policies and institution, branch and relationship scope.
- Module record creation, editing, deletion, approval decisions, checklists and audit timeline are local demo interactions. They are not persisted to a server.
- Dashboard counts, schedules, activity, platform tenant entries and module work queues are illustrative sample data. They must not be used for institutional decisions.
- The API resource map is a proposed adapter based on the requirements document. Confirm every endpoint, DTO, pagination contract and authorization requirement against the backend OpenAPI specification before enabling live queries or mutations.
- The PWA caches only application-shell/static same-origin assets. It does not cache private API responses or support encrypted offline transactional writes and synchronization.
- Backend authentication, server-side RBAC, tenant isolation, durable workflows, append-only audit persistence, live data, payment integration, production deployment and formal compliance acceptance are not claimed.
- Every React component should remain below 750 lines. Keep modules split by domain and responsibility.


## Theme, accessibility and offline safeguards

- Appearance controls support Light, Dark and System, plus an independent High contrast setting. The system setting follows the operating-system preference.
- The shared async-state component provides accessible loading, empty, success, error and denied announcements with retry and correlation details.
- The API client classifies session expiry, permission denial, validation, conflicts, rate limiting and offline/unavailable failures.
- The service worker caches the application shell and whitelisted hashed static assets only; API, identity and file content are excluded.
- The encrypted offline outbox is a foundation requiring a session-provided non-exportable AES-GCM key and an idempotent backend transport. It is not enabled as a production queue before identity and backend contracts are connected.
- The topbar connectivity indicator and application banner keep demo/local state distinct from live institutional services.
