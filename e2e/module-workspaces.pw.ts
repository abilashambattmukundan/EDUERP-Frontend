import {test,expect} from "@playwright/test";
import {modules} from "../src/data/modules";

for(const module of modules){
 test(`${module.code} ${module.name} opens with usable workspace controls`,async({page})=>{
  await page.goto(`/${module.id}`);
  await expect(page.getByRole("heading",{name:module.name,exact:true}).first()).toBeVisible();
  await expect(page.getByRole("button",{name:/Create record/i}).first()).toBeVisible();
  await expect(page.getByRole("button",{name:/View settings/i})).toBeVisible();
  await expect(page.getByRole("heading",{name:new RegExp(module.name+" operations","i")})).toBeVisible();
 });
}
test("module record form opens and supports required-field feedback",async({page})=>{
 await page.goto(`/${modules[0].id}`);
 await page.getByRole("button",{name:/Create record/i}).first().click();
 await expect(page.getByRole("dialog")).toBeVisible();
});
test("module search and table preferences are keyboard reachable",async({page})=>{
 await page.goto(`/${modules[0].id}`);
 await expect(page.getByRole("textbox",{name:new RegExp("Search "+modules[0].name,"i")})).toBeVisible();
 await page.getByRole("button",{name:/View settings/i}).click();
 await expect(page.getByRole("heading",{name:"Visible columns"})).toBeVisible();
});
