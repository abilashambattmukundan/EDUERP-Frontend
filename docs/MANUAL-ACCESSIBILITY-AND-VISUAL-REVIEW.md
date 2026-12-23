# Manual accessibility and visual review record

**Repository:** `abilashkannan155/EDUERP-Frontend`  
**Branch:** `feat/international-premium-ui-refresh`  
**Purpose:** Record human checks that cannot be certified by automated CI.

> Do not mark a check passed until a reviewer has operated the running application with the stated browser and assistive technology. CI, axe results and screenshots are supporting evidence only.

## Detailed per-module tracking

Use [`docs/ACCEPTANCE-REGISTER-2026-12-23.md`](./ACCEPTANCE-REGISTER-2026-12-23.md) for the 44-row module matrix, application-wide gates, backend dependency list and performance verification record. Do not mark a module accepted from route-smoke or axe results alone.

## Review session details

| Field | Reviewer entry |
|---|---|
| Reviewer | `[enter reviewer]` |
| Review date/time | `[enter date/time and time zone]` |
| Commit SHA | `[enter reviewed commit]` |
| App build / deployment | `[enter environment and URL or local build]` |
| Operating system/version | `[enter OS/version]` |
| Browser/version | `[enter browser/version]` |
| Assistive technology/version | `[NVDA / VoiceOver / other, version]` |
| Input method | `[keyboard only / touch / mouse]` |

## Screen-reader verification

Use at least one supported desktop pairing (for Windows, NVDA with Chrome or Firefox; for Apple platforms, VoiceOver with Safari). Record an individual result for each item.

| Area | What to verify | Result | Findings / evidence |
|---|---|---|---|
| App shell | Landmark order, page title, skip link, sidebar navigation and main content announcement | Not run | |
| Portal switcher | Current role is announced; menu opens, role options are named, selection change is communicated | Not run | |
| Module navigation | Each destination has a meaningful accessible name and current location/state is announced | Not run | |
| Module headings | Heading hierarchy is understandable without visual styling | Not run | |
| Record forms | Every field label, required indicator, input type and help text is announced | Not run | |
| Validation errors | Invalid field, error text and correction guidance are announced and associated with the field | Not run | |
| Dialogs | Dialog name/description, focus entry, focus containment, Escape and focus restoration work | Not run | |
| Data tables | Caption, header relationships, sort state and row actions are understandable | Not run | |
| Dynamic feedback | Create/edit/approval/evidence/report status changes are announced without moving focus unexpectedly | Not run | |
| Authentication | Sign-in validation, password-visibility control, recovery preview, role-account selection and demo-only boundary are announced | Not run | |
| Identity/session | Local identity/session preview state in EDU-003 is announced and clearly marked as demo-only | Not run | |
| Investigation | Evidence review state, case ownership/state and activity updates are announced | Not run | |
| Approval | Selected request, delegate, decision reason and resulting state are understandable | Not run | |
| Reporting | Date validation, report preview and export/download feedback are announced | Not run | |
| Notifications | Drawer title, unread state, notification content and close action are announced | Not run | |

## Keyboard-only verification

| Area | What to verify | Result | Findings / evidence |
|---|---|---|---|
| Global navigation | Skip link is first, reaches main content and focus is visible | Not run | |
| Portal switcher | Open, move through menu items, select and return to the page | Not run | |
| Command palette | Open with keyboard shortcut, search, navigate, select and close with Escape | Not run | |
| Dialogs | Focus enters dialog, remains contained, Escape closes and focus returns to trigger | Not run | |
| Record detail drawer | Close control receives initial focus; Tab/Shift+Tab stays inside; Escape closes; focus returns to the View record trigger | Not run | |
| Tables | Sort, filter, pagination, visible-column settings and row actions are keyboard reachable | Not run | |
| Workbenches | All workflow controls have visible focus and logical sequence | Not run | |
| Module section tabs | Arrow Left/Right, Home and End move focus and selection; visited content is retained | Not run | |
| Reduced motion | Respect system reduced-motion preference without hiding essential state changes | Not run | |

## Visual review matrix

Check screenshots and the running app at the following widths. Review more than overflow: text clipping, hierarchy, density, wrapping, touch target size, table readability, empty/error states and dialog placement.

| Module family / route | Mobile 390px | Tablet 820px | Desktop 1440px | Findings / screenshot reference |
|---|---|---|---|---|
| App shell / dashboard | Not run | Not run | Not run | |
| Institution & CMS (EDU-001–002) | Not run | Not run | Not run | |
| Identity & access (EDU-003–004) | Not run | Not run | Not run | |
| Admissions, students & guardians (EDU-005–007) | Not run | Not run | Not run | |
| HR & employee lifecycle (EDU-008–009) | Not run | Not run | Not run | |
| Curriculum & timetable (EDU-010–011) | Not run | Not run | Not run | |
| Attendance & credentials (EDU-012–013) | Not run | Not run | Not run | |
| Exams, results & learning (EDU-014–017) | Not run | Not run | Not run | |
| Inventory & fees (EDU-018–019) | Not run | Not run | Not run | |
| Payroll & communication (EDU-020–022) | Not run | Not run | Not run | |
| Certificates & documents (EDU-023–024) | Not run | Not run | Not run | |
| Approvals & calendar (EDU-025–026) | Not run | Not run | Not run | |
| Transfers, alumni & grievances (EDU-027–029) | Not run | Not run | Not run | |
| Library, transport & assets (EDU-030–032) | Not run | Not run | Not run | |
| Placement, backup & audit (EDU-033–036) | Not run | Not run | Not run | |
| Analytics & performance (EDU-037–039) | Not run | Not run | Not run | |
| Physical education & sports (EDU-040–041) | Not run | Not run | Not run | |
| Visits, industry & intervention (EDU-042–044) | Not run | Not run | Not run | |

## Findings and remediation log

| ID | Route / control | Severity | Reproduction steps | Owner | Fix commit | Retest result |
|---|---|---|---|---|---|---|
| — | No human findings recorded yet | — | — | — | — | Not run |

## Sign-off

- Screen-reader review: **Not run**
- Keyboard-only review: **Not run**
- Human visual review: **Not run**
- Reviewer approval: **Pending**

Reviewer name, date and evidence links must be entered before changing any result from **Not run**.
