import {test,expect} from "@playwright/test";
test("sign-in validates credentials and presents MFA step",async({page})=>{
 await page.goto("/auth");
 await expect(page.getByRole("heading",{name:"Sign in to your workspace"})).toBeVisible();
 await page.getByRole("button",{name:/Continue/i}).click();
 await expect(page.getByRole("alert")).toContainText("Enter both email and password");
 await page.getByLabel("Institutional email").fill("demo@institution.edu");
 await page.locator('input[autocomplete="current-password"]').fill("demo-password");
 await page.getByRole("button",{name:/Continue/i}).click();
 await expect(page.getByRole("heading",{name:"Verify your sign-in"})).toBeVisible();
 await page.getByLabel("Six-digit verification code").fill("123456");
 await page.getByRole("button",{name:/Verify demo code/i}).click();
 await expect(page.locator(".auth-notice")).toContainText("Demo MFA step completed");
});
test("password recovery preview is accessible and clearly labelled",async({page})=>{
 await page.goto("/auth");
 await page.getByRole("button",{name:"Forgot password?"}).click();
 await expect(page.getByRole("heading",{name:"Reset your password"})).toBeVisible();
 await page.getByLabel("Institutional email").fill("demo@institution.edu");
 await page.getByRole("button",{name:/Continue/i}).click();
 await expect(page.getByRole("heading",{name:"Check your inbox"})).toBeVisible();
 await expect(page.getByText(/has not sent an email/i)).toBeVisible();
});
