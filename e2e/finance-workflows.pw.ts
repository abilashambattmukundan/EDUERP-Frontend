import {test,expect} from "@playwright/test";
import {modules} from "../src/data/modules";

const fees=modules.find(module=>module.code==="EDU-019");
const payroll=modules.find(module=>module.code==="EDU-020");

test("fee workflow validates invoice allocation, refund limits and settlement matching",async({page})=>{
 if(!fees)throw new Error("Fees module fixture is missing");
 await page.goto("/"+fees.id);
 await page.getByRole("tab",{name:"Workflows"}).click();
 const workbench=page.locator(".finance-operations");
 await expect(workbench.getByRole("heading",{name:"Fee plans, invoices & payment controls"})).toBeVisible();

 await workbench.getByRole("button",{name:"Prepare invoice draft"}).click();
 await expect(workbench.getByRole("status")).toContainText("Invoice draft created locally");
 const invoiceRow=workbench.locator("tbody tr").filter({hasText:"INV-DRAFT-5"});
 await expect(invoiceRow).toContainText("Draft");
 await invoiceRow.getByRole("button",{name:"Review / post"}).click();
 await expect(invoiceRow).toContainText("Posted");

 const studentSelectors=workbench.getByLabel("Student");
 await studentSelectors.nth(1).selectOption({label:"STU-1002 · Rohan"});
 await expect(workbench.getByLabel("Invoice")).toHaveValue("INV-1002");
 await workbench.getByRole("button",{name:"Prepare allocation draft"}).click();
 const paymentRow=workbench.locator("tbody tr").filter({hasText:"PAY-DRAFT-6"});
 await expect(paymentRow).toContainText("Draft");
 await paymentRow.getByRole("button",{name:"Review / post"}).click();
 await expect(paymentRow).toContainText("Posted");

 await workbench.getByRole("button",{name:"Prepare refund draft"}).click();
 const refundRow=workbench.locator("tbody tr").filter({hasText:"REF-DRAFT-7"});
 await expect(refundRow).toContainText("Draft");
 await refundRow.getByRole("button",{name:"Review / post"}).click();
 await expect(refundRow).toContainText("Posted");

 await workbench.getByRole("button",{name:"Compare reference and amount"}).click();
 const reconciledPayment=workbench.locator("tbody tr").filter({hasText:"PAY-8850"});
 await expect(reconciledPayment).toContainText("Reconciled");
 await expect(workbench.getByRole("status")).toContainText("Exact reference and amount matched");
});

test("payroll workflow creates, reviews and exports a clearly labelled calculation register",async({page})=>{
 if(!payroll)throw new Error("Payroll module fixture is missing");
 await page.goto("/"+payroll.id);
 await page.getByRole("tab",{name:"Workflows"}).click();
 const workbench=page.locator(".finance-operations");
 await expect(workbench.getByRole("heading",{name:"Payroll calculation & review batch"})).toBeVisible();
 await workbench.getByRole("button",{name:"Add calculation to review batch"}).click();
 const row=workbench.locator("tbody tr").filter({hasText:"EMP-0103"});
 await expect(row).toContainText("Draft");
 await row.getByRole("button",{name:"Mark reviewed"}).click();
 await expect(row).toContainText("Reviewed");
 await expect(workbench.getByRole("status")).toContainText("marked reviewed locally");

 const [download]=await Promise.all([
  page.waitForEvent("download"),
  workbench.getByRole("button",{name:"Export review CSV"}).click()
 ]);
 expect(download.suggestedFilename()).toBe("education-erp-payroll-review-register.csv");
 await expect(workbench.getByRole("status")).toContainText("not a bank instruction");
});
