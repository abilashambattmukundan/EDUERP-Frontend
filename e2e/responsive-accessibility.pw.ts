import {test,expect} from "@playwright/test";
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
