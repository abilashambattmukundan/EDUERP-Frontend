import {test,expect} from "@playwright/test";
import type {Page} from "@playwright/test";

async function openWorkflows(page:Page,code:string){
 await page.goto("/"+code.toLowerCase());
 await page.getByRole("tab",{name:"Workflows"}).click();
}

test("employee onboarding requires all verified evidence, offer acceptance and HR approval",async({page})=>{
 await openWorkflows(page,"EDU-008");
 const workbench=page.locator(".employee-operations");
 await workbench.getByLabel("Candidate name").fill("Nandita Rao");
 await workbench.getByLabel("Work email").fill("nandita.rao@example.test");
 await workbench.locator(".employee-card").first().getByLabel("Department").fill("Computer Science");
 await workbench.locator(".employee-card").first().getByLabel("Designation").fill("Lecturer");
 await workbench.locator(".employee-card").first().getByLabel("Joining date").fill("2027-01-05");
 await workbench.getByRole("button",{name:"Add candidate"}).click();
 await expect(workbench.getByRole("status")).toContainText("added to the candidate register");

 for(const label of ["Identity proof","Qualification records","Background verification","Signed offer","Emergency contact"]){
  await workbench.getByLabel(label).fill("HR-EVIDENCE-"+label.toUpperCase().replace(/[^A-Z]/g,"-"));
  const row=workbench.locator(".employee-evidence-row").filter({hasText:label});
  await row.getByRole("checkbox",{name:"Verified"}).check();
 }
 await workbench.getByLabel("Signed employment offer accepted").check();
 await workbench.getByRole("button",{name:"Submit onboarding"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted to HR review");
 await workbench.getByLabel("HR reviewer").fill("HR Manager A");
 await workbench.getByLabel("Decision reason").fill("Identity, qualifications, background and signed offer are verified.");
 await workbench.getByRole("button",{name:"Approve onboarding"}).click();
 await expect(workbench.getByRole("status")).toContainText("Employee onboarding approved locally");
 await workbench.getByRole("button",{name:"Activate employment"}).click();
 await expect(workbench.locator(".employee-state")).toContainText("Active");

 await workbench.getByLabel("Reason",{exact:true}).fill("Employee resignation submitted with contractual notice period.");
 await workbench.getByLabel("Finance settlement reviewed").check();
 await workbench.getByLabel("Institution assets returned").check();
 await workbench.getByLabel("Access revocation prepared").check();
 await workbench.getByRole("button",{name:"Submit separation"}).click();
 await expect(workbench.getByRole("status")).toContainText("Separation submitted");
 await workbench.getByLabel("HR reviewer").fill("HR Manager B");
 await workbench.getByLabel("Decision reason").fill("Exit clearances reviewed and notice requirements satisfied.");
 await workbench.getByRole("button",{name:"Approve separation"}).click();
 await expect(workbench.locator(".employee-state")).toContainText("Separated");
});

test("HR leave request follows manager and HR approval before closure",async({page})=>{
 await openWorkflows(page,"EDU-009");
 const workbench=page.locator(".employee-operations");
 await workbench.getByLabel("Employee").selectOption("EMP-2026-012");
 await workbench.getByLabel("Request type").selectOption("Leave");
 await workbench.getByLabel("Reason",{exact:true}).fill("Annual leave for a family event and travel.");
 await workbench.getByRole("button",{name:"Submit employee request"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted for manager review");
 await workbench.getByLabel("Manager reviewer").fill("Department Manager");
 await workbench.getByLabel("Manager decision reason").fill("Leave dates checked against the department roster.");
 await workbench.getByRole("button",{name:"Manager approve"}).click();
 await expect(workbench.getByRole("status")).toContainText("HR review is now required");
 await workbench.getByLabel("HR reviewer").fill("HR Operations");
 await workbench.getByLabel("HR decision reason").fill("Leave balance and policy eligibility have been checked.");
 await workbench.getByRole("button",{name:"HR approve"}).click();
 await expect(workbench.getByRole("status")).toContainText("HR request approved locally");
 await workbench.getByRole("button",{name:"Close approved request"}).click();
 await expect(workbench.getByRole("status")).toContainText("HR request closed");
 await expect(workbench.locator(".employee-balance")).toContainText("15 days");
});

test("attendance correction request requires an evidence reference before manager review",async({page})=>{
 await openWorkflows(page,"EDU-009");
 const workbench=page.locator(".employee-operations");
 await workbench.getByLabel("Request type").selectOption("Attendance correction");
 await workbench.getByLabel("Reason",{exact:true}).fill("Correct approved attendance exception for the previous workday.");
 await workbench.getByRole("button",{name:"Submit employee request"}).click();
 await expect(workbench.getByRole("status")).toContainText("evidence reference");
 await workbench.getByLabel("Evidence reference").fill("ATT-CORR-2026-018");
 await workbench.getByRole("button",{name:"Submit employee request"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted for manager review");
});
