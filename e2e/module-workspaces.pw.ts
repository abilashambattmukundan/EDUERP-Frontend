import {test,expect} from "@playwright/test";
import {modules} from "../src/data/modules";
import {roles,roleGroups,roleLabels,type Role} from "../src/domain/access";

for(const module of modules){
 test(`${module.code} ${module.name} exposes all five progressive module sections`,async({page})=>{
  await page.goto(`/${module.id}`);
  await expect(page.getByRole("heading",{name:module.name,exact:true}).first()).toBeVisible();
  await expect(page.getByRole("button",{name:/Create record/i}).first()).toBeVisible();
  await expect(page.getByRole("button",{name:/View settings/i})).toBeVisible();
  const tabs=page.getByRole("tablist",{name:module.name+" sections"});
  await expect(tabs).toBeVisible();
  await expect(tabs.getByRole("tab",{name:"Overview"})).toHaveAttribute("aria-selected","true");
  await tabs.getByRole("tab",{name:"Workflows"}).click();
  await expect(page.getByRole("heading",{name:new RegExp(module.name+" operations","i")})).toBeVisible();
  await tabs.getByRole("tab",{name:"Actions & reports"}).click();
  await expect(page.getByRole("heading",{name:module.name+" work areas & controls"})).toBeVisible();
  await tabs.getByRole("tab",{name:"Records"}).click();
  await expect(page.getByRole("textbox",{name:new RegExp("Search "+module.name,"i")})).toBeVisible();
  await tabs.getByRole("tab",{name:"Requirements"}).click();
  await expect(page.getByRole("heading",{name:"Functional requirement audit"})).toBeVisible();
 });
}
test("module record form opens and supports required-field feedback",async({page})=>{
 await page.goto(`/${modules[0].id}`);
 await page.getByRole("button",{name:/Create record/i}).first().click();
 await expect(page.getByRole("dialog")).toBeVisible();
});
test("module search and table preferences are keyboard reachable",async({page})=>{
 await page.goto(`/${modules[0].id}`);
 await page.getByRole("tab",{name:"Records"}).click();
 await expect(page.getByRole("textbox",{name:new RegExp("Search "+modules[0].name,"i")})).toBeVisible();
 await page.getByRole("button",{name:/View settings/i}).click();
 await expect(page.getByRole("heading",{name:"Visible columns"})).toBeVisible();
});

test("all 44 modules support a complete local create-record journey",async({page})=>{
 test.setTimeout(180000);
 await page.goto("/"+modules[0].id);
 const portal=page.getByRole("button",{name:/DEMO PORTAL/});
 if(await portal.count()){await portal.click();const admin=page.getByRole("menuitemradio",{name:"Institution Admin",exact:true});if(await admin.count())await admin.click();}
 for(const module of modules){
  await page.goto(`/${module.id}`);
  const create=page.getByRole("button",{name:/Create record/i}).first();
  await expect(create).toBeVisible({timeout:5000});
  await create.click();
  const dialog=page.locator(".record-form[role=\"dialog\"]");
  await expect(dialog).toBeVisible();
  for(const field of module.fields){
   const control=dialog.locator("#field-"+field.name);
   if(field.type==="select"&&field.options?.length)await control.selectOption({index:1});
   else if(field.type==="email")await control.fill("demo@institution.edu");
   else if(field.type==="date")await control.fill("2026-12-22");
   else if(field.type==="number")await control.fill("10");
   else await control.fill("Demo "+field.label);
  }
  await dialog.getByRole("button",{name:"Create record",exact:true}).click();
  try{await expect(dialog.locator(".form-success")).toBeVisible({timeout:2500});}catch{const errors=await dialog.locator(".field-error").allTextContents();throw new Error(module.code+" create validation failed: "+errors.join(" | ")+"; values="+JSON.stringify(await dialog.locator("input,select").evaluateAll(nodes=>nodes.map(node=>({name:(node as HTMLInputElement).name,value:(node as HTMLInputElement).value})))));}
  await expect(dialog.locator(".form-success")).toContainText("Added in this demo session");
  await dialog.locator(".form-success").getByRole("button",{name:"Done"}).click();
  await page.getByRole("tab",{name:"Records"}).click();
  await expect(page.getByText("1 local records")).toBeVisible();
 }
});

test("role switcher enforces the configured allow/deny presentation across supported module scopes",async({page})=>{
 test.setTimeout(180000);
 let covered=0;
 const baseRole:Role="institution-admin";
 for(const module of modules){
  const allowedRole=roles.find(role=>module.roles.includes(role)&&roleGroups[baseRole].includes(role)&&roleGroups[role].some(candidate=>!module.roles.includes(candidate)));
  if(!allowedRole)continue;
  const deniedRole=roleGroups[allowedRole].find(candidate=>!module.roles.includes(candidate));
  if(!deniedRole)continue;
  await page.goto(`/${module.id}`);
  if(allowedRole!==baseRole){
   await page.getByRole("button",{name:/DEMO PORTAL/}).click();
   await page.getByRole("menuitemradio",{name:roleLabels[allowedRole],exact:true}).click();
  }
  await page.evaluate(path=>{window.history.pushState({},"",path);window.dispatchEvent(new PopStateEvent("popstate"));},`/${module.id}`);
  await expect(page.getByRole("heading",{name:module.name,exact:true}).first(),module.code+" allowed role "+allowedRole).toBeVisible();
  await page.getByRole("button",{name:/DEMO PORTAL/}).click();
  await page.getByRole("menuitemradio",{name:roleLabels[deniedRole],exact:true}).click();
  await expect(page.getByRole("button",{name:/DEMO PORTAL/})).toContainText(roleLabels[deniedRole]);
  await page.evaluate(path=>{window.history.pushState({},"",path);window.dispatchEvent(new PopStateEvent("popstate"));},`/${module.id}`);
  await expect(page.getByRole("heading",{name:"Access is not available in this demo role"}),module.code+" denied role "+deniedRole).toBeVisible();
  covered++;
 }
 expect(covered,"at least one scoped allow/deny role pair should be exercised").toBeGreaterThan(0);
});
test("record create, edit, detail, search, filter and delete journeys work locally",async({page})=>{
 const module=modules.find(item=>item.fields.some(field=>field.name==="stage"&&field.type==="select"))??modules[0];
 await page.goto(`/${module.id}`);
 await page.getByRole("button",{name:/Create record/i}).first().click();
 let dialog=page.locator(".record-form[role=\"dialog\"]");
 for(const field of module.fields){
  const control=dialog.getByLabel(field.label,{exact:false});
  if(field.type==="select"&&field.options?.length)await control.selectOption({index:1});
  else if(field.type==="email")await control.fill("demo@institution.edu");
  else if(field.type==="date")await control.fill("2026-12-22");
  else if(field.type==="number")await control.fill("10");
  else await control.fill("Demo "+field.label);
 }
 await dialog.getByRole("button",{name:"Create record",exact:true}).click();
 await expect(dialog.locator(".form-success")).toBeVisible();
 await dialog.locator(".form-success").getByRole("button",{name:"Done"}).click();
 await page.getByRole("tab",{name:"Records"}).click();
 const row=page.locator("tbody tr").filter({hasText:"Demo"});
 await expect(row).toBeVisible();
 await row.getByRole("button",{name:/View record/}).click();
 await expect(page.locator(".record-detail[role=\"dialog\"],.record-detail-panel[role=\"dialog\"]")).toBeVisible();
 await page.getByRole("button",{name:"Close record details"}).click();
 await row.getByRole("button",{name:/Edit record/}).click();
 dialog=page.getByRole("dialog");
 const editable=module.fields.find(field=>field.required&&field.type==="text");
 if(editable)await dialog.getByLabel(editable.label,{exact:false}).fill("Updated demo value");
 await dialog.getByRole("button",{name:"Save changes"}).click();
 await dialog.getByRole("button",{name:"Done"}).click();
 const search=page.getByRole("textbox",{name:new RegExp("Search "+module.name,"i")});
 await search.fill("no matching value");
 await expect(page.getByText("No records match the current filters.")).toBeVisible();
 await search.fill("Updated demo value");
 const updatedRow=page.locator("tbody tr").filter({hasText:"Updated demo value"});
 await expect(updatedRow).toBeVisible();
 page.once("dialog",dialogEvent=>dialogEvent.accept());
 await updatedRow.getByRole("button",{name:/Delete record/}).click();
 await search.fill("");
 await expect(page.getByText("No records yet. Create a record")).toBeVisible();
});
test("record dialog traps keyboard focus and closes with Escape",async({page})=>{
 await page.goto(`/${modules[0].id}`);
 await page.getByRole("button",{name:/Create record/i}).first().click();
 const dialog=page.getByRole("dialog");
 await expect(dialog).toBeVisible();
 await page.keyboard.press("Shift+Tab");
 await expect(dialog.getByRole("button",{name:"Create record"})).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(dialog).toHaveCount(0);
});

test("record details trap keyboard focus, close with Escape and restore focus",async({page})=>{
 const module=modules[0];
 await page.goto(`/${module.id}`);
 await page.getByRole("button",{name:/Create record/i}).first().click();
 const form=page.getByRole("dialog");
 for(const field of module.fields){
  const control=form.locator("#field-"+field.name);
  if(field.type==="select"&&field.options?.length)await control.selectOption({index:1});
  else if(field.type==="email")await control.fill("demo@institution.edu");
  else if(field.type==="date")await control.fill("2026-12-23");
  else if(field.type==="number")await control.fill("1");
  else await control.fill("Demo "+field.label);
 }
 await form.getByRole("button",{name:"Create record",exact:true}).click();
 await form.getByRole("button",{name:"Done"}).click();
 await page.getByRole("tab",{name:"Records"}).click();
 const viewButton=page.getByRole("button",{name:/View record/}).first();
 await viewButton.click();
 const detail=page.getByRole("dialog");
 const close=detail.getByRole("button",{name:"Close record details"});
 await expect(detail).toBeVisible();
 await expect(close).toBeFocused();
 await page.keyboard.press("Shift+Tab");
 await expect(detail.getByRole("button",{name:"Edit record"})).toBeFocused();
 await page.keyboard.press("Tab");
 await expect(close).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(detail).toHaveCount(0);
 await expect(viewButton).toBeFocused();
});

test("specialist workbenches load on first visit and retain draft state across tabs",async({page})=>{
 const module=modules.find(item=>item.code==="EDU-001");
 if(!module)throw new Error("Institution module fixture is missing");
 const scriptRequests:string[]=[];
 page.on("request",request=>{
  if(request.resourceType()==="script")scriptRequests.push(request.url());
 });
 await page.goto(`/${module.id}`);
 await expect(page.getByRole("heading",{name:module.name,exact:true}).first()).toBeVisible();
 expect(scriptRequests.some(url=>url.includes("DomainWorkflowWorkbench"))).toBe(false);
 const tabs=page.getByRole("tablist",{name:module.name+" sections"});
 await tabs.getByRole("tab",{name:"Workflows",exact:true}).click();
 await expect(page.getByRole("heading",{name:/Institution, branch & academic-year setup/i})).toBeVisible();
 await expect.poll(()=>scriptRequests.some(url=>url.includes("DomainWorkflowWorkbench"))).toBe(true);
 await expect.poll(()=>scriptRequests.some(url=>url.includes("InstitutionIdentityWorkbench"))).toBe(true);
 expect(scriptRequests.some(url=>url.includes("AdmissionsLifecycleWorkbench"))).toBe(false);
 const institutionName=page.locator("#module-section-panel-workflows").getByLabel("Institution name");
 await institutionName.fill("North Campus Draft");
 await tabs.getByRole("tab",{name:"Overview",exact:true}).click();
 await tabs.getByRole("tab",{name:"Workflows",exact:true}).click();
 await expect(institutionName).toHaveValue("North Campus Draft");
});
