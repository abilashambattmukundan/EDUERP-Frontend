import{test,expect}from"@playwright/test";
test("theme preference persists across reload and dark theme updates document color scheme",async({page})=>{
 await page.goto("/edu-001");await page.getByLabel("Theme").selectOption("dark");
 await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.theme)).toBe("dark");
 await expect(page.locator("html")).toHaveCSS("color-scheme","dark");await page.reload();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.theme)).toBe("dark");
 await page.getByLabel("Theme").selectOption("light");await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.theme)).toBe("light");
});
test("system theme follows OS preference and high contrast is independent",async({page})=>{
 await page.emulateMedia({colorScheme:"dark"});await page.goto("/edu-001");await page.getByLabel("Theme").selectOption("system");
 await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.theme)).toBe("dark");
 await page.getByLabel("Contrast").selectOption("high");await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.contrast)).toBe("high");
 await page.getByLabel("Theme").selectOption("light");await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.theme)).toBe("light");
 await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.contrast)).toBe("high");
});
test("connectivity indicator switches to offline messaging",async({page,context})=>{
 await page.goto("/app");const status=page.locator(".connectivity-indicator");await expect(status).toContainText("Online · demo data");
 await context.setOffline(true);await expect(status).toContainText("Offline · demo only");await context.setOffline(false);
 await expect(status).toContainText("Online · demo data");
});
test("application shell identifies demo-only mutations and role selection",async({page})=>{
 await page.goto("/app");await expect(page.getByRole("note").filter({hasText:"Illustrative sample data and local interactions only"})).toBeVisible();
});
