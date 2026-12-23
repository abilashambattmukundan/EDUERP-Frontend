import {test,expect} from "@playwright/test";
import {demoAccounts,DEMO_SESSION_KEY} from "../src/domain/demoAccounts";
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

test("public homepage and login fit mobile and tablet viewports",async({page})=>{
 for(const viewport of [{width:390,height:844},{width:360,height:800},{width:820,height:1180}]){
  await page.setViewportSize(viewport);
  await page.goto("/");
  let dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);
  await page.goto("/login");
  dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);
 }
});


test("all 17 role landing experiences remain usable on mobile and tablet",async({page})=>{
 test.setTimeout(180000);
 await page.goto("/login");
 for(const viewport of [{name:"mobile",width:390,height:844},{name:"tablet",width:820,height:1180}]){
  await page.setViewportSize({width:viewport.width,height:viewport.height});
  for(const account of demoAccounts){
   await page.evaluate(({key,accountId})=>{
    localStorage.setItem(key,JSON.stringify({accountId,createdAt:"2026-12-23T00:00:00.000Z"}));
   },{key:DEMO_SESSION_KEY,accountId:account.id});
   const home=roleHome[account.role];
   await page.goto(home);
   await expect(page.locator(".profile-copy strong"),account.id+" profile identity").toHaveText(account.displayName);
   await expect(page.getByRole("heading").first(),account.id+" landing heading").toBeVisible();
   const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
   expect(dimensions.scroll,account.id+" "+viewport.name+" horizontal overflow").toBeLessThanOrEqual(dimensions.client+1);
   const fileName="role-"+account.id+"-"+viewport.name+".jpg";
   const evidence= test.info().outputPath(fileName);
   await page.screenshot({path:evidence,type:"jpeg",quality:68,fullPage:true});
   await test.info().attach(fileName,{path:evidence,contentType:"image/jpeg"});
  }
 }
});
