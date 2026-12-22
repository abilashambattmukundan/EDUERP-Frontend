# Education ERP SRS v1.0 — Frontend UI Audit

**Baseline:** Education ERP Software Requirements Specification, EDU-SRS-001, v1.0  
**Scope:** Functional modules EDU-001 through EDU-044 and cross-cutting requirements FR-COM-001 through FR-COM-010.  
**Branch:** `feat/glassmorphism-education-erp-ui`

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
