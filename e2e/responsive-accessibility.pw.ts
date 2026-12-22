import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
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
test("authentication and representative module screens expose no serious WCAG A/AA axe violations",async({page})=>{
 await page.goto("/auth");
 let results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 console.log("AXE AUTH",JSON.stringify(results.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>({target:node.target,summary:node.failureSummary}))}))));
 expect(results.violations.map(item=>({id:item.id,impact:item.impact,nodes:item.nodes.length}))).toEqual([]);
 await page.goto("/edu-001");
 results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 console.log("AXE MODULE",JSON.stringify(results.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>({target:node.target,summary:node.failureSummary}))}))));
 expect(results.violations.map(item=>({id:item.id,impact:item.impact,nodes:item.nodes.length}))).toEqual([]);
});
