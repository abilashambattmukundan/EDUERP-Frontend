import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {modules} from "../src/data/modules";
for(const viewport of [{name:"mobile",width:390,height:844},{name:"tablet",width:820,height:1180},{name:"desktop",width:1440,height:1000}]){
 test(`auth experience fits ${viewport.name} viewport without horizontal overflow`,async({page})=>{
  await page.setViewportSize({width:viewport.width,height:viewport.height});
  await page.goto("/auth");
  const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);
  await expect(page.getByRole("heading",{name:"Sign in to your workspace"})).toBeVisible();
 });
}
test("skip navigation and keyboard focus are available in application shell",async({page})=>{
 await page.goto("/");
 await page.keyboard.press("Tab");
 await expect(page.getByRole("link",{name:"Skip to main content"})).toBeFocused();
 await page.keyboard.press("Enter");
 await expect(page.locator("#main-content")).toBeFocused();
});

test("all module workspaces remain within mobile, tablet and desktop viewports",async({page})=>{
 test.setTimeout(180000);
 for(const viewport of [{width:390,height:844},{width:820,height:1180},{width:1440,height:1000}]){
  await page.setViewportSize(viewport);
  for(const module of (await import("../src/data/modules")).modules){
   await page.goto(`/${module.id}`);
   const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
   expect(dimensions.scroll,viewport.width+"px "+module.code+" horizontal overflow").toBeLessThanOrEqual(dimensions.client+1);
  }
 }
});
test("authentication and all 44 module workspaces expose no serious WCAG A/AA axe violations",async({page})=>{
 test.setTimeout(180000);
 const tags=["wcag2a","wcag2aa","wcag21a","wcag21aa"];
 await page.goto("/auth");
 const authResults=await new AxeBuilder({page}).withTags(tags).analyze();
 expect(authResults.violations.map(item=>({id:item.id,impact:item.impact,nodes:item.nodes.length})), "authentication screen WCAG violations").toEqual([]);
 for(const module of modules){
  await page.goto(`/${module.id}`);
  const results=await new AxeBuilder({page}).withTags(tags).analyze();
  expect(results.violations.map(item=>({id:item.id,impact:item.impact,nodes:item.nodes.length,target:item.nodes.map(node=>node.target)})), module.code+" WCAG A/AA violations").toEqual([]);
 }
});
