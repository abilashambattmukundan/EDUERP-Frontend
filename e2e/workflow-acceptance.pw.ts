import {test,expect,type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function openWorkflows(page:Page){
 const tab=page.getByRole("tab",{name:"Workflows",exact:true});
 await tab.click();
 await expect(tab).toHaveAttribute("aria-selected","true");
}

test("portal switcher supports arrow keys, Home, End, Escape and focus restoration",async({page})=>{
 await page.goto("/edu-001");
 const trigger=page.getByRole("button",{name:/DEMO PORTAL/});
 await trigger.focus();
 await page.keyboard.press("ArrowDown");
 const menu=page.getByRole("menu",{name:"Choose demo portal"});
 await expect(menu).toBeVisible();
 const items=menu.getByRole("menuitemradio");
 await expect(items.first()).toBeFocused();
 await page.keyboard.press("ArrowDown");
 await expect(items.nth(1)).toBeFocused();
 await page.keyboard.press("End");
 await expect(items.last()).toBeFocused();
 await page.keyboard.press("Home");
 await expect(items.first()).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(menu).toHaveCount(0);
 await expect(trigger).toBeFocused();
});

test("portal switcher can change roles using the keyboard",async({page})=>{
 await page.goto("/edu-001");
 const trigger=page.getByRole("button",{name:/DEMO PORTAL/});
 await trigger.focus();
 await page.keyboard.press("ArrowDown");
 const menu=page.getByRole("menu",{name:"Choose demo portal"});
 const student=menu.getByRole("menuitemradio",{name:"Student"});
 await student.focus();
 await page.keyboard.press("Enter");
 await expect(menu).toHaveCount(0);
 await expect(page).toHaveURL(/\/student$/);
 await expect(page.getByRole("button",{name:/DEMO PORTAL.*Student/})).toBeFocused();
});


test("command palette traps keyboard focus, closes on Escape and restores its trigger",async({page})=>{
 await page.goto("/edu-001");
 const trigger=page.getByRole("button",{name:/Search anything/});
 await trigger.focus();
 await page.keyboard.press("Control+k");
 const dialog=page.getByRole("dialog",{name:"Search workspaces"});
 await expect(dialog).toBeVisible();
 const search=dialog.getByRole("textbox",{name:"Search available workspaces"});
 await expect(search).toBeFocused();
 await page.keyboard.press("Shift+Tab");
 await expect(dialog.getByRole("button").last()).toBeFocused();
 await page.keyboard.press("Tab");
 await expect(search).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(dialog).toHaveCount(0);
 await expect(trigger).toBeFocused();
});

test("notification drawer traps keyboard focus, closes on Escape and restores its trigger",async({page})=>{
 await page.goto("/edu-001");
 const trigger=page.getByRole("button",{name:"Notifications"});
 await trigger.click();
 const dialog=page.getByRole("dialog",{name:"Notifications"});
 await expect(dialog).toBeVisible();
 const close=dialog.getByRole("button",{name:"Close notifications"});
 await expect(close).toBeFocused();
 await page.keyboard.press("Shift+Tab");
 await expect(dialog.getByRole("button",{name:/Open notification settings/})).toBeFocused();
 await page.keyboard.press("Tab");
 await expect(close).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(dialog).toHaveCount(0);
 await expect(trigger).toBeFocused();
});


test("identity workbench supports MFA setup and local session revocation",async({page})=>{
 await page.goto("/edu-003");
 await openWorkflows(page);
 await expect(page.getByRole("heading",{name:/Identity invitation & account lifecycle/i})).toBeVisible();
 await page.getByLabel("MFA method").selectOption("Security key");
 await page.getByRole("button",{name:"Prepare enrolment"}).click();
 await expect(page.getByRole("status")).toContainText("Security key enrolment prepared");
 await page.getByRole("button",{name:"Mark verified"}).click();
 await expect(page.getByRole("status")).toContainText("MFA marked verified");
 const firstSession=page.locator(".identity-session-list article").first();
 await firstSession.getByRole("button",{name:"Revoke"}).click();
 await expect(firstSession).toContainText("Revoked");
 await expect(page.getByRole("status")).toContainText("no real session was terminated");
});

test("grievance casework supports evidence capture, investigation, resolution and appeal",async({page})=>{
 await page.goto("/edu-029");
 await openWorkflows(page);
 const workbench=page.locator(".community-operations");
 await expect(workbench.getByRole("heading",{name:/Complaints, evidence & appeal/i})).toBeVisible();
 await workbench.getByLabel("Concern summary").fill("Student reports an assessment-related concern requiring a confidential review.");
 await workbench.getByLabel("Assigned investigator").fill("Safeguarding Officer");
 await workbench.getByLabel("Investigation / outcome note").fill("Initial triage confirms the matter needs a restricted investigation.");
 await workbench.getByLabel("Evidence title").fill("Interview summary");
 await workbench.getByLabel("Evidence reference").fill("REF-INTERVIEW-001");
 await workbench.getByRole("button",{name:"Add evidence metadata"}).click();
 await expect(workbench.getByRole("status")).toContainText("Evidence metadata added to the local case register");
 await expect(workbench.locator(".community-evidence")).toContainText("Interview summary");
 await workbench.getByRole("button",{name:"Start investigation"}).click();
 await expect(workbench.getByRole("status")).toContainText("restricted investigation");
 await workbench.getByLabel("Independent reviewer").fill("Compliance Reviewer");
 await workbench.getByLabel("Investigation / outcome note").fill("Evidence and witness information have been reviewed. No further action is required under the local policy.");
 await workbench.getByRole("button",{name:"Resolve case"}).click();
 await expect(workbench.getByRole("status")).toContainText("Case resolved in local preview");
 await workbench.getByLabel("Appeal reason").fill("Request a second review of the documented case outcome and supporting evidence.");
 await workbench.getByRole("button",{name:"Lodge appeal"}).click();
 await expect(workbench.getByRole("status")).toContainText("Appeal lodged in local preview");
});

test("approval screen supports delegation and reasoned decisions",async({page})=>{
 await page.goto("/edu-025");
 await openWorkflows(page);
 const workbench=page.locator(".governance-approval");
 await expect(workbench.getByRole("heading",{name:/Approval routing & delegation/i})).toBeVisible();
 await workbench.getByLabel("Delegate").fill("Vice Principal");
 await workbench.getByLabel("Delegation reason").fill("Primary approver unavailable during the review window.");
 await workbench.getByRole("button",{name:"Record delegation"}).click();
 await expect(workbench.getByRole("status")).toContainText("no permission was granted");
 await workbench.getByPlaceholder("Reason and policy reference required").fill("Reviewed eligibility and the supporting policy reference POL-2026-01.");
 await workbench.getByRole("button",{name:"Approve"}).click();
 await expect(workbench.getByRole("status")).toContainText("Approval marked approved locally");
 await expect(workbench.locator(".ops-history")).toContainText("Approved: Reviewed eligibility");
});

test("report screen validates cohort, purpose, classification and export approval",async({page})=>{
 await page.goto("/edu-035");
 await openWorkflows(page);
 const workbench=page.locator(".operations-lifecycle");
 await expect(workbench.getByRole("heading",{name:/Report definition, authorization & export register/i})).toBeVisible();
 await workbench.getByLabel("From date").fill("2026-12-01");
 await workbench.getByLabel("To date").fill("2026-12-22");
 await workbench.getByLabel("Branch / cohort").selectOption("South Campus");
 await workbench.getByLabel("Format").selectOption("CSV");
 await workbench.locator(".domain-form-grid label").filter({hasText:/^Purpose/}).locator("select").selectOption("Operational review");
 await workbench.getByLabel("Classification").selectOption("Internal");
 await workbench.getByLabel("Schedule").selectOption("Monthly");
 await workbench.getByLabel("Request owner").fill("Reporting Officer");
 await workbench.getByLabel(/I confirm the requested scope/).check();
 await workbench.getByRole("button",{name:"Prepare report"}).click();
 await expect(workbench.getByRole("status")).toContainText("no production dataset was queried");
 await expect(workbench.locator(".operations-state")).toContainText("Prepared");
 await workbench.getByRole("button",{name:"Approve export request"}).click();
 await expect(workbench.getByRole("status")).toContainText("approved in local preview only");
 const download=page.waitForEvent("download");
 await workbench.getByRole("button",{name:"Export request metadata"}).click();
 expect((await download).suggestedFilename()).toBe("report-export-configuration.csv");
});

test("identity, investigation, approval and report workbenches have no serious WCAG A/AA violations",async({page})=>{
 for(const route of ["/edu-003","/edu-029","/edu-025","/edu-035"]){
  await page.goto(route);
  await openWorkflows(page);
  const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
  expect(results.violations.map(item=>({id:item.id,impact:item.impact,targets:item.nodes.map(node=>node.target)})),route+" WCAG A/AA violations").toEqual([]);
 }
});

test("approval requires a reason and supports a reasoned rejection",async({page})=>{
 await page.goto("/edu-025");
 await openWorkflows(page);
 const control=page.locator(".governance-approval");
 await expect(control.getByRole("heading",{name:/Approval routing & delegation/i})).toBeVisible();
 await control.getByRole("button",{name:"Reject",exact:true}).click();
 await expect(control.getByRole("status")).toContainText("independent approver and reason are required");
 await control.getByPlaceholder("Reason and policy reference required").fill("Rejected after reviewing the eligibility policy and missing supporting evidence.");
 await control.getByRole("button",{name:"Reject",exact:true}).click();
 await expect(control.getByRole("status")).toContainText("Approval marked rejected locally");
 await expect(control.locator(".ops-history")).toContainText("Rejected: Rejected after reviewing");
});

test("module sections provide progressive disclosure and module report CSV exports",async({page})=>{
 await page.goto("/edu-001");
 const sectionTabs=page.getByRole("tablist",{name:"Institution Management sections"});
 const overview=sectionTabs.getByRole("tab",{name:"Overview"});
 const workflows=sectionTabs.getByRole("tab",{name:"Workflows"});
 await overview.focus();
 await page.keyboard.press("ArrowRight");
 await expect(workflows).toBeFocused();
 await expect(workflows).toHaveAttribute("aria-selected","true");
 await expect(page.getByRole("heading",{name:/Institution Management operations/i})).toBeVisible();

 await sectionTabs.getByRole("tab",{name:"Actions & reports"}).click();
 const reports=page.getByRole("button",{name:"Reports",exact:true});
 await reports.click();
 await expect(page.locator(".module-report-row small").first()).toContainText("CSV export · 0 visible local demo records");
 const download=page.waitForEvent("download");
 await page.locator(".module-report-row").filter({hasText:"Institution directory"}).getByRole("button",{name:"Export"}).click();
 expect((await download).suggestedFilename()).toContain("edu-001-institution-directory.csv");
 await expect(page.getByRole("status")).toContainText("0 local demo records");

 await sectionTabs.getByRole("tab",{name:"Records"}).click();
 await expect(page.getByRole("heading",{name:"Institution Management records"})).toBeVisible();
 await expect(page.getByRole("textbox",{name:"Search Institution Management"})).toBeVisible();
 await sectionTabs.getByRole("tab",{name:"Requirements"}).click();
 await expect(page.getByRole("heading",{name:"Functional requirement audit"})).toBeVisible();
});


test("institution setup, department directory and letterhead preview are usable",async({page})=>{
 await page.goto("/edu-001");
 await openWorkflows(page);
 await page.getByLabel("Department name").fill("Computer Science");
 await page.getByLabel("Department head").fill("Dr Test");
 await page.getByRole("button",{name:"Add department"}).click();
 const department=page.locator(".identity-session-list article").filter({hasText:"Computer Science"});
 await expect(department).toContainText("Dr Test");
 await page.getByLabel("Institution address").fill("North Campus · Test Avenue");
 await page.getByLabel("Letterhead footer").fill("Approved institution template · Preview");
 await expect(page.locator(".domain-evidence").filter({hasText:"North Campus · Test Avenue"})).toContainText("Approved institution template");
});

test("CMS content editor requires content metadata and an accessibility review before scheduling",async({page})=>{
 await page.goto("/edu-002");
 await openWorkflows(page);
 await page.getByRole("textbox",{name:"Page content",exact:true}).fill("The admissions office supports applicants and families with programme information.");
 await page.getByRole("textbox",{name:"SEO description",exact:true}).fill("Northstar Academy admissions and programme information.");
 await page.getByRole("textbox",{name:"Hero image alternative text",exact:true}).fill("Applicants speaking with an admissions adviser");
 await page.getByRole("button",{name:"Submit editorial review"}).click();
 await expect(page.getByRole("status")).toContainText("Content submitted to editorial review locally");
 await page.getByRole("button",{name:"Pass editorial review"}).click();
 await page.getByRole("button",{name:"Approve & schedule"}).click();
 await expect(page.getByRole("status")).toContainText("Complete the accessibility review");
 await page.getByLabel(/Accessibility review completed/).check();
 await page.getByRole("button",{name:"Approve & schedule"}).click();
 await expect(page.getByRole("status")).toContainText("page scheduled locally");
 await page.getByRole("button",{name:"Publish"}).click();
 await expect(page.getByRole("status")).toContainText("Page marked published in local preview");
});

test("identity recovery preparation and periodic access recertification stay local-only",async({page})=>{
 await page.goto("/edu-003");
 await openWorkflows(page);
 await page.getByLabel("Recovery email").fill("student@example.edu");
 await page.getByRole("button",{name:"Prepare recovery request"}).click();
 await expect(page.getByRole("status")).toContainText("no message or reset token was sent");

 await page.goto("/edu-004");
 await openWorkflows(page);
 const review=page.locator(".identity-session-list article").filter({hasText:"AR-001"});
 await review.getByRole("button",{name:"Mark reviewed"}).click();
 await expect(review).toContainText("Reviewed");
 await expect(page.getByRole("status")).toContainText("no access grant was changed");
});

test("curriculum setup captures instructor, room and prerequisite fields",async({page})=>{
 await page.goto("/edu-010");
 await openWorkflows(page);
 await expect(page.getByLabel("Instructor / faculty")).toHaveValue("TCH-014 · Dr Meera Rao");
 await expect(page.getByLabel("Room / lab")).toHaveValue("SCI-LAB-02");
 await expect(page.getByLabel("Prerequisite course")).toHaveValue("BIO-100 · Foundation Biology");
 await page.getByRole("button",{name:"Validate curriculum"}).click();
 await expect(page.getByRole("status")).toContainText("Curriculum unit validated and marked reviewed locally");
});


test("timetable entry detects conflicts and requires independent review before publication",async({page})=>{
 await page.goto("/edu-011");
 await openWorkflows(page);
 await page.getByRole("textbox",{name:"Teacher",exact:true}).fill("Ms. Nair");
 await page.getByRole("textbox",{name:"Room",exact:true}).fill("Room 101");
 await page.getByLabel("Start time",{exact:true}).fill("09:30");
 await page.getByLabel("End time",{exact:true}).fill("10:30");
 await page.getByRole("button",{name:"Add timetable slot"}).click();
 await expect(page.locator(".domain-domain-table")).toContainText("09:30–10:30");
 await expect(page.locator(".domain-risk-list")).toContainText("detected draft conflicts");
 const submit=page.getByRole("button",{name:"Submit for review"});
 await expect(submit).toBeDisabled();

 const conflictingSlot=page.locator(".domain-domain-table tbody tr").filter({hasText:"09:30–10:30"});
 await conflictingSlot.getByRole("button",{name:"Remove draft slot"}).click();
 await expect(page.locator(".domain-risk-list")).toContainText("0 detected draft conflicts");
 await page.getByLabel("Independent reviewer").fill("Academic Principal");
 await page.getByLabel("Approval reason").fill("Teacher and room availability have been checked against the weekly plan.");
 await submit.click();
 await expect(page.getByRole("status")).toContainText("submitted for independent review");
 await page.getByRole("button",{name:"Approve & publish"}).click();
 await expect(page.locator(".timetable-state")).toContainText("Published");
 await expect(page.locator(".timetable-history")).toContainText("Published by Academic Principal");
});

test("question bank supports type and marks configuration with validated input",async({page})=>{
 await page.goto("/edu-014");
 await openWorkflows(page);
 await page.getByRole("textbox",{name:"New question"}).fill("Convert three quarters into a decimal.");
 await page.getByLabel("Question type").selectOption("MCQ");
 await page.getByRole("spinbutton",{name:"Marks",exact:true}).fill("8");
 await page.getByRole("button",{name:"Add question"}).click();
 const row=page.locator(".domain-domain-table tbody tr").filter({hasText:"Convert three quarters"});
 await expect(row).toContainText("MCQ");
 await expect(row).toContainText("8");
 await expect(page.getByRole("status")).toContainText("Question added to the local draft bank");
});

test("payroll preview recalculates prorated net pay when paid days change",async({page})=>{
 await page.goto("/edu-020");
 await openWorkflows(page);
 const payroll=page.locator(".finance-operations");
 await payroll.getByLabel("Paid days").fill("15");
 await expect(payroll.locator(".domain-pay-summary")).toContainText("20,850");
 await payroll.getByLabel("Paid days").fill("31");
 await expect(payroll.getByRole("alert")).toContainText("Paid days cannot exceed the period");
});

test("fee workflow rejects over-allocation and accepts a valid local allocation",async({page})=>{
 await page.goto("/edu-019");
 await openWorkflows(page);
 const fees=page.locator(".finance-operations");
 await fees.getByLabel("Allocation amount (INR)").fill("13000");
 await fees.getByRole("button",{name:"Prepare allocation draft"}).click();
 await expect(fees.getByRole("status")).toContainText("outstanding balance");
 await fees.getByLabel("Allocation amount (INR)").fill("2500");
 await fees.getByRole("button",{name:"Prepare allocation draft"}).click();
 const payment=fees.locator("tbody tr").filter({hasText:"PAY-DRAFT-5"});
 await expect(payment).toContainText("Draft");
 await payment.getByRole("button",{name:"Review / post"}).click();
 await expect(payment).toContainText("Posted");
 await fees.getByLabel("Refund amount (INR)").fill("1500");
 await fees.getByRole("button",{name:"Prepare refund draft"}).click();
 const refund=fees.locator("tbody tr").filter({hasText:"REF-DRAFT-6"});
 await expect(refund).toContainText("Draft");
 await refund.getByRole("button",{name:"Review / post"}).click();
 await expect(refund).toContainText("Posted");
});

test("document signing and notification retry controls preserve explicit local status",async({page})=>{
 await page.goto("/edu-024");
 await openWorkflows(page);
 await page.getByRole("button",{name:"Request signature"}).click();
 await expect(page.getByRole("status")).toContainText("Signature request prepared locally");
 await page.getByRole("button",{name:"Mark signed"}).click();
 await expect(page.locator(".domain-transaction-panel").filter({hasText:"Document version, access, retention & signing controls"}).locator(".domain-domain-table")).toContainText("Signed");

 await page.goto("/edu-022");
 await openWorkflows(page);
 const failedDelivery=page.locator(".domain-domain-table tbody tr").filter({hasText:"NTF-1002"});
 await failedDelivery.getByRole("button",{name:"Retry"}).click();
 await expect(failedDelivery).toContainText("Retrying");
 await expect(failedDelivery).toContainText("2/5");
 await expect(page.getByRole("status")).toContainText("retry queued locally");
});

test("communication composer validates, schedules and marks the local draft as sent",async({page})=>{
 await page.goto("/edu-021");
 await openWorkflows(page);
 await page.getByRole("button",{name:"Validate & submit for review"}).click();
 await expect(page.getByRole("status")).toContainText("ready for review");
 await page.getByRole("button",{name:"Approve schedule"}).click();
 await expect(page.getByRole("status")).toContainText("Message scheduled in local preview");
 await page.getByRole("button",{name:"Mark sent"}).click();
 await expect(page.getByRole("status")).toContainText("Message marked sent in local preview only");
});

test("incident register creates and advances a local incident",async({page})=>{
 await page.goto("/edu-036");
 await openWorkflows(page);
 await page.getByLabel("Incident title").fill("Classroom network outage");
 await page.locator(".ops-control").getByRole("combobox",{name:"Severity",exact:true}).selectOption("High");
 await page.getByRole("button",{name:"Create incident"}).click();
 const incident=page.locator(".ops-evidence-list article").filter({hasText:"Classroom network outage"});
 await expect(incident).toContainText("High");
 await incident.getByRole("button",{name:"Advance incident state"}).click();
 await expect(incident).toContainText("Investigating");
});


test("module section tabs support ArrowLeft, ArrowRight, Home and End with roving focus",async({page})=>{
 await page.goto("/edu-001");
 const tabs=page.getByRole("tablist",{name:"Institution Management sections"});
 const overview=tabs.getByRole("tab",{name:"Overview"});
 const workflows=tabs.getByRole("tab",{name:"Workflows"});
 const requirements=tabs.getByRole("tab",{name:"Requirements"});
 await overview.focus();
 await page.keyboard.press("ArrowLeft");
 await expect(requirements).toBeFocused();
 await expect(requirements).toHaveAttribute("aria-selected","true");
 await page.keyboard.press("Home");
 await expect(overview).toBeFocused();
 await expect(overview).toHaveAttribute("aria-selected","true");
 await page.keyboard.press("ArrowRight");
 await expect(workflows).toBeFocused();
 await expect(workflows).toHaveAttribute("aria-selected","true");
 await page.keyboard.press("End");
 await expect(requirements).toBeFocused();
});

test("module workflow input state is preserved while moving between sections",async({page})=>{
 await page.goto("/edu-002");
 await openWorkflows(page);
 const body=page.getByRole("textbox",{name:"Page content",exact:true});
 await body.fill("Unsaved draft text must remain while the user reviews records.");
 await page.getByRole("tab",{name:"Records"}).click();
 await page.getByRole("tab",{name:"Workflows"}).click();
 await expect(page.getByRole("textbox",{name:"Page content",exact:true})).toHaveValue("Unsaved draft text must remain while the user reviews records.");
});


test("admissions completes applicant intake, evidence, eligibility, review, offer and enrolment",async({page})=>{
 await page.goto("/edu-005");
 await openWorkflows(page);
 const workspace=page.locator(".admission-lifecycle");
 await workspace.getByLabel("Applicant full name").fill("Nila Varghese");
 await workspace.getByLabel("Applicant / guardian email").fill("nila.varghese@example.test");
 await workspace.getByLabel("Guardian full name").fill("Maya Varghese");
 await workspace.getByLabel("Guardian contact").fill("+91 9876543210");
 await workspace.getByLabel("Programme applied for").fill("B.Sc. Data Science");
 await workspace.getByLabel("Requested campus").selectOption("South Campus");
 await workspace.getByRole("button",{name:"Create application"}).click();
 await expect(workspace.getByRole("status")).toContainText("created in the local admissions register");
 const applicantSelect=workspace.locator(".admission-card").nth(1).locator("select").first();
 const applicantValue=await applicantSelect.locator("option").filter({hasText:"Nila Varghese"}).getAttribute("value");
 expect(applicantValue).toBeTruthy();
 await applicantSelect.selectOption(applicantValue!);
 await workspace.getByRole("button",{name:"Move to Application"}).click();
 await workspace.getByRole("button",{name:"Move to Documents"}).click();

 for(const [index,label] of ["Identity proof","Previous marksheet","Transfer certificate","Guardian consent"].entries()){
  await workspace.getByLabel(label).fill("DOC-NILA-"+String(index+1).padStart(2,"0"));
  const row=workspace.locator(".admission-document").filter({hasText:label});
  await row.getByRole("checkbox",{name:"Verified"}).check();
 }
 await workspace.getByRole("button",{name:"Move to Eligibility"}).click();
 await workspace.getByLabel("Assessment score").fill("88");
 await workspace.getByRole("button",{name:"Assess eligibility"}).click();
 await expect(workspace.getByRole("status")).toContainText("Eligibility passed");
 await workspace.getByRole("button",{name:"Move to Review"}).click();
 await workspace.getByLabel("Reviewer").fill("Admissions Panel B");
 await workspace.getByLabel("Review rationale").fill("All submitted evidence and eligibility checks were independently reviewed.");
 await workspace.getByRole("button",{name:"Approve review"}).click();
 await workspace.getByRole("button",{name:"Move to Offer"}).click();
 await workspace.getByLabel("Offer expiry").fill("2027-01-31");
 await workspace.getByRole("button",{name:"Record offer acceptance"}).click();
 await workspace.getByRole("button",{name:"Move to Accepted"}).click();
 await workspace.getByRole("button",{name:"Move to Enrolled"}).click();
 await expect(workspace.getByRole("status")).toContainText("moved to Enrolled");
 await expect(workspace.locator("tbody")).toContainText("Nila Varghese");

 await page.evaluate(path=>{window.history.pushState({}, "", path);window.dispatchEvent(new PopStateEvent("popstate"));},"/edu-006");
 await openWorkflows(page);
 const students=page.locator(".student-lifecycle");
 await expect(students.locator("tbody")).toContainText("Nila Varghese");
 await expect(students.locator("tbody")).toContainText("ADM-27004");
});

test("student transfer requires clearances, independent review and approved application",async({page})=>{
 await page.goto("/edu-006");
 await openWorkflows(page);
 const workspace=page.locator(".student-lifecycle");
 await workspace.getByLabel("Requested change").selectOption("Transferred");
 await workspace.getByLabel("Destination institution / class").fill("South Campus · Grade 9");
 await workspace.getByLabel("Evidence reference").fill("REF-TR-2026-014");
 await workspace.getByLabel("Reason").fill("Family relocation to the receiving campus.");
 await workspace.getByLabel("Finance clearance").check();
 await workspace.getByLabel("Library clearance").check();
 await workspace.getByLabel("Guardian consent").check();
 await workspace.getByRole("button",{name:"Submit lifecycle request"}).click();
 await expect(workspace.getByRole("status")).toContainText("submitted for review");
 await workspace.getByLabel("Independent reviewer").fill("Registrar B");
 await workspace.getByLabel("Decision reason").fill("Clearances verified and receiving campus confirmed.");
 await workspace.getByRole("button",{name:"Approve request"}).click();
 await expect(workspace.getByRole("status")).toContainText("approved locally");
 await workspace.getByRole("button",{name:"Apply approved change"}).click();
 await expect(workspace.getByRole("status")).toContainText("applied to the local student register");
 await expect(workspace.locator("tbody")).toContainText("Transferred");
 await expect(workspace.locator("tbody")).toContainText("South Campus · Grade 9");
});

test("employee onboarding cannot advance until all five evidence references are verified",async({page})=>{
 await page.goto("/edu-008");
 await openWorkflows(page);
 const workbench=page.locator(".employee-operations");
 await workbench.getByRole("button",{name:"Submit onboarding"}).click();
 await expect(workbench.getByRole("status")).toContainText("all five verified evidence references");
 for(const label of ["Identity proof","Qualification records","Background verification","Signed offer","Emergency contact"]){
  await workbench.getByLabel(label).fill("HR-ACCEPTANCE-"+label.toUpperCase().replace(/[^A-Z]/g,"-"));
  const row=workbench.locator(".employee-evidence-row").filter({hasText:label});
  await row.getByRole("checkbox",{name:"Verified"}).check();
 }
 await workbench.getByLabel("Signed employment offer accepted").check();
 await workbench.getByRole("button",{name:"Submit onboarding"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted to HR review");
 await workbench.getByLabel("HR reviewer").fill("HR Acceptance Reviewer");
 await workbench.getByLabel("Decision reason").fill("All five evidence references and accepted offer were independently reviewed.");
 await workbench.getByRole("button",{name:"Approve onboarding"}).click();
 await expect(workbench.getByRole("status")).toContainText("approved locally");
});

test("document governance stages supported file metadata without uploading file bytes",async({page})=>{
 await page.goto("/edu-024");
 await openWorkflows(page);
 const workbench=page.locator(".document-governance");
 const fileInput=workbench.getByLabel("Document file (PDF, DOCX, XLSX, JPG or PNG)");
 await fileInput.setInputFiles({name:"student-policy.pdf",mimeType:"application/pdf",buffer:Buffer.from("%PDF-1.4 local preview fixture")});
 await expect(workbench.getByText("student-policy.pdf selected for local metadata review",{exact:true})).toBeVisible();
 await workbench.getByRole("button",{name:"Attach file metadata"}).click();
 await expect(workbench.getByRole("status")).toContainText("file was not uploaded");
 await expect(workbench.locator(".document-files tbody")).toContainText("student-policy.pdf");
 await fileInput.setInputFiles({name:"unsafe-script.exe",mimeType:"application/octet-stream",buffer:Buffer.from("not an executable")});
 await expect(workbench.getByRole("status")).toContainText("Choose a non-empty PDF, DOCX, XLSX or image file up to 15 MB");
 await expect(workbench.getByRole("button",{name:"Attach file metadata"})).toBeDisabled();
});

test("backup policy requires encryption, offsite copy, manifest and independent restore approval",async({page})=>{
 await page.goto("/edu-034");
 await openWorkflows(page);
 const workbench=page.locator(".operations-lifecycle");
 await workbench.getByLabel("Responsible owner").fill("");
 await workbench.getByRole("button",{name:"Prepare backup job"}).click();
 await expect(workbench.getByRole("status")).toContainText("named owner, destination, encryption, offsite copy");
 await workbench.getByLabel("Responsible owner").fill("Platform Operations");
 await workbench.getByRole("button",{name:"Prepare backup job"}).click();
 await expect(workbench.getByRole("status")).toContainText("Backup job specification prepared locally");
 await workbench.getByLabel("Backup evidence reviewed").selectOption("Yes");
 await workbench.getByLabel("Backup checksum / manifest reference").fill("SHA256-MANIFEST-2026-014");
 await workbench.getByRole("button",{name:"Verify backup evidence"}).click();
 await expect(workbench.getByRole("status")).toContainText("Backup manifest verified");
 await workbench.getByLabel("Independent restore approver").fill("Disaster Recovery Officer");
 await workbench.getByLabel("Restore evidence reference").fill("RESTORE-DRILL-2026-014");
 await workbench.getByRole("button",{name:"Approve restore rehearsal"}).click();
 await expect(workbench.getByRole("status")).toContainText("Restore rehearsal approved");
 await workbench.getByRole("button",{name:"Record restore test"}).click();
 await expect(workbench.getByRole("status")).toContainText("no data was restored");
 await expect(workbench.locator(".operations-state")).toContainText("Restore tested");
});

test("dashboard uses the current date and a time-appropriate greeting without inventing live metrics",async({page})=>{
 await page.clock.install({time:new Date(2026,11,23,9,0,0)});
 await page.goto("/app");
 const welcome=page.locator(".welcome-kicker");
 await expect(welcome).toContainText("WEDNESDAY, 23 DECEMBER 2026");
 await expect(welcome).toContainText("GOOD MORNING");
 await expect(page.locator(".demo-disclaimer")).toContainText("Illustrative dashboard data");
 const insight=page.locator(".insight-card");
 await expect(insight).not.toContainText("Attendance is up 1.4%");
 await expect(insight).toContainText("once live institution data is connected");

 await page.clock.setFixedTime(new Date(2026,11,23,15,0,0));
 await page.reload();
 await expect(page.locator(".welcome-kicker")).toContainText("GOOD AFTERNOON");

 await page.clock.setFixedTime(new Date(2026,11,23,20,0,0));
 await page.reload();
 await expect(page.locator(".welcome-kicker")).toContainText("GOOD EVENING");
});
