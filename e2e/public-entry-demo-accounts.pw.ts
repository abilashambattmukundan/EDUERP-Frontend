import {test,expect} from "@playwright/test";
import {demoAccounts} from "../src/domain/demoAccounts";
import {roleHome,roleLabels} from "../src/domain/access";

test("public homepage presents the product and links to the demo login",async({page})=>{
 await page.goto("/");
 await expect(page.getByRole("heading",{name:/Every part of your institution/i})).toBeVisible();
 await expect(page.getByRole("link",{name:/Explore demo/i}).first()).toBeVisible();
 await expect(page.getByRole("heading",{name:/Less switching/i})).toBeVisible();
 await page.getByRole("link",{name:/Explore demo/i}).first().click();
 await expect(page).toHaveURL(/\/login$/);
 await expect(page.getByRole("heading",{name:"Sign in to Forma"})).toBeVisible();
});

test("demo account directory contains one selectable identity for every product role",async({page})=>{
 await page.goto("/login");
 await expect(page.locator(".demo-account")).toHaveCount(demoAccounts.length);
 for(const account of demoAccounts){
  const card=page.locator(".demo-account").filter({hasText:account.displayName});
  await expect(card).toContainText(roleLabels[account.role]);
  await expect(card).toContainText(account.email);
  await expect(card.getByRole("button",{name:"Enter demo as "+roleLabels[account.role]})).toBeVisible();
 }
});

test("every demo identity opens its matching role home and can sign out",async({page})=>{
 test.setTimeout(120000);
 for(const account of demoAccounts){
  await page.goto("/login");
  await page.getByRole("button",{name:"Enter demo as "+roleLabels[account.role]}).click();
  await expect(page).toHaveURL(new RegExp(roleHome[account.role].replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"$"));
  await expect(page.locator(".profile-copy strong")).toHaveText(account.displayName);
  const roleEvidence=test.info().outputPath("role-"+account.id+"-landing.jpg");
  await page.screenshot({path:roleEvidence,type:"jpeg",quality:70,fullPage:true});
  await test.info().attach("role-"+account.id+"-landing",{path:roleEvidence,contentType:"image/jpeg"});
  await page.getByRole("button",{name:"Sign out of demo account"}).first().click();
  await expect(page).toHaveURL(/\/login$/);
 }
});

test("mobile landing and login keep content within the viewport",async({page})=>{
 for(const viewport of [{width:390,height:844},{width:360,height:800}]){
  await page.setViewportSize(viewport);
  await page.goto("/");
  let dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);
  await page.goto("/login");
  dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);
 }
});
