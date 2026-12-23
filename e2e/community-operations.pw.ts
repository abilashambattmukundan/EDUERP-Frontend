import {test,expect} from "@playwright/test";
import type {Page} from "@playwright/test";

async function openWorkflows(page:Page,code:string){
 await page.goto("/"+code.toLowerCase());
 await page.getByRole("tab",{name:"Workflows"}).click();
}

test("academic calendar event requires review and records a publish decision",async({page})=>{
 await openWorkflows(page,"EDU-026");
 const workbench=page.locator(".community-operations");
 await workbench.getByRole("button",{name:"Submit event for review"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted for approval locally");
 await workbench.getByLabel("Calendar reviewer").fill("Academic Registrar");
 await workbench.getByLabel("Approval rationale").fill("Venue, date range and cohort audience have been reviewed.");
 await workbench.getByRole("button",{name:"Approve & publish"}).click();
 await expect(workbench.getByRole("status")).toContainText("Event published in local preview");
 await expect(workbench.locator("tbody")).toContainText("Term 2 parent conference");
 await expect(workbench.locator(".community-history")).toContainText("Published by Academic Registrar");
});

test("student transfer requires four clearances and independent review before application",async({page})=>{
 await openWorkflows(page,"EDU-027");
 const workbench=page.locator(".community-operations");
 await workbench.getByRole("button",{name:"Submit transfer for review"}).click();
 await expect(workbench.getByRole("status")).toContainText("all four clearance checks");
 await workbench.getByLabel("Fee clearance").check();
 await workbench.getByLabel("Library clearance").check();
 await workbench.getByLabel("Guardian consent").check();
 await workbench.getByLabel("Academic equivalence mapped").check();
 await workbench.getByRole("button",{name:"Submit transfer for review"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted for independent review");
 await workbench.getByLabel("Independent reviewer").fill("Registrar C");
 await workbench.getByLabel("Decision rationale").fill("Clearances and receiving campus mapping have been verified.");
 await workbench.getByRole("button",{name:"Approve transfer"}).click();
 await expect(workbench.getByRole("status")).toContainText("approved locally");
 await workbench.getByRole("button",{name:"Apply approved transfer"}).click();
 await expect(workbench.getByRole("status")).toContainText("Transfer applied in local preview");
 await expect(workbench.locator(".community-history")).toContainText("Student transfer applied");
});

test("alumni outreach and mentoring require separate consent and support withdrawal",async({page})=>{
 await openWorkflows(page,"EDU-028");
 const workbench=page.locator(".community-operations");
 await workbench.getByRole("button",{name:"Save consent-backed profile"}).click();
 await expect(workbench.getByRole("status")).toContainText("valid name, email");
 await workbench.getByLabel("Consent to alumni communications").check();
 await workbench.getByLabel("Consent to mentoring participation").check();
 await workbench.getByRole("button",{name:"Save consent-backed profile"}).click();
 await expect(workbench.getByRole("status")).toContainText("profile updated");
 await workbench.getByRole("button",{name:"Record mentoring interest"}).click();
 await expect(workbench.getByRole("status")).toContainText("Mentoring interest recorded");
 await workbench.getByRole("button",{name:"Withdraw consent"}).click();
 await expect(workbench.getByText("Opted out",{exact:true})).toBeVisible();
});

test("grievance resolution requires evidence, reviewer and supports a documented appeal",async({page})=>{
 await openWorkflows(page,"EDU-029");
 const workbench=page.locator(".community-operations");
 await workbench.getByLabel("Investigation / outcome note").fill("Initial triage note: transport inspection records and student statements require review.");
 await workbench.getByRole("button",{name:"Start investigation"}).click();
 await expect(workbench.getByRole("status")).toContainText("moved to restricted investigation");
 await workbench.getByLabel("Evidence title").fill("Transport inspection report");
 await workbench.getByLabel("Evidence reference").fill("EV-GRV-26014");
 await workbench.getByRole("button",{name:"Add evidence metadata"}).click();
 await workbench.getByLabel("Independent reviewer").fill("Compliance Officer B");
 await workbench.getByRole("button",{name:"Resolve case"}).click();
 await expect(workbench.getByRole("status")).toContainText("Case resolved");
 await workbench.getByLabel("Appeal reason").fill("The complainant requests a second review of the corrective action.");
 await workbench.getByRole("button",{name:"Lodge appeal"}).click();
 await expect(workbench.getByRole("status")).toContainText("Appeal lodged");
 await workbench.getByRole("button",{name:"Close appeal"}).click();
 await expect(workbench.getByRole("status")).toContainText("Appeal closed");
});

test("library circulation tracks issue, renewal and overdue fine calculation",async({page})=>{
 await openWorkflows(page,"EDU-030");
 const workbench=page.locator(".community-operations");
 await workbench.getByRole("button",{name:"Issue book"}).click();
 await expect(workbench.getByRole("status")).toContainText("Book issued");
 await expect(workbench.getByLabel("Available copies")).toHaveValue("2");
 await workbench.getByRole("button",{name:"Renew loan"}).click();
 await expect(workbench.getByLabel("Renewals")).toHaveValue("1/2");
 const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
 const due=yesterday.getFullYear()+"-"+String(yesterday.getMonth()+1).padStart(2,"0")+"-"+String(yesterday.getDate()).padStart(2,"0");
 await workbench.getByLabel("Due date").fill(due);
 await workbench.getByRole("button",{name:"Record return"}).click();
 await expect(workbench.getByRole("status")).toContainText("Book returned locally");
 await expect(workbench.locator(".community-warning")).toContainText("Indicative overdue fine");
 await expect(workbench.getByLabel("Available copies")).toHaveValue("3");
});
