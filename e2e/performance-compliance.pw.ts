import {test,expect} from "@playwright/test";

async function openWorkflows(page:import("@playwright/test").Page,code:string){
 await page.goto("/"+code.toLowerCase());
 await page.getByRole("tab",{name:"Workflows"}).click();
}

test("transport dispatch requires licence, inspection, safety and reconciled passenger roster",async({page})=>{
 await openWorkflows(page,"EDU-031");
 const workbench=page.locator(".operations-lifecycle");
 await workbench.getByLabel("Driver licence valid").selectOption("No");
 await workbench.getByRole("button",{name:"Validate dispatch"}).click();
 await expect(workbench.getByRole("status")).toContainText("licence and vehicle documents");
 await workbench.getByLabel("Driver licence valid").selectOption("Yes");
 await workbench.getByLabel("Vehicle documents valid").selectOption("Yes");
 await workbench.getByLabel("First-aid kit checked").selectOption("Yes");
 await workbench.getByRole("button",{name:"Validate dispatch"}).click();
 await expect(workbench.getByRole("status")).toContainText("Trip marked ready");
 await workbench.getByRole("button",{name:"Dispatch trip"}).click();
 await workbench.getByLabel("Boarded Asha Nair").check();
 await workbench.getByLabel("Returned Asha Nair").check();
 await workbench.getByLabel("Boarded Rohan Das").check();
 await workbench.getByRole("button",{name:"Complete trip"}).click();
 await expect(workbench.getByRole("status")).toContainText("Reconcile every passenger");
 await workbench.getByLabel("Returned Rohan Das").check();
 await workbench.getByRole("button",{name:"Complete trip"}).click();
 await expect(workbench.getByRole("status")).toContainText("Trip closed");
});

test("asset maintenance requires work order and repair verification before release",async({page})=>{
 await openWorkflows(page,"EDU-032");
 const workbench=page.locator(".operations-lifecycle");
 await workbench.getByLabel("Condition").selectOption("Needs maintenance");
 await workbench.getByRole("button",{name:"Send to maintenance"}).click();
 await expect(workbench.getByRole("status")).toContainText("Maintenance issue");
 await workbench.getByLabel("Maintenance issue").fill("Projector lamp failure");
 await workbench.getByLabel("Service provider").fill("Campus AV Services");
 await workbench.getByLabel("Maintenance work order").fill("WO-26041");
 await workbench.getByRole("button",{name:"Send to maintenance"}).click();
 await expect(workbench.getByRole("status")).toContainText("sent to maintenance");
 await workbench.getByLabel("Repair evidence reference").fill("REPAIR-26041");
 await workbench.getByLabel("Independent asset reviewer").fill("Facilities Manager");
 await workbench.getByRole("button",{name:"Release repaired asset"}).click();
 await expect(workbench.getByRole("status")).toContainText("released from maintenance");
 await expect(workbench.locator(".operations-state")).toContainText("Available");
});

test("placement pipeline requires employer verification and eligibility before screening and placement",async({page})=>{
 await openWorkflows(page,"EDU-033");
 const workbench=page.locator(".operations-lifecycle");
 await workbench.getByRole("button",{name:"Publish opportunity"}).click();
 await expect(workbench.getByRole("status")).toContainText("Employer verification");
 await workbench.getByLabel("Employer verified").selectOption("Yes");
 await workbench.getByRole("button",{name:"Publish opportunity"}).click();
 await expect(workbench.getByRole("status")).toContainText("Opportunity opened locally");
 await workbench.getByLabel("Reviewer").fill("Career Officer");
 await workbench.getByLabel("Decision / interview note").fill("Eligibility checked against the published role requirements.");
 await workbench.getByRole("button",{name:"Screen applicant"}).click();
 await expect(workbench.getByRole("status")).toContainText("Applicant screened");
 await workbench.getByLabel("Decision / interview note").fill("Interview completed and panel feedback recorded.");
 await workbench.getByRole("button",{name:"Record interview"}).click();
 await workbench.getByLabel("Decision / interview note").fill("Offer approved by the employer panel.");
 await workbench.getByRole("button",{name:"Issue offer"}).click();
 await workbench.getByRole("button",{name:"Record acceptance"}).click();
 await workbench.getByRole("button",{name:"Confirm placement"}).click();
 await expect(workbench.getByRole("status")).toContainText("Placement outcome recorded");
 await expect(workbench.locator(".operations-counters")).toContainText("1");
});

test("backup evidence and restore rehearsal require checksum and independent approval",async({page})=>{
 await openWorkflows(page,"EDU-034");
 const workbench=page.locator(".operations-lifecycle");
 await workbench.getByRole("button",{name:"Prepare backup job"}).click();
 await expect(workbench.getByRole("status")).toContainText("Backup job specification prepared");
 await workbench.getByLabel("Backup evidence reviewed").selectOption("Yes");
 await workbench.getByLabel("Backup checksum / manifest reference").fill("SHA256-MANIFEST-26041");
 await workbench.getByRole("button",{name:"Verify backup evidence"}).click();
 await expect(workbench.getByRole("status")).toContainText("Backup manifest verified");
 await workbench.getByLabel("Independent restore approver").fill("Disaster Recovery Officer");
 await workbench.getByLabel("Restore evidence reference").fill("RESTORE-REHEARSAL-26041");
 await workbench.getByRole("button",{name:"Approve restore rehearsal"}).click();
 await expect(workbench.getByRole("status")).toContainText("Restore rehearsal approved");
 await workbench.getByRole("button",{name:"Record restore test"}).click();
 await expect(workbench.getByRole("status")).toContainText("no data was restored");
});

test("report export request requires purpose, classification and approved scope",async({page})=>{
 await openWorkflows(page,"EDU-035");
 const workbench=page.locator(".operations-lifecycle");
 await workbench.getByRole("button",{name:"Prepare report"}).click();
 await expect(workbench.getByRole("status")).toContainText("approved scope");
 await workbench.getByRole("checkbox",{name:/confirm the requested scope/i}).check();
 await workbench.getByRole("button",{name:"Prepare report"}).click();
 await expect(workbench.getByRole("status")).toContainText("no production dataset");
 await workbench.getByRole("button",{name:"Approve export request"}).click();
 await expect(workbench.getByRole("status")).toContainText("approved in local preview");
 const [download]=await Promise.all([page.waitForEvent("download"),workbench.getByRole("button",{name:"Export request metadata"}).click()]);
 expect(download.suggestedFilename()).toBe("report-export-configuration.csv");
});

test("audit finding requires remediation evidence and a separate verifier to close",async({page})=>{
 await openWorkflows(page,"EDU-036");
 const workbench=page.locator(".performance-operations");
 await workbench.getByRole("button",{name:"Start remediation"}).click();
 await expect(workbench.getByRole("status")).toContainText("Remediation started");
 await workbench.getByRole("button",{name:"Submit for independent verification"}).click();
 await expect(workbench.getByRole("status")).toContainText("remediation evidence");
 await workbench.getByLabel("Remediation evidence").fill("EVIDENCE-REMEDIATION-26014");
 await workbench.getByRole("button",{name:"Submit for independent verification"}).click();
 await expect(workbench.getByRole("status")).toContainText("independent verification");
 await workbench.getByLabel("Independent verifier").fill("Compliance Reviewer");
 await workbench.getByLabel("Verification note").fill("Evidence sampled and remediation control operating as designed.");
 await workbench.getByRole("button",{name:"Close finding"}).click();
 await expect(workbench.getByRole("status")).toContainText("Finding closed");
});

test("analytics definition requires small-cell privacy suppression",async({page})=>{
 await openWorkflows(page,"EDU-037");
 const workbench=page.locator(".performance-operations");
 await workbench.getByLabel(/Suppress small groups/).uncheck();
 await workbench.getByRole("button",{name:"Prepare analysis definition"}).click();
 await expect(workbench.getByRole("status")).toContainText("small-cell suppression");
 await workbench.getByLabel(/Suppress small groups/).check();
 await workbench.getByRole("button",{name:"Prepare analysis definition"}).click();
 await expect(workbench.getByRole("status")).toContainText("No data was queried");
 await expect(workbench.locator(".performance-state")).toContainText("Prepared");
});

test("student development plan requires consent, progress and completed follow-ups before closure",async({page})=>{
 await openWorkflows(page,"EDU-038");
 const workbench=page.locator(".performance-operations");
 await workbench.getByRole("button",{name:"Save development goal"}).click();
 await expect(workbench.getByRole("status")).toContainText("consent");
 await workbench.getByRole("checkbox",{name:/Appropriate student/}).check();
 await workbench.getByRole("button",{name:"Save development goal"}).click();
 await expect(workbench.getByRole("status")).toContainText("Development goal saved");
 await workbench.getByLabel("Progress note").fill("Assignment completion and attendance improved at the scheduled check-in.");
 await workbench.getByRole("button",{name:"Record progress"}).click();
 await expect(workbench.getByRole("status")).toContainText("goal moved to review");
 await workbench.getByLabel(/Weekly mentoring check-in/).check();
 await workbench.getByLabel(/Assignment planning review/).check();
 await workbench.getByLabel("Review outcome").fill("The agreed target was achieved and all follow-up actions were completed.");
 await workbench.getByRole("button",{name:"Close development goal"}).click();
 await expect(workbench.getByRole("status")).toContainText("Development goal closed");
});

test("teacher evaluation captures teacher response and preserves appeal",async({page})=>{
 await openWorkflows(page,"EDU-039");
 const workbench=page.locator(".performance-operations");
 await workbench.getByRole("button",{name:"Submit evaluation"}).click();
 await expect(workbench.getByRole("status")).toContainText("Evaluation submitted");
 await workbench.getByLabel("Teacher response").fill("I acknowledge the observation and will review the suggested lesson adjustments.");
 await workbench.getByRole("button",{name:"Record teacher response"}).click();
 await expect(workbench.getByRole("status")).toContainText("Teacher response recorded");
 await workbench.getByLabel("Appeal reason").fill("Request a second observation to consider the revised instructional approach.");
 await workbench.getByRole("button",{name:"Lodge appeal"}).click();
 await expect(workbench.getByRole("status")).toContainText("Evaluation appeal lodged");
});

test("physical education session requires inclusive safety readiness and reconciled attendance",async({page})=>{
 await openWorkflows(page,"EDU-040");
 const workbench=page.locator(".performance-operations");
 await workbench.getByRole("button",{name:"Validate session"}).click();
 await expect(workbench.getByRole("status")).toContainText("qualified coach");
 for(const label of ["Coach qualification checked","Venue and equipment inspection passed","First-aid support available","Emergency procedure briefed","Required accessibility/adaptive arrangements prepared"]){
  await workbench.getByLabel(label).check();
 }
 await workbench.getByRole("button",{name:"Validate session"}).click();
 await expect(workbench.getByRole("status")).toContainText("marked ready");
 await workbench.getByRole("button",{name:"Start session"}).click();
 await workbench.getByLabel("Actual attendance").fill("22");
 await workbench.getByRole("button",{name:"Complete session"}).click();
 await expect(workbench.getByRole("status")).toContainText("session completed");
});
