import {test,expect} from "@playwright/test";
import {modules} from "../src/data/modules";

test("capture visual review evidence for all module workspaces and key responsive experiences",async({page})=>{
 test.setTimeout(300000);
 await page.setViewportSize({width:1440,height:1000});
 await page.goto("/");
 await expect(page.getByRole("heading",{name:/Every part of your institution/i})).toBeVisible();
 const homeDesktop=test.info().outputPath("public-home-desktop.jpg");
 await page.screenshot({path:homeDesktop,type:"jpeg",quality:72,fullPage:true});
 await test.info().attach("public-home-desktop",{path:homeDesktop,contentType:"image/jpeg"});
 const assertExpandedDesktopSidebar=async()=>{
  const geometry=await page.evaluate(()=>{
   const shell=document.querySelector(".app-shell");
   const sidebar=document.querySelector("aside.sidebar");
   const bounds=(selector:string)=>{
    const element=sidebar?.querySelector<HTMLElement>(selector);
    const rect=element?.getBoundingClientRect();
    return {width:rect?.width??0,left:rect?.left??0,display:element?getComputedStyle(element).display:"missing"};
   };
   return {
    shellClass:shell?.className??"missing",
    columns:shell?getComputedStyle(shell).gridTemplateColumns:"missing",
    sidebarClass:sidebar?.className??"missing",
    sidebarWidth:sidebar?.getBoundingClientRect().width??0,
    brand:bounds(".brand-row"),
    brandCopy:bounds(".brand-copy"),
    workspace:bounds(".workspace-switcher"),
    navigation:bounds(".nav-scroll"),
    groupLabel:bounds(".nav-label"),
    firstLink:bounds(".nav-link"),
    firstLinkText:bounds(".nav-link-label"),
   };
  });
  console.log("[visual-review desktop sidebar]",JSON.stringify(geometry));
  expect(geometry.sidebarClass).not.toContain("sidebar-collapsed");
  expect(geometry.sidebarWidth).toBeGreaterThanOrEqual(250);
  expect(geometry.brand.width).toBeGreaterThan(230);
  expect(geometry.brandCopy.width).toBeGreaterThan(100);
  expect(geometry.workspace.width).toBeGreaterThan(230);
  expect(geometry.navigation.width).toBeGreaterThan(230);
  expect(geometry.groupLabel.width).toBeGreaterThan(200);
  expect(geometry.firstLink.width).toBeGreaterThan(200);
  expect(geometry.firstLinkText.width).toBeGreaterThan(30);
  await expect(page.locator(".sidebar .brand-copy strong")).toHaveText("forma.");
  await expect(page.locator(".sidebar .nav-label").first()).toHaveText("Workspace");
  await expect(page.locator(".sidebar .nav-link-label").first()).toHaveText("Overview");
 };
 for(const module of modules){
  await page.goto(`/${module.id}`);
  await expect(page.getByRole("heading",{name:module.name,exact:true}).first()).toBeVisible();
  if(module.code==="EDU-001")await assertExpandedDesktopSidebar();
  const evidencePath=test.info().outputPath(`${module.code}-desktop.jpg`);
  await page.screenshot({path:evidencePath,type:"jpeg",quality:72,fullPage:true});
  await test.info().attach(`${module.code}-desktop`,{path:evidencePath,contentType:"image/jpeg"});
 }

 // Capture a comparable overview state for every module at mobile and tablet widths.
 for(const viewport of [{name:"mobile",width:390,height:844},{name:"tablet",width:820,height:1180}]){
  await page.setViewportSize({width:viewport.width,height:viewport.height});
  await page.goto("/");
  await expect(page.getByRole("heading",{name:/Every part of your institution/i})).toBeVisible();
  const homeFile="public-home-"+viewport.name+".jpg";
  const homePath=test.info().outputPath(homeFile);
  await page.screenshot({path:homePath,type:"jpeg",quality:70,fullPage:true});
  await test.info().attach("public-home-"+viewport.name,{path:homePath,contentType:"image/jpeg"});
  for(const module of modules){
   await page.goto(`/${module.id}`);
   await expect(page.getByRole("heading",{name:module.name,exact:true}).first()).toBeVisible();
   const fileName=`${module.code}-${viewport.name}.jpg`;
   const evidencePath=test.info().outputPath(fileName);
   await page.screenshot({path:evidencePath,type:"jpeg",quality:68,fullPage:true});
   await test.info().attach(fileName,{path:evidencePath,contentType:"image/jpeg"});
  }
 }

 // Capture the specialist workflow, actions, records and requirement views for representative modules.
 const keyRoutes=["/edu-001","/edu-003","/edu-005","/edu-011","/edu-019","/edu-024","/edu-029","/edu-035","/edu-044"];
 for(const route of keyRoutes){
  await page.goto(route);
  const tabs=page.getByRole("tablist");
  for(const section of ["Workflows","Actions & reports","Records","Requirements"]){
   await tabs.getByRole("tab",{name:section,exact:true}).click();
   const fileName=route.replaceAll("/","")+"-"+section.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-desktop.jpg";
   const evidencePath=test.info().outputPath(fileName);
   await page.screenshot({path:evidencePath,type:"jpeg",quality:72,fullPage:true});
   await test.info().attach(fileName,{path:evidencePath,contentType:"image/jpeg"});
  }
 }

 const responsiveRoutes=["/login","/edu-003","/edu-025","/edu-029","/edu-035","/edu-034","/edu-036"];
 for(const viewport of [{name:"mobile",width:390,height:844},{name:"tablet",width:820,height:1180}]){
  await page.setViewportSize({width:viewport.width,height:viewport.height});
  for(const route of responsiveRoutes){
   await page.goto(route);
   if(route!=="/login")await page.getByRole("tab",{name:"Workflows",exact:true}).click();
   const heading=route==="/login"?page.getByRole("heading",{name:"Sign in to Forma"}):page.locator("h1,h2,h3").first();
   await expect(heading).toBeVisible();
   const view=route==="/login"?"entry":"workflows";
   const fileName=`${route.replaceAll("/","")||"dashboard"}-${view}-${viewport.name}.jpg`;
   const evidencePath=test.info().outputPath(fileName);
   await page.screenshot({path:evidencePath,type:"jpeg",quality:72,fullPage:true});
   await test.info().attach(fileName,{path:evidencePath,contentType:"image/jpeg"});
  }
 }
});
