import {test,expect,type Page} from "@playwright/test";

async function openWorkflows(page:Page,code:string){
 await page.goto("/"+code.toLowerCase());
 await page.getByRole("tab",{name:"Workflows"}).click();
}

test("assignment publishing validates weighted rubric and supports evaluation and revision",async({page})=>{
 await openWorkflows(page,"EDU-016");
 const workbench=page.locator(".learning-operations");
 await workbench.getByRole("button",{name:"Publish assignment"}).click();
 await expect(workbench.getByRole("status")).toContainText("published in local preview");
 await workbench.getByLabel("Submission").selectOption("SUB-101");
 await workbench.getByLabel("Evaluation score").fill("18");
 await workbench.getByLabel("Feedback").fill("Strong method and explanation. Check the last arithmetic step.");
 await workbench.getByRole("button",{name:"Save evaluation"}).click();
 await expect(workbench.getByRole("status")).toContainText("Evaluation saved");
 await workbench.getByLabel("Revision request").fill("Recheck the arithmetic in the final step and resubmit the corrected working.");
 await workbench.getByRole("button",{name:"Request revision"}).click();
 await expect(workbench.getByRole("status")).toContainText("Revision requested");
 await expect(workbench.locator("tbody")).toContainText("Revision requested");
});

test("laboratory readiness requires all safety checks and equipment must be returned before closure",async({page})=>{
 await openWorkflows(page,"EDU-017");
 const workbench=page.locator(".learning-operations");
 await workbench.getByRole("button",{name:"Validate lab readiness"}).click();
 await expect(workbench.getByRole("status")).toContainText("all five safety checks");
 for(const label of ["PPE and student briefing checked","Equipment calibration and inspection checked","Chemical handling / SDS controls checked","First-aid and eyewash available","Emergency and evacuation plan briefed"]){
  await workbench.getByLabel(label).check();
 }
 await workbench.getByRole("button",{name:"Validate lab readiness"}).click();
 await expect(workbench.getByRole("status")).toContainText("Lab session marked ready");
 await workbench.getByRole("button",{name:"Start session"}).click();
 await workbench.getByLabel("Equipment quantity").fill("2");
 await workbench.getByRole("button",{name:"Issue equipment"}).click();
 await expect(workbench.getByRole("status")).toContainText("Equipment issued");
 await workbench.getByRole("button",{name:"Complete practical session"}).click();
 await expect(workbench.getByRole("status")).toContainText("Return or reconcile all equipment");
 await workbench.getByRole("button",{name:"Record return"}).click();
 await workbench.getByRole("button",{name:"Complete practical session"}).click();
 await expect(workbench.locator(".learning-state")).toContainText("Completed");
});

test("inventory receipts require approval and stock issues require independent manager decision",async({page})=>{
 await openWorkflows(page,"EDU-018");
 const workbench=page.locator(".learning-operations");
 await workbench.getByRole("button",{name:"Submit goods receipt"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted for approval");
 await workbench.getByLabel("Independent manager").fill("Stores Manager A");
 await workbench.getByLabel("Decision reason").fill("Purchase order and quantity match the supplier delivery documents.");
 await workbench.getByRole("button",{name:"Approve receipt"}).click();
 await expect(workbench.getByRole("status")).toContainText("Goods receipt approved");
 await workbench.getByLabel("Delivery note").fill("DN-26041");
 await workbench.getByRole("button",{name:"Post received quantity"}).click();
 await expect(workbench.getByRole("status")).toContainText("Goods receipt recorded");

 await workbench.getByLabel("Issue quantity").fill("3");
 await workbench.getByLabel("Purpose / reason").fill("Issue reagent kits for the scheduled chemistry practical.");
 await workbench.getByRole("button",{name:"Submit stock issue"}).click();
 await expect(workbench.getByRole("status")).toContainText("submitted for manager review");
 await workbench.getByLabel("Independent manager").fill("Stores Manager B");
 await workbench.getByLabel("Decision reason").fill("Department request and available stock have been verified.");
 await workbench.getByRole("button",{name:"Approve stock issue"}).click();
 await expect(workbench.getByRole("status")).toContainText("Stock issue approved");
 await workbench.getByRole("button",{name:"Issue approved stock"}).click();
 await expect(workbench.getByRole("status")).toContainText("Stock issue recorded");
 await expect(workbench.locator("tbody")).toContainText("33 Box");
});
