# Manual accessibility and visual acceptance record

**Repository:** `abilashkannan155/EDUERP-Frontend`  
**Branch:** `feat/international-premium-ui-refresh`  
**Scope:** frontend-only acceptance. Backend persistence, server authorization and production integrations are deferred.

## Automated evidence already available

- Playwright route smoke tests for EDU-001–EDU-044.
- Browser create journeys across all 44 modules under the Institution Admin demo role.
- Local create/view/edit/search/filter/delete test journey.
- Viewport overflow checks across all 44 module routes at 390px, 820px and 1440px.
- Record-entry dialog label and Escape-dismissal checks across all 44 modules.
- axe-core WCAG 2.1 A/AA scans across authentication, 44 module workspaces and 44 record-entry dialogs.
- Specialist interaction tests for identity/MFA/session UI, investigation evidence/activity, approval delegation/decisions and report preview/CSV configuration export.
- Visual screenshot capture is configured for all 44 module overviews at 390px mobile, 820px tablet and 1440px desktop widths; representative specialist states are also captured at desktop and mobile/tablet widths. Confirm the artifact from the current successful CI run before using it for review.

Automated tests are not a substitute for assistive-technology or human visual review.

## Manual screen-reader procedure

Run these checks on an actual supported workstation. Record the exact OS, browser and assistive-technology versions.

### Windows: NVDA with Firefox or Chrome

1. Start at `/login`. Use NVDA heading navigation and landmark navigation. Confirm one meaningful page heading, a main landmark, and a coherent reading order.
2. Navigate the institutional email and password controls. Confirm their accessible names, input types and required state are announced. Toggle password visibility and confirm its accessible name changes between Show and Hide.
3. Trigger empty sign-in validation. Confirm the feedback is announced without requiring the user to search the page. Complete the demo sign-in path and verify the validation message, selected demo identity, password-visibility control, recovery-preview wording and demo-only boundary are announced. Do not interpret this local demo sign-in as production authentication.
4. Open a representative module (EDU-001) and one specialist module each: EDU-003, EDU-025, EDU-029 and EDU-035. Navigate headings, landmarks, buttons, form controls and status messages.
5. Open a record form. Confirm the dialog role/name/description, initial focus, required labels, invalid field/error association, status announcement after the local save, Escape dismissal and focus restoration.
6. Open a record-detail drawer. Confirm its accessible name, close-button initial focus, Tab/Shift+Tab containment, Escape dismissal and focus restoration to the View record trigger.
7. Inspect data tables. Confirm column headers and data cells are associated, sortable buttons have understandable names, search/filter controls are labelled and empty-state feedback is announced.
8. Check dynamic approval, investigation, identity and reporting feedback: validation errors, delegated/approved/rejected state, evidence review, local identity/session preview state where present in EDU-003, and CSV download feedback. Treat each as demo-only.
9. Repeat on another role portal, noting that the role switcher is a demo UI and not a security boundary.

### Windows: JAWS with Chrome or Edge

Repeat the sign-in, module, record-form, record-detail, table, and dynamic-feedback checks with JAWS running in the chosen supported browser. Verify:
- Heading and landmark navigation provide a clear page structure.
- Form fields expose labels, required/invalid states and associated error messages.
- Both record forms and record-detail drawers announce as named modal dialogs, contain focus, close with Escape and return focus to the invoking control.
- Table captions, header associations, sort states and row-action names are usable with JAWS table/navigation commands.
- Live status, validation, approval, investigation and report-export feedback is announced at the point of change.
- The section tab list exposes the selected tab and its arrow/Home/End keyboard navigation.

Record the exact JAWS, browser and Windows versions and any verbosity or virtual-cursor settings that affect reproducibility.

### Apple: VoiceOver with Safari

Repeat the sequence above using VoiceOver rotor navigation for headings, landmarks, links, form controls and tables. Verify the dialog announcement, initial focus and return focus. Check that status and validation changes are spoken and that swipe/keyboard order follows the visual order.

### Keyboard-only checks

- Tab and Shift+Tab through the app shell, portal switcher, search/command palette, notification drawer, module actions, tables, specialist controls and dialogs.
- Confirm a visible focus indicator on every actionable control.
- On module section tabs, verify Arrow Left/Right changes the selected tab, Home selects the first tab and End selects the last tab.
- Confirm Escape closes transient surfaces and focus returns to the invoking control.
- Confirm the skip link is first in the shell tab order and moves focus to the main content.
- Confirm no keyboard trap except the intentional focus containment while a modal dialog is open.

## Human visual review procedure

Inspect the `frontend-ui-review-<run_number>` artifact from the latest successful PR workflow. The configured capture includes the public homepage at desktop/mobile/tablet, all 17 demo role landing experiences, all 44 module overview routes at desktop (1440px), mobile (390px) and tablet (820px), representative specialist workflow/action/record/requirement states, and selected responsive login/workbench states. Confirm the artifact belongs to the exact PR head being reviewed.

For every module family inspect:
- No clipped headings, truncated important values or overlapping actions.
- Consistent spacing and clear hierarchy between overview, workflow, specialist and record-table sections.
- Touch targets and control spacing at 390px.
- Table overflow is contained within the table region and does not widen the document.
- Empty, validation, disabled, status and success states are distinguishable.
- At 820px, layouts use the available space without awkward narrow columns.
- At 1440px, content width and density remain balanced.
- Long labels, large values and empty/error states remain readable.

### Reviewer observations

Record findings from the exact current-head artifact here. Do not copy observations from an older run or mark this section complete from automated screenshots alone.

| Area | Finding | Reviewer / date |
|---|---|---|
| Public homepage | Pending review | — |
| Login and 17 role landings | Pending review | — |
| EDU-001–EDU-044 at 390px / 820px / 1440px | Pending review | — |
| Specialist states and edge cases | Pending review | — |

<!-- Historical observations from an earlier artifact are retained below and are not acceptance evidence for the current branch. -->

### Historical visual observations from an earlier artifact

- Authentication at 390px is a centered single-column card with visible labels, fields, primary action, recovery action and the demo-only security boundary.
- EDU-029 and EDU-035 stack the module sections at mobile width and do not visibly clip in the reviewed images.
- Module pages are long and information-dense because several functional layers appear one after another. This is a usability observation rather than a responsive overflow defect.
- A mobile typography floor was added to improve the readability of descriptions, labels, helper text, tables and controls. The new overflow checks must validate that change.

## Sign-off record — leave pending until performed

| Field | Required entry |
|---|---|
| Reviewer | Name / role |
| Date and time | Local date/time |
| OS and version | Exact version |
| Browser and version | Exact version |
| Screen reader and version | NVDA / VoiceOver / other |
| Modules and workflows covered | List of route codes and states |
| Keyboard-only result | Pass / fail with notes |
| Screen-reader result | Pass / fail with notes |
| Visual review result | Pass / fail with notes |
| Defects raised | Issue references |
| Retest evidence | Run/build/artifact references |
| Final reviewer sign-off | Name and date |

**Current status:** manual screen-reader, keyboard-only and human visual sign-off remain pending. Automated axe scans and screenshot capture are supporting evidence only. Do not mark these manual gates as passed until a human reviewer operates the current build, inspects the current-head artifact, records findings and completes the sign-off table.
