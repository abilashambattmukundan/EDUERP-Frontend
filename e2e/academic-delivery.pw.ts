import {test,expect,type Page} from "@playwright/test";

async function openWorkflows(page:Page,code:string){
 await page.goto("/"+code.toLowerCase());
 await page.getByRole("tab",{name:"Workflows"}).click();
}

test("attendance session requires explicit correction evidence and independent approval before locking",async({page})=>{
 await openWorkflows(page,"EDU-012");
 const workbench=page.locator(".academic-assessment");
 await workbench.getByRole("button",{name:"Open session register"}).click();
 await expect(workbench.getByRole("status")).toContainText("Attendance session opened");
 await workbench.getByLabel("Attendance status for Asha Nair").selectOption("Absent");
 await workbench.getByRole("button",{name:"Submit register"}).click();
 await expect(workbench.getByRole("status")).toContainText("Attendance submitted");
 await workbench.getByLabel("Correction student").selectOption("STU-2026-001");
 await workbench.getByLabel("Requested attendance status").selectOption("Present");
 await workbench.getByRole("button",{name:"Request correction"}).click();
 await expect(workbench.getByRole("status")).toContainText("reason, evidence reference and named reviewer");
 await workbench.getByLabel("Correction reason").fill("Class teacher confirmed learner attended the first session.");
 await workbench.getByLabel("Evidence reference").fill("ATT-EVID-26012");
 await workbench.getByLabel("Independent reviewer").fill("HOD-002");
 await workbench.getByRole("button",{name:"Request correction"}).click();
 await expect(workbench.getByRole("status")).toContainText("independent review");
 await workbench.getByLabel("Decision reason").fill("Attendance register checked against the signed class register.");
 await workbench.getByRole("button",{name:"Approve correction"}).click();
 await expect(workbench.getByRole("status")).toContainText("Correction approved");
 await expect(workbench.getByLabel("Attendance status for Asha Nair")).toHaveValue("Present");
 await workbench.getByRole("button",{name:"Submit register"}).click();
 await workbench.getByRole("button",{name:"Lock register"}).click();
 await expect(workbench.locator(".academic-state")).toContainText("Locked");
});

test("QR credential binds to a device and permits only one local redemption",async({page})=>{
 await openWorkflows(page,"EDU-013");
 const workbench=page.locator(".academic-assessment");
 await workbench.getByRole("button",{name:"Prepare credential"}).click();
 await expect(workbench.getByRole("status")).toContainText("no signed QR token");
 await expect(workbench.getByLabel("Credential reference")).not.toHaveValue("");
 await workbench.getByRole("button",{name:"Redeem once"}).click();
 await expect(workbench.locator(".academic-state")).toContainText("Redeemed");
 await expect(workbench.getByRole("button",{name:"Redeem once"})).toBeDisabled();
 await workbench.getByRole("button",{name:"Prepare replacement"}).click();
 await expect(workbench.locator(".academic-state")).toContainText("Not issued");
});

test("examination scheduling requires paper security and candidate accommodations readiness",async({page})=>{
 await openWorkflows(page,"EDU-014");
 const workbench=page.locator(".academic-assessment");
 await workbench.getByRole("button",{name:"Schedule examination"}).click();
 await expect(workbench.getByRole("status")).toContainText("secured paper reference and accommodations readiness");
 await workbench.getByLabel("Question paper access controlled").check();
 await workbench.getByLabel("Candidate accommodations and accessible room ready").check();
 await workbench.getByRole("button",{name:"Schedule examination"}).click();
 await expect(workbench.getByRole("status")).toContainText("Examination scheduled");
 await workbench.getByRole("button",{name:"Mark ready"}).click();
 await workbench.getByRole("button",{name:"Start exam"}).click();
 await workbench.getByRole("button",{name:"Complete exam"}).click();
 await expect(workbench.locator(".academic-state")).toContainText("Completed");
});

test("result workflow requires independent moderation, approval and publication evidence",async({page})=>{
 await openWorkflows(page,"EDU-015");
 const workbench=page.locator(".academic-assessment");
 await workbench.getByRole("button",{name:"Moderate marks"}).click();
 await expect(workbench.getByRole("status")).toContainText("different moderator");
 await workbench.getByLabel("Moderator ID").fill("HOD-002");
 await workbench.getByLabel("Moderation note").fill("Checked the submitted marks against the approved answer key and rubric.");
 await workbench.getByRole("button",{name:"Moderate marks"}).click();
 await expect(workbench.getByRole("status")).toContainText("Result moderated");

 await workbench.getByLabel("Approver ID").fill("EXAM-CTRL-01");
 await workbench.getByLabel("Approval note").fill("Moderation evidence checked and marks fall within the approved maximum.");
 await workbench.getByRole("button",{name:"Approve result"}).click();
 await expect(workbench.getByRole("status")).toContainText("Result approved");

 await workbench.getByLabel("Publisher ID").fill("REGISTRAR-02");
 await workbench.getByLabel("Publication note").fill("Approved results are ready for controlled publication.");
 await workbench.getByRole("button",{name:"Publish result"}).click();
 await expect(workbench.getByRole("status")).toContainText("marked published");

 await workbench.getByLabel("Revaluation reason").fill("Student has submitted a documented request for an independent answer-script review.");
 await workbench.getByRole("button",{name:"Request revaluation"}).click();
 await expect(workbench.getByRole("status")).toContainText("Revaluation opened");
 await expect(workbench.locator("tbody")).toContainText("Under revaluation");
});
