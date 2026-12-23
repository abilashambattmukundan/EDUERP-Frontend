import {test,expect} from "@playwright/test";

async function openWorkflows(page:any,code:string){
 await page.goto("/"+code.toLowerCase());
 await page.getByRole("tab",{name:"Workflows"}).click();
}

test("sports competition enforces athlete eligibility, guardian consent and result closure",async({page})=>{
 await openWorkflows(page,"EDU-041");
 const workbench=page.locator(".visits-operations");
 await workbench.getByLabel("Safety clearance").selectOption("Passed");
 await workbench.getByRole("button",{name:"Publish competition & open registration"}).click();
 await expect(workbench.getByRole("status")).toContainText("consent for every athlete");
 await workbench.getByLabel("Consent for Rohan Das").check();
 await workbench.getByRole("button",{name:"Publish competition & open registration"}).click();
 await expect(workbench.getByRole("status")).toContainText("Competition published");
 await workbench.getByRole("button",{name:"Prepare fixture"}).click();
 await expect(workbench.getByRole("status")).toContainText("Fixture prepared");
 await workbench.getByLabel("Final score").fill("3-1");
 await workbench.getByRole("button",{name:"Record final result"}).click();
 await expect(workbench.getByRole("status")).toContainText("Competition result recorded");
 await expect(workbench.getByText("Completed",{exact:true})).toBeVisible();
});

test("educational visit requires per-student consent, risk review and attendance before closure",async({page})=>{
 await openWorkflows(page,"EDU-042");
 const workbench=page.locator(".visits-operations");
 for(const label of ["Transport plan verified","Venue safety reviewed","Staff supervision ratio checked","First-aid arrangement confirmed","Emergency procedure briefed"]){
  await workbench.getByLabel(label).check();
 }
 await workbench.getByLabel("Guardian consent for Asha Nair").check();
 await workbench.getByLabel("Guardian consent for Rohan Das").check();
 await workbench.getByRole("button",{name:"Submit visit for approval"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted for safeguarding");
 await workbench.getByLabel("Visit reviewer").fill("Safeguarding Officer");
 await workbench.getByLabel("Approval rationale").fill("Risk assessment, transport and participant consent were checked.");
 await workbench.getByRole("button",{name:"Approve visit"}).click();
 await expect(workbench.getByRole("status")).toContainText("Visit approved");
 await workbench.getByLabel("Attendance for Asha Nair").selectOption("Present");
 await workbench.getByLabel("Attendance for Rohan Das").selectOption("Present");
 await workbench.getByLabel("Visit outcome").fill("Students completed the guided science activities and submitted their reflection notes.");
 await workbench.getByRole("button",{name:"Complete visit"}).click();
 await expect(workbench.getByRole("status")).toContainText("Visit completion recorded");
});

test("industry visit requires partner, insurance and site induction checks",async({page})=>{
 await openWorkflows(page,"EDU-043");
 const workbench=page.locator(".visits-operations");
 await workbench.getByRole("button",{name:"Validate partner readiness"}).click();
 await expect(workbench.getByRole("status")).toContainText("Partner due diligence");
 await workbench.getByLabel("Partner verified").selectOption("Yes");
 await workbench.getByLabel("Insurance evidence verified").selectOption("Yes");
 await workbench.getByLabel("Site induction ready").selectOption("Yes");
 await workbench.getByRole("button",{name:"Validate partner readiness"}).click();
 await expect(workbench.getByRole("status")).toContainText("awaiting approval");
 await workbench.getByLabel("Visit reviewer").fill("Industry Coordinator");
 await workbench.getByRole("button",{name:"Confirm visit"}).click();
 await expect(workbench.getByRole("status")).toContainText("Industry visit confirmed");
 await workbench.getByLabel("Learning outcome / feedback").fill("Participants observed quality-control checkpoints and completed the partner reflection exercise.");
 await workbench.getByRole("button",{name:"Complete & record outcome"}).click();
 await expect(workbench.getByRole("status")).toContainText("Industry engagement outcome recorded");
});

test("student support plan requires consent, tracked follow-ups and a recorded outcome",async({page})=>{
 await openWorkflows(page,"EDU-044");
 const workbench=page.locator(".visits-operations");
 await workbench.getByRole("button",{name:"Activate support plan"}).click();
 await expect(workbench.getByRole("status")).toContainText("consent");
 await workbench.getByLabel("Guardian / student consent").selectOption("Yes");
 await workbench.getByRole("button",{name:"Activate support plan"}).click();
 await expect(workbench.getByRole("status")).toContainText("Support plan activated");
 await workbench.getByLabel("Progress note").fill("Student attended the mentoring check-in and submitted the pending assignment.");
 await workbench.getByRole("button",{name:"Record progress"}).click();
 await expect(workbench.getByRole("status")).toContainText("Progress update recorded");
 await workbench.getByLabel("Mentor check-in · SUPPORT-03 · due "+workbench.locator("label").first()).count().catch(()=>0);
 await workbench.getByLabel("Outcome / closure summary").fill("Attendance improved and all assigned academic follow-ups were completed.");
 await workbench.getByRole("button",{name:"Close support plan"}).click();
 await expect(workbench.getByRole("status")).toContainText("Complete or reassign outstanding follow-up tasks");
 await workbench.getByLabel(/Mentor check-in/).check();
 await workbench.getByLabel(/Assignment completion review/).check();
 await workbench.getByRole("button",{name:"Close support plan"}).click();
 await expect(workbench.getByRole("status")).toContainText("Support plan closed");
});
