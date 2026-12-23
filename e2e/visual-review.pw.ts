import {test,expect} from "@playwright/test";
import {modules} from "../src/data/modules";

test("capture visual review evidence for all module workspaces and key responsive experiences",async({page})=>{
 test.setTimeout(300000);
 await page.setViewportSize({width:1440,height:1000});
 for(const module of modules){
  await page.goto(`/${module.id}`);
  await expect(page.getByRole("heading",{name:module.name,exact:true}).first()).toBeVisible();
  const evidencePath=test.info().outputPath(`${module.code}-desktop.jpg`);
  await page.screenshot({path:evidencePath,type:"jpeg",quality:72,fullPage:true});
  await test.info().attach(`${module.code}-desktop`,{path:evidencePath,contentType:"image/jpeg"});
 }

 // Capture a comparable overview state for every module at mobile and tablet widths.
 for(const viewport of [{name:"mobile",width:390,height:844},{name:"tablet",width:820,height:1180}]){
  await page.setViewportSize({width:viewport.width,height:viewport.height});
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

 const responsiveRoutes=["/auth","/edu-003","/edu-025","/edu-029","/edu-035","/edu-034","/edu-036"];
 for(const viewport of [{name:"mobile",width:390,height:844},{name:"tablet",width:820,height:1180}]){
  await page.setViewportSize({width:viewport.width,height:viewport.height});
  for(const route of responsiveRoutes){
   await page.goto(route);
   if(route!=="/auth")await page.getByRole("tab",{name:"Workflows",exact:true}).click();
   const heading=route==="/auth"?page.getByRole("heading",{name:"Sign in to your workspace"}):page.locator("h1,h2,h3").first();
   await expect(heading).toBeVisible();
   const fileName=`${route.replaceAll("/","")||"dashboard"}-${viewport.name}.jpg`;
   const evidencePath=test.info().outputPath(fileName);
   await page.screenshot({path:evidencePath,type:"jpeg",quality:72,fullPage:true});
   await test.info().attach(fileName,{path:evidencePath,contentType:"image/jpeg"});
  }
 }
});
