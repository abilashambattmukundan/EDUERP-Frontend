# Education ERP SRS v1.0 — Frontend UI Audit

**Baseline:** Education ERP Software Requirements Specification, EDU-SRS-001, v1.0  
**Scope:** Functional modules EDU-001 through EDU-044 and cross-cutting requirements FR-COM-001 through FR-COM-010.  
**Branch:** `feat/international-premium-ui-refresh`

## Audit conclusion

The current branch has 44 module routes, a module catalogue, one generic local CRUD table/form experience, a tailored overview/workflow/insights preview for each module, and a role-oriented portal shell. This is **module navigation and UI foundation coverage**, not complete functional coverage of the SRS.

The SRS module catalogue provides high-level scope, not complete field-level acceptance criteria. The per-module screen/action/validation/workflow/report lists in `src/data/requirementCoverage.ts` are a design decomposition derived from that scope. They must be reviewed with institutional stakeholders and mapped to backend OpenAPI and permission policies before production acceptance.

## Status definitions

- **UI foundation present:** a route, metadata and generic module workbench exist.
- **UI gap:** module-specific screens, forms, actions, state transitions and reports are not yet implemented as real domain workflows.
- **Backend dependent:** persistence, identity, authorization, audit, concurrency, delivery, security and operational truth must be enforced by services; a frontend mock cannot satisfy these requirements.

## Module-by-module audit

| SRS ID | Module | Existing UI foundation | Remaining module-specific UI gaps |
|---|---|---|---|
| EDU-001 | Institution Management | Generic workspace and record form | Institution profile editor, branch/department management, academic-year setup, settings, letterheads, policy review and reports |
| EDU-002 | Website CMS | Generic workspace and record form | Page editor, programme/faculty/event/media management, enquiry inbox, SEO, accessibility review and publishing calendar |
| EDU-003 | Authentication & Identity | Role demo and shell navigation | Sign-in, invitations, recovery, MFA, session management, account lifecycle and identity mapping screens |
| EDU-004 | Authorization & Access Control | Demo role visibility | Permission catalogue, RBAC/ABAC policy editor, scoped entitlements, privileged-access request and access review |
| EDU-005 | Admissions | Applicant-oriented generic fields | Enquiry pipeline, full application, document checklist, eligibility assessment, reviewer queue, offers, acceptance and enrolment |
| EDU-006 | Student Management | Student record form | Student profile, identifiers, enrolment, academic history, lifecycle actions and correction workflow |
| EDU-007 | Guardian Management | Guardian record form | Relationship proof, verification, consent, emergency contacts, multiple-child view and scoped access review |
| EDU-008 | Employee Management | Employee record form | Qualifications, experience, document vault, recruitment handover, employee profile and lifecycle screens |
| EDU-009 | HRMS | Employee request form | Joining, letters, attendance, leave balance/request, shifts, performance, payroll inputs, employee requests and exit workflow |
| EDU-010 | Academic Management | Academic structure fields | Programme/course/subject/term/batch/class/section/curriculum editors and teaching assignment screens |
| EDU-011 | Timetable & Scheduling | Schedule record form | Calendar/grid editor, availability, room/lab booking, conflict resolution, version comparison, approval and publication |
| EDU-012 | Attendance Management | Attendance session fields | Session register, bulk attendance, late/absence views, correction requests, approval, locking and attendance reports |
| EDU-013 | QR Identification | QR credential metadata fields | Credential issuance/preview, verification, device binding, replacement, revocation and expiry states |
| EDU-014 | Examination Management | Exam record form | Exam calendar, question bank, exam setup, online/offline session UI, practical assessment and invigilation workspace |
| EDU-015 | Results & Marksheet | Marks entry form | Evaluation grid, validation, moderation, approval, publication, correction, revaluation and transcript screens |
| EDU-016 | Assignments & Learning Resources | Assignment metadata form | Resource library, assignment builder, submission inbox, rubric grading, deadline handling and feedback |
| EDU-017 | Laboratory Management | Lab metadata form | Lab sessions, equipment issue/return, practical attendance, assessment, maintenance and safety inspection |
| EDU-018 | Inventory & Stores | Stock item form | Supplier directory, requisitions, goods receipt, stock issue/transfer, reorder, stock ledger and stock audit |
| EDU-019 | Fees & Student Finance | Fee/payment metadata form | Fee plans, instalments, concessions, invoices, payment allocation, receipts, refunds and reconciliation |
| EDU-020 | Payroll | Payroll metadata form | Salary structures, components, payroll periods, calculation preview, exceptions, review, approval, payslips and disbursement export |
| EDU-021 | Communication & Collaboration | Message metadata form | Messaging inbox, groups, meeting scheduling, discussions, attachments, read receipts and moderation |
| EDU-022 | Notifications | Template metadata form | Template editor, preferences, event triggers, retry queue, escalation and delivery logs |
| EDU-023 | Certificates & Verification | Certificate metadata form | Request/eligibility review, template generation, signature, QR verification, correction and revocation |
| EDU-024 | Document Management | Document metadata form | Secure upload/download, templates, versions, access grants, signatures, retention, legal hold and disposal |
| EDU-025 | Approval & Workflow Engine | Approval queue demo and lifecycle preview | Configurable sequential/parallel/conditional designer, delegation, SLA, escalation, full task detail and persistent history |
| EDU-026 | Academic Calendar | Event metadata form | Calendar month/week/list, terms, holidays, exams, meetings, deadlines, publication and subscription |
| EDU-027 | Transfers & Student Movement | Movement request form | Eligibility, clearance checklist, transfer approval, branch/course movement, withdrawal and readmission |
| EDU-028 | Alumni Management | Graduate metadata form | Alumni profile, employment updates, events, mentoring, communication preferences and statistics |
| EDU-029 | Complaints & Grievances | Complaint metadata form | Confidential intake, triage, assignment, investigation/evidence, escalation, resolution and appeal |
| EDU-030 | Library Management | Book metadata form | Copy/barcode register, categories, membership, issue/return/renew, reservations, fines and acquisition |
| EDU-031 | Transport Management | Route metadata form | Vehicle/driver registers, document expiry, route/stop editor, student allocation, capacity and maintenance |
| EDU-032 | Asset Management | Asset metadata form | QR/barcode register, assignment, maintenance, transfer, verification, disposal and audit |
| EDU-033 | Placement & Career Services | Company/vacancy metadata form | Employer directory, vacancy board, eligibility, applications, interviews, offers and placement records |
| EDU-034 | Backup & Recovery | Backup metadata form | Backup scheduling, job history, integrity checks, restore-test console, recovery approval and evidence archive |
| EDU-035 | Reports & Analytics | Generic CSV export | Report catalogue/builder, domain filters, preview, XLSX/PDF, scheduling, sharing and export history |
| EDU-036 | Audit & Compliance Monitoring | Audit timeline demo | Append-only audit explorer, security events, access logs, investigation workspace, evidence and compliance reports |
| EDU-037 | Advanced Education Analytics | Illustrative dashboard foundations | Metric definitions, cohort builder, trend explorer, comparisons, drill-down and freshness indicators |
| EDU-038 | Student Performance & Development | Student portal dashboard | Progress timeline, engagement evidence, goals, reviews and intervention links |
| EDU-039 | Teacher Performance & Evaluation | Teacher portal dashboard | Workload, observation plan, evidence portfolio, review, feedback, development and appeals |
| EDU-040 | Physical Education | Basic assessment metadata form | Age-appropriate assessment screens, progress history, accommodations, participation and restricted-data states |
| EDU-041 | Sports & Competition | Team/fixture metadata form | Team rosters, coaching, registrations, fixtures, results, awards and equipment issue/return |
| EDU-042 | Tours & Educational Visits | Visit metadata form | Proposal, itinerary, risk assessment, approval, guardian consent, travel roster, attendance and closure |
| EDU-043 | Industrial Visits & Industry Engagement | Partner/visit metadata form | Partner directory, visit requests, learning objectives, approval, visit report, feedback and certificates |
| EDU-044 | Student Intervention & Academic Support | Referral metadata form | Early-alert inbox, referral assessment, support plan, owner assignment, follow-up, escalation and outcome tracking |

## Cross-cutting SRS audit

| Requirement | Frontend UI obligation | Current status |
|---|---|---|
| FR-COM-001 | Access-denied and scope-aware states; server authorization remains authoritative | Demo role visibility only; backend enforcement pending |
| FR-COM-002 | Actor/action/resource/outcome/reason/UTC audit detail | Session-only audit preview; durable append-only audit pending |
| FR-COM-003 | Safe retry and duplicate-submit feedback | API helper supports idempotency key; per-command UX not implemented |
| FR-COM-004 | Stale version/conflict and reload/resolve UI | Not implemented |
| FR-COM-005 | Pending approval and blocked transition states | Approval demo only; policy integration pending |
| FR-COM-006 | Event/outbox delivery state where relevant | Backend-dependent; not implemented in UI |
| FR-COM-007 | Export purpose, scope, approval and history | Generic local CSV only; sensitive export controls pending |
| FR-COM-008 | Retention, archive, legal hold and guarded disposal | Requirement inventory only; module-specific UI pending |
| FR-COM-009 | Loading, empty, error, permission-denied, success and retry states | Generic empty state exists; full API states pending |
| FR-COM-010 | Entitlement-aware module disabled/unavailable states | Demo navigation only; server entitlement checks pending |

## Work completed in this implementation pass

- Added a structured requirement inventory for all 44 module codes: screen areas, user actions, validation rules, workflow stages and report catalogue.
- Added an expandable SRS traceability panel to every module workspace.
- Added all ten cross-cutting requirement IDs to the module audit panel.
- Added automated coverage assertions for all 44 module maps and the ten common requirements.\n- Added a shared interactive operations console to every module with screen-area navigation, action checklist, validation catalogue, workflow-stage preview and report catalogue.\n- Added local CSV report metadata exports and stage navigation; clearly labelled as demo-only, not live report execution.\n- Strengthened dynamic forms with email, numeric, date and cross-field date-range validation and accessible validation feedback.
- Added responsive styling for the audit panel.\n- Added a domain-specific action preparation form for every module action, using fields configured for that module, with a local work queue and draft/in-progress/completed preview states.\n- Added a shared accessible async-state component for loading, error, empty, denied and success presentations; the local work queue currently uses its empty state.\n- Added skip-to-content navigation, a keyboard-focusable mobile navigation backdrop, explicit control labels, table captions/column sort semantics, live result counts and global focus-visible styles.\n- Added reduced-motion handling to the shared additions and responsive layouts for module action forms and queues.\n- Expanded automated catalogue checks to assert unique screen, action and validation definitions across all 44 modules.

## Remaining work to reach frontend UI completion

1. Replace the shared screen-area navigator and generic record form with dedicated domain-specific screens and field models for each SRS workflow.
2. Implement the actions and state transitions for each module, with client validation and accessible feedback.
3. Implement module-specific report builders/previews and export controls.
4. Implement shared loading, empty, error, retry, permission, concurrency and approval states.
5. Add component/integration tests for each screen and workflow; run viewport and keyboard acceptance tests.
6. Integrate verified backend contracts for live records, permissions and workflow status.

## Acceptance boundary

A module is not marked **UI complete** merely because it has a route or an audit inventory. It should only be marked complete after its required screens, actions, form validation, workflow transitions, reports, empty/error/loading/denied states and automated acceptance tests are present. Backend-dependent behaviour must be separately marked as integrated and verified.

## Re-audit update — 2026-12-22

This update supersedes the earlier module-specific UI snapshot above where the two conflict. It reflects the feature branch after the EDU-031–044 specialist workspaces were added and CI run #335 completed.

### Verified frontend foundation

- The repository contains the 44 ordered module catalogue entries and tests assert stable IDs, unique routes, role assignments, API resource-family mappings, requirement coverage, domain-workflow definitions and shared workspace configuration.
- The SRS decomposition in `src/data/requirementCoverage.ts` maps each module to screen areas, actions, validations, workflow stages and reports. This is traceability/design inventory, not proof those functions execute.
- Generic module CRUD, filtering, sorting, pagination and CSV export remain local browser-session demonstrations.
- Dedicated domain-specific workbench components are mounted for these areas:
  - EDU-005–009 admissions and lifecycle
  - EDU-011, EDU-012, EDU-014, EDU-015, EDU-019 and EDU-020 academic/finance
  - EDU-016–019 learning operations
  - EDU-021–025 engagement and governance
  - EDU-026–030 academic community
  - EDU-031–035 transport, assets, placement, backup and reports
  - EDU-036–040 audit, analytics, student/teacher development and physical education
  - EDU-041–044 sports, visits, industry engagement and student support
- Workbenches are selective and overlapping; the list does not imply that every SRS action within those modules is implemented.

### Remaining functional gaps by module

| Module IDs | Material gaps still visible against the SRS baseline |
|---|---|
| EDU-001–004 | Institution/branch configuration, public CMS publishing, real identity/MFA/session lifecycle, and server-enforced RBAC/ABAC and entitlement policy |
| EDU-005–010 | Complete admission document handling and eligibility, student/guardian lifecycle and consent, employee qualifications/recruitment, HRMS leave/shift/exit, and academic curriculum/teaching assignment workflows |
| EDU-011–016 | Full timetable versions/approvals/publication; attendance late/absence and correction approval; QR one-time/device-bound verification; online/offline exams and invigilation; revaluation/transcripts; submissions, rubric grading and feedback |
| EDU-017–020 | Equipment circulation and safety incidents; supplier/requisition/receipt/transfer/stock audit; concession/invoice/allocation/receipt/reconciliation; payroll approval, payslips and disbursement export |
| EDU-021–025 | Actual message groups/meetings/read receipts/moderation; notification preferences and delivery logs; certificate generation/signatures/verification/correction; secure document upload, legal hold and disposal; configurable parallel/conditional workflow, delegation, SLA and escalation |
| EDU-026–030 | Calendar recurrence/subscription; transfer clearance/readmission; alumni mentoring/events/statistics; confidential investigation/evidence/appeal; library reservations, renewals, fines and acquisition |
| EDU-031–035 | Driver/vehicle documents and student allocations; asset barcode/transfer/disposal; placement eligibility/applications/interviews/offers; real backup, integrity and isolated restore; live report queries, XLSX/PDF, scheduling and authorized sharing |
| EDU-036–040 | Durable append-only audit/security event ingestion and investigations; validated metric definitions, privacy thresholds and cohort drill-down; student engagement evidence/intervention links; teacher workload, feedback and appeals; age-appropriate assessments, accommodations and restricted data access |
| EDU-041–044 | Team rosters, fixtures, results, awards and equipment; visit risk assessments, travel, per-student consent, attendance and closure; partner validation, visit reports, feedback and certificates; early-alert detection, referral assessment, follow-up, escalation and outcome tracking |

### Cross-cutting implementation gate

All ten SRS cross-cutting requirements remain backend-dependent or only partially represented in the frontend. The current UI cannot establish production compliance for:

- FR-COM-001: server-side identity, authorization, tenant, branch and record scope
- FR-COM-002: durable correlated audit events with actor, action, resource, outcome, reason and UTC time
- FR-COM-003: command-level idempotency and duplicate-safe retries
- FR-COM-004: optimistic concurrency/locking and conflict resolution
- FR-COM-005: central approval policy enforced before protected actions
- FR-COM-006: reliable versioned events and outbox/inbox processing
- FR-COM-007: purpose/scope/approval/audit controls for sensitive exports
- FR-COM-008: retention, archival, legal hold and deletion enforcement
- FR-COM-009: operational health/error visibility backed by real services
- FR-COM-010: server-side module entitlement enforcement

### Next implementation order

1. Complete the highest-risk shared foundation: real authentication/authorization and tenant/branch scope, durable audit, central approval enforcement, idempotency and concurrency.
2. Replace local workbench state with verified API contracts and persistent domain commands/queries.
3. Close the highest-risk workflows: admissions/guardian consent, attendance/QR, examination/results, fees/payroll, confidential grievance/support, backup/recovery and sensitive exports.
4. Complete remaining module-specific workflows and reports, including the gaps in EDU-041–044 above.
5. Add component/integration/E2E tests, accessibility and viewport evidence, backend contract tests, security/privacy review and operational recovery evidence.

### Status rule

A module may be called **catalogued** when it has a route and metadata; **UI previewed** when a local workflow is present; **integrated** only when its verified backend contract is connected; **tested** only with evidence for the relevant release candidate; and **accepted** only after business-owner acceptance. No module is certified production-ready by this frontend audit.


## Current UI coverage and acceptance update — 23 December 2026

The current feature branch supersedes the older implementation snapshot above for the following UI foundation facts:

- The current module workbench registry assigns every module from EDU-001 through EDU-044 at least one specialist workbench family.
- The module page exposes Overview, Workflows, Actions & reports, Records and Requirements sections for all 44 modules.
- The specialist families cover institution identity and academic structure; admissions/student lifecycle; employee lifecycle; attendance and assessment; academic/finance; learning/store/lab; engagement/governance; academic community; operations and reporting; performance/compliance; and visits/student support.
- The public homepage and demo login are separate routes. The demo account directory contains all 17 role identities and tests their configured landing routes.
- These interfaces remain local sample-data previews. A dedicated UI/workbench is not proof that every statutory or institutional workflow is fully implemented or integrated.

The current release gate is tracked by `docs/ACCEPTANCE-REGISTER-2026-12-23.md` and `docs/MANUAL-SCREEN-READER-AND-VISUAL-SIGNOFF.md`. Automated browser evidence must pass on the final PR head; screen-reader, keyboard-only and human visual sign-off remain distinct manual gates.
