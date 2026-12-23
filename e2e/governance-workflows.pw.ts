import {test,expect,type Page} from "@playwright/test";

async function openWorkflows(page:Page,code:string){
 await page.goto("/"+code.toLowerCase());
 await page.getByRole("tab",{name:"Workflows"}).click();
}

test("document governance controls versioning, scoped access, legal hold and signing evidence",async({page})=>{
 await openWorkflows(page,"EDU-024");
 const workbench=page.locator(".document-governance");
 await workbench.getByLabel("Change reason").fill("Update the employment agreement schedule and retention metadata.");
 await workbench.getByLabel("Independent reviewer").fill("Records Manager");
 await workbench.getByRole("button",{name:"Approve next version"}).click();
 await expect(workbench.locator("tbody")).toContainText("1.1");

 await workbench.getByLabel("Role / reviewer group").fill("auditor");
 await workbench.getByLabel("Purpose").fill("Review under the approved annual compliance audit.");
 await workbench.getByLabel("Access reviewer").fill("Institution Admin");
 await workbench.getByRole("button",{name:"Grant scoped access"}).click();
 await expect(workbench.getByRole("status")).toContainText("no backend permission was changed");
 await expect(workbench.locator(".document-chip-list")).toContainText("auditor");

 await workbench.getByLabel("Hold / release reason").fill("Preserve records for a formal employment dispute review.");
 await workbench.getByLabel("Legal reviewer").fill("Legal Officer");
 await workbench.getByRole("button",{name:"Place legal hold"}).click();
 await expect(workbench.locator(".document-state")).toContainText("Legal hold");
 await expect(workbench.getByRole("button",{name:"Approve next version"})).toBeDisabled();

 await workbench.getByLabel("Hold / release reason").fill("The formal review is completed and the preservation instruction is released.");
 await workbench.getByRole("button",{name:"Release legal hold"}).click();
 await expect(workbench.getByRole("status")).toContainText("Legal hold released");

 await workbench.getByRole("button",{name:"Request signature"}).click();
 await expect(workbench.getByRole("status")).toContainText("Signature request prepared locally");
 await workbench.getByRole("button",{name:"Mark signed"}).click();
 await expect(workbench.locator("tbody")).toContainText("Signed");
});

test("approval delegation rejects requester self-delegation while preserving independent approval",async({page})=>{
 await openWorkflows(page,"EDU-025");
 const workbench=page.locator(".governance-approval");
 await workbench.getByLabel("Delegate").fill("Vice Principal");
 await workbench.getByLabel("Delegation reason").fill("Primary approver unavailable during the planned review window.");
 await workbench.getByRole("button",{name:"Record delegation"}).click();
 await expect(workbench.getByRole("status")).toContainText("no permission was granted");
 await workbench.getByPlaceholder("Reason and policy reference required").fill("Evidence and policy were reviewed; the concession meets the approved criteria.");
 await workbench.getByRole("button",{name:"Approve"}).click();
 await expect(workbench.getByRole("status")).toContainText("Approval marked approved locally");
 await expect(workbench.locator(".ops-history")).toContainText("Approved: Evidence and policy");
 await workbench.getByLabel("Approval request").selectOption("APR-3002");
 await workbench.getByLabel("Delegate").fill("hod");
 await workbench.getByLabel("Delegation reason").fill("Temporary cover while the requester is unavailable.");
 await workbench.getByRole("button",{name:"Record delegation"}).click();
 await expect(workbench.getByRole("status")).toContainText("different named delegate");
 await workbench.getByPlaceholder("Reason and policy reference required").fill("Review confirms this request is ready for an independent decision.");
 await workbench.getByRole("button",{name:"Approve"}).click();
 await expect(workbench.getByRole("status")).toContainText("Approval marked approved locally");
});
