import {test,expect,type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function openWorkflows(page:Page){
 const tab=page.getByRole("tab",{name:"Workflows",exact:true});
 await tab.click();
 await expect(tab).toHaveAttribute("aria-selected","true");
}

test("portal switcher supports arrow keys, Home, End, Escape and focus restoration",async({page})=>{
 await page.goto("/edu-001");
 const trigger=page.getByRole("button",{name:/DEMO PORTAL/});
 await trigger.focus();
 await page.keyboard.press("ArrowDown");
 const menu=page.getByRole("menu",{name:"Choose demo portal"});
 await expect(menu).toBeVisible();
 const items=menu.getByRole("menuitemradio");
 await expect(items.first()).toBeFocused();
 await page.keyboard.press("ArrowDown");
 await expect(items.nth(1)).toBeFocused();
 await page.keyboard.press("End");
 await expect(items.last()).toBeFocused();
 await page.keyboard.press("Home");
 await expect(items.first()).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(menu).toHaveCount(0);
 await expect(trigger).toBeFocused();
});

test("portal switcher can change roles using the keyboard",async({page})=>{
 await page.goto("/edu-001");
 const trigger=page.getByRole("button",{name:/DEMO PORTAL/});
 await trigger.focus();
 await page.keyboard.press("ArrowDown");
 const menu=page.getByRole("menu",{name:"Choose demo portal"});
 const student=menu.getByRole("menuitemradio",{name:"Student"});
 await student.focus();
 await page.keyboard.press("Enter");
 await expect(menu).toHaveCount(0);
 await expect(page).toHaveURL(/\/student$/);
 await expect(page.getByRole("button",{name:/DEMO PORTAL.*Student/})).toBeFocused();
});


test("command palette traps keyboard focus, closes on Escape and restores its trigger",async({page})=>{
 await page.goto("/edu-001");
 const trigger=page.getByRole("button",{name:/Search anything/});
 await trigger.focus();
 await page.keyboard.press("Control+k");
 const dialog=page.getByRole("dialog",{name:"Search workspaces"});
 await expect(dialog).toBeVisible();
 const search=dialog.getByRole("textbox",{name:"Search available workspaces"});
 await expect(search).toBeFocused();
 await page.keyboard.press("Shift+Tab");
 await expect(dialog.getByRole("button").last()).toBeFocused();
 await page.keyboard.press("Tab");
 await expect(search).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(dialog).toHaveCount(0);
 await expect(trigger).toBeFocused();
});

test("notification drawer traps keyboard focus, closes on Escape and restores its trigger",async({page})=>{
 await page.goto("/edu-001");
 const trigger=page.getByRole("button",{name:"Notifications"});
 await trigger.click();
 const dialog=page.getByRole("dialog",{name:"Notifications"});
 await expect(dialog).toBeVisible();
 const close=dialog.getByRole("button",{name:"Close notifications"});
 await expect(close).toBeFocused();
 await page.keyboard.press("Shift+Tab");
 await expect(dialog.getByRole("button",{name:/Open notification settings/})).toBeFocused();
 await page.keyboard.press("Tab");
 await expect(close).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(dialog).toHaveCount(0);
 await expect(trigger).toBeFocused();
});


test("identity workbench supports MFA setup and local session revocation",async({page})=>{
 await page.goto("/edu-003");
 await openWorkflows(page);
 await expect(page.getByRole("heading",{name:/Identity invitation & account lifecycle/i})).toBeVisible();
 await page.getByLabel("MFA method").selectOption("Security key");
 await page.getByRole("button",{name:"Prepare enrolment"}).click();
 await expect(page.getByRole("status")).toContainText("Security key enrolment prepared");
 await page.getByRole("button",{name:"Mark verified"}).click();
 await expect(page.getByRole("status")).toContainText("MFA marked verified");
 const firstSession=page.locator(".identity-session-list article").first();
 await firstSession.getByRole("button",{name:"Revoke"}).click();
 await expect(firstSession).toContainText("Revoked");
 await expect(page.getByRole("status")).toContainText("no real session was terminated");
});

test("investigation screen supports evidence metadata, review and case activity",async({page})=>{
 await page.goto("/edu-029");
 await openWorkflows(page);
 await expect(page.getByRole("heading",{name:/Investigation evidence & case history/i})).toBeVisible();
 await page.getByLabel("Evidence title").fill("Interview summary");
 await page.getByLabel("Reference / handling note").fill("REF-INTERVIEW-001 · stored in test fixture");
 await page.getByRole("button",{name:"Add evidence metadata"}).click();
 await expect(page.getByRole("status")).toContainText("no file uploaded");
 const evidence=page.locator(".ops-evidence-list article").filter({hasText:"Interview summary"});
 await expect(evidence).toBeVisible();
 await evidence.getByRole("button",{name:"Mark reviewed"}).click();
 await expect(evidence).toContainText("Reviewed");
 await page.getByLabel("Activity note").fill("Reviewed interview reference with case owner.");
 await page.getByRole("button",{name:"Add activity note"}).click();
 await expect(page.locator(".ops-history")).toContainText("Reviewed interview reference with case owner.");
});

test("approval screen supports delegation and reasoned decisions",async({page})=>{
 await page.goto("/edu-025");
 await openWorkflows(page);
 await expect(page.getByRole("heading",{name:/Approval routing & delegation/i})).toBeVisible();
 await page.getByLabel("Delegate").fill("Vice Principal");
 await page.getByRole("button",{name:"Record delegation"}).click();
 await expect(page.getByRole("status")).toContainText("no permission was granted");
 await page.locator(".ops-control").getByPlaceholder("Reason and policy reference required").fill("Reviewed eligibility and supporting policy reference POL-2026-01.");
 await page.locator(".ops-control").getByRole("button",{name:"Approve",exact:true}).click();
 await expect(page.getByRole("status")).toContainText("Approval marked approved locally");
 await expect(page.locator(".ops-history")).toContainText("Approved: Reviewed eligibility");
});

test("report screen validates period, previews configuration and exports CSV settings",async({page})=>{
 await page.goto("/edu-035");
 await openWorkflows(page);
 await expect(page.getByRole("heading",{name:/Report preview & schedule/i})).toBeVisible();
 await page.locator(".ops-control").getByLabel("From").fill("2026-12-01");
 await page.locator(".ops-control").getByLabel("To").fill("2026-12-22");
 await page.locator(".ops-control").getByLabel("Output format").selectOption("CSV");
 await page.locator(".ops-control").getByLabel("Schedule").selectOption("Monthly");
 await page.getByRole("button",{name:"Build report preview"}).click();
 await expect(page.getByText(/configuration validated locally/i)).toBeVisible();
 await expect(page.locator(".ops-report-preview")).toContainText("Monthly");
 const download=page.waitForEvent("download");
 await page.getByRole("button",{name:"Export configuration CSV"}).click();
 expect((await download).suggestedFilename()).toBe("report-configuration.csv");
});

test("identity, investigation, approval and report workbenches have no serious WCAG A/AA violations",async({page})=>{
 for(const route of ["/edu-003","/edu-029","/edu-025","/edu-035"]){
  await page.goto(route);
  await openWorkflows(page);
  const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
  expect(results.violations.map(item=>({id:item.id,impact:item.impact,targets:item.nodes.map(node=>node.target)})),route+" WCAG A/AA violations").toEqual([]);
 }
});

test("approval requires a reason and supports a reasoned rejection",async({page})=>{
 await page.goto("/edu-025");
 const control=page.locator(".ops-control");
 await expect(control.getByRole("heading",{name:/Approval routing & delegation/i})).toBeVisible();
 await control.getByRole("button",{name:"Reject",exact:true}).click();
 await expect(control.getByRole("status")).toContainText("Decision reason is required");
 await control.getByPlaceholder("Reason and policy reference required").fill("Rejected after reviewing the eligibility policy and missing evidence.");
 await control.getByRole("button",{name:"Reject",exact:true}).click();
 await expect(control.getByRole("status")).toContainText("Approval marked rejected locally");
 await expect(control.locator(".ops-history")).toContainText("Rejected: Rejected after reviewing");
});


test("module sections provide progressive disclosure and module report CSV exports",async({page})=>{
 await page.goto("/edu-001");
 const sectionTabs=page.getByRole("tablist",{name:"Institution Management sections"});
 const overview=sectionTabs.getByRole("tab",{name:"Overview"});
 const workflows=sectionTabs.getByRole("tab",{name:"Workflows"});
 await overview.focus();
 await page.keyboard.press("ArrowRight");
 await expect(workflows).toBeFocused();
 await expect(workflows).toHaveAttribute("aria-selected","true");
 await expect(page.getByRole("heading",{name:/Institution Management operations/i})).toBeVisible();

 await sectionTabs.getByRole("tab",{name:"Actions & reports"}).click();
 const reports=page.getByRole("button",{name:"Reports",exact:true});
 await reports.click();
 await expect(page.getByText(/CSV export · 0 visible local demo records/i)).toBeVisible();
 const download=page.waitForEvent("download");
 await page.locator(".module-report-row").filter({hasText:"Institution directory"}).getByRole("button",{name:"Export"}).click();
 expect((await download).suggestedFilename()).toContain("edu-001-institution-directory.csv");
 await expect(page.getByRole("status")).toContainText("0 local demo records");

 await sectionTabs.getByRole("tab",{name:"Records"}).click();
 await expect(page.getByRole("heading",{name:"Institution Management records"})).toBeVisible();
 await expect(page.getByRole("textbox",{name:"Search Institution Management"})).toBeVisible();
 await sectionTabs.getByRole("tab",{name:"Requirements"}).click();
 await expect(page.getByRole("heading",{name:"Functional requirement audit"})).toBeVisible();
});
