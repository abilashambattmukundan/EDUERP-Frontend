import {test,expect} from "@playwright/test";
import {DEMO_PASSWORD,demoAccounts} from "../src/domain/demoAccounts";

test("manual demo sign-in rejects invalid credentials and accepts a role account",async({page})=>{
 await page.goto("/login");
 await expect(page.getByRole("heading",{name:"Sign in to Forma"})).toBeVisible();
 await page.getByLabel("Email address").fill("unknown@demo.forma.edu");
 await page.getByRole("textbox",{name:"Password",exact:true}).fill("wrong-password");
 await page.getByRole("button",{name:/Continue to workspace/}).click();
 await expect(page.getByRole("status")).toContainText("couldn't match those demo credentials");

 const account=demoAccounts.find(item=>item.role==="student");
 if(!account)throw new Error("Student demo account is missing");
 await page.getByLabel("Email address").fill(account.email);
 await page.getByRole("textbox",{name:"Password",exact:true}).fill(DEMO_PASSWORD);
 await page.getByRole("button",{name:/Continue to workspace/}).click();
 await expect(page).toHaveURL(/\/student$/);
 await expect(page.locator(".profile-copy strong")).toHaveText(account.displayName);
});

test("password recovery is a local preview and does not claim to send email",async({page})=>{
 await page.goto("/login");
 await page.getByRole("button",{name:"Forgot password?"}).click();
 await expect(page.getByRole("heading",{name:"Password recovery"})).toBeVisible();
 await page.getByLabel("Email address").fill("student@demo.forma.edu");
 await page.getByRole("button",{name:"Preview recovery request"}).click();
 await expect(page.getByRole("status")).toContainText("No email has been sent");
});
