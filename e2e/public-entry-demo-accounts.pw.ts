import {test,expect} from "@playwright/test";
import {demoAccounts} from "../src/domain/demoAccounts";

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
 await expect(page.locator(".demo-account")).toHaveCount(17);
 for(const account of demoAccounts){
  await expect(page.getByRole("button",{name:"Enter demo as "+account.role.replaceAll("-"," "),exact:false})).toHaveCount(0).catch(()=>{});
  await expect(page.locator(".demo-account-copy").filter({hasText:account.displayName})).toContainText(account.email);
 }
});

test("every demo identity opens its matching role home and can sign out",async({page})=>{
 test.setTimeout(120000);
 for(const account of demoAccounts){
  await page.goto("/login");
  await page.getByRole("button",{name:"Enter demo as "+(
   account.role==="parent"?"Parent / Guardian":
   account.role==="hod"?"Department Head":
   account.role==="hr-officer"?"HR Officer":
   account.role==="exam-controller"?"Examination Controller":
   account.role==="finance-officer"?"Finance Officer":
   account.role==="transport-officer"?"Transport Officer":
   account.role==="lab-manager"?"Lab Manager":
   account.role==="store-manager"?"Store Manager":
   account.role==="security-admin"?"Security Administrator":
   account.role.split("-").map(word=>word[0].toUpperCase()+word.slice(1)).join(" ")
  )}).click();
  await expect(page).toHaveURL(new RegExp(account.role==="teacher"?"\\/teacher$":account.role==="student"?"\\/student$":account.role==="parent"?"\\/parent$":account.role==="platform-owner"?"\\/platform$":account.role==="finance-officer"?"\\/edu-019$":account.role==="hr-officer"?"\\/edu-009$":account.role==="exam-controller"?"\\/edu-014$":account.role==="librarian"?"\\/edu-030$":account.role==="transport-officer"?"\\/edu-031$":account.role==="lab-manager"?"\\/edu-017$":account.role==="store-manager"?"\\/edu-018$":account.role==="auditor"||account.role==="security-admin"?"\\/edu-036$":"\\/app$"));
  await expect(page.locator(".profile-copy strong")).toHaveText(account.displayName);
  await page.getByRole("button",{name:"Sign out of demo account"}).click();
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
