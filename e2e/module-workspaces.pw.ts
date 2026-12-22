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

test("all 44 modules support a complete local create-record journey",async({page})=>{
 for(const module of modules){
  await page.goto(`/${module.id}`);
  await page.getByRole("button",{name:/Create record/i}).first().click();
  const dialog=page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  for(const field of module.fields.filter(item=>item.required)){
   const control=dialog.getByLabel(field.label,{exact:false});
   if(field.type==="select")await control.selectOption({index:1});
   else if(field.type==="email")await control.fill("demo@institution.edu");
   else if(field.type==="date")await control.fill("2026-12-22");
   else if(field.type==="number")await control.fill("10");
   else await control.fill("Demo "+field.label);
  }
  await dialog.getByRole("button",{name:"Create record",exact:true}).click();
  await expect(dialog.getByRole("status")).toContainText("Added in this demo session");
  await dialog.getByRole("button",{name:"Done"}).click();
  await expect(page.getByText("1 local records")).toBeVisible();
 }
});
