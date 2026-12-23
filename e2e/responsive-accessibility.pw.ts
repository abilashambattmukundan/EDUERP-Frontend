import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {modules} from "../src/data/modules";
for(const viewport of [{name:"mobile",width:390,height:844},{name:"tablet",width:820,height:1180},{name:"desktop",width:1440,height:1000}]){
 test(`auth experience fits ${viewport.name} viewport without horizontal overflow`,async({page})=>{
  await page.setViewportSize({width:viewport.width,height:viewport.height});
  await page.goto("/login");
  const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);
  await expect(page.getByRole("heading",{name:"Sign in to Forma"})).toBeVisible();
 });
}
test("skip navigation and keyboard focus are available in application shell",async({page})=>{
 await page.goto("/app");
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
 await page.goto("/"+modules[0].id);
 const portal=page.getByRole("button",{name:/DEMO PORTAL/});
 if(await portal.count()){await portal.click();const admin=page.getByRole("menuitemradio",{name:"Institution Admin",exact:true});if(await admin.count())await admin.click();}
 const tags=["wcag2a","wcag2aa","wcag21a","wcag21aa"];
 await page.goto("/auth");
 const authResults=await new AxeBuilder({page}).withTags(tags).analyze();
 expect(authResults.violations.map(item=>({id:item.id,impact:item.impact,nodes:item.nodes.map(node=>({target:node.target,html:node.html,summary:node.failureSummary}))})), "authentication screen WCAG violations").toEqual([]);
 for(const module of modules){
  await page.goto(`/${module.id}`);
  const results=await new AxeBuilder({page}).withTags(tags).analyze();
  expect(results.violations.map(item=>({id:item.id,impact:item.impact,nodes:item.nodes.length,target:item.nodes.map(node=>node.target)})), module.code+" WCAG A/AA violations").toEqual([]);
 }
});

test("all 44 module record-entry dialogs pass WCAG 2.1 A/AA automated checks",async({page})=>{
 test.setTimeout(180000);
 await page.goto("/"+modules[0].id);
 const portal=page.getByRole("button",{name:/DEMO PORTAL/});
 if(await portal.count()){await portal.click();const admin=page.getByRole("menuitemradio",{name:"Institution Admin",exact:true});if(await admin.count())await admin.click();}
 const tags=["wcag2a","wcag2aa","wcag21a","wcag21aa"];
 for(const module of modules){
  await page.goto(`/${module.id}`);
  await page.getByRole("button",{name:/Create record/i}).first().click();
  const dialog=page.locator(".record-form[role=\"dialog\"]");
  await expect(dialog).toBeVisible();
  const results=await new AxeBuilder({page}).include(".record-form").withTags(tags).analyze();
  expect(results.violations.map(item=>({id:item.id,impact:item.impact,nodes:item.nodes.map(node=>node.target)})),module.code+" record form WCAG A/AA violations").toEqual([]);
  await dialog.getByRole("button",{name:"Cancel"}).click();
 }
});
test("all 44 module record forms expose labelled controls and keyboard dismissal",async({page})=>{
 test.setTimeout(180000);
 await page.goto("/"+modules[0].id);
 const portal=page.getByRole("button",{name:/DEMO PORTAL/});
 if(await portal.count()){await portal.click();const admin=page.getByRole("menuitemradio",{name:"Institution Admin",exact:true});if(await admin.count())await admin.click();}
 for(const module of modules){
  await page.goto(`/${module.id}`);
  await page.getByRole("button",{name:/Create record/i}).first().click();
  const dialog=page.locator(".record-form[role=\"dialog\"]");
  await expect(dialog.getByRole("heading",{level:2})).toBeVisible();
  await expect(dialog.getByRole("button",{name:"Create record",exact:true})).toBeVisible();
  for(const field of module.fields){
   await expect(dialog.locator("#field-"+field.name),module.code+" "+field.name).toHaveAttribute("aria-invalid","false");
   await expect(dialog.locator("label[for='field-"+field.name+"']")).toBeVisible();
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
 }
});

test("application shell renders styled desktop navigation and functional mobile drawer",async({page})=>{
 await page.setViewportSize({width:1440,height:1000});
 await page.goto("/edu-001");
 await expect(page.locator(".app-shell")).toHaveCSS("display","grid");
 await expect(page.locator(".app-shell")).toHaveCSS("grid-template-columns",/288px/);
 await expect(page.locator(".sidebar")).toHaveCSS("position","sticky");
 const desktopSidebar=page.locator("aside.sidebar");
 await expect(desktopSidebar).not.toHaveClass(/sidebar-collapsed/);
 await expect(desktopSidebar).toHaveCSS("width","288px");
 await expect(desktopSidebar.locator(".brand-copy")).toBeVisible();
 await expect(desktopSidebar.locator(".nav-label").first()).toBeVisible();
 await expect(page.locator(".topbar")).toHaveCSS("display","flex");
 await expect(page.locator(".nav-link").first()).toBeVisible();
 await page.setViewportSize({width:390,height:844});
 await page.goto("/edu-001");
 await expect(page.locator(".app-shell")).toHaveCSS("display","block");
 const sidebar=page.locator("aside.sidebar");
 const openButton=page.getByRole("button",{name:"Open navigation"});
 await expect(sidebar).toBeHidden();
 await expect(page.getByRole("navigation",{name:"Main navigation"})).toHaveCount(0);
 await expect.poll(()=>sidebar.evaluate(element=>new DOMMatrix(getComputedStyle(element).transform).m41)).toBeLessThan(-100);
 await openButton.click();
 await expect(sidebar).toHaveClass(/sidebar-mobile-open/);
 await expect(sidebar).toHaveAttribute("role","dialog");
 await expect(sidebar).toHaveAttribute("aria-modal","true");
 await expect(page.getByRole("navigation",{name:"Main navigation"})).toBeVisible();
 const closeButton=sidebar.getByRole("button",{name:"Close navigation"});
 await expect(closeButton).toBeFocused();
 const lastFocusable=sidebar.locator(".logout-button");
 await page.keyboard.press("Shift+Tab");
 await expect(lastFocusable).toBeFocused();
 await page.keyboard.press("Tab");
 await expect(closeButton).toBeFocused();
 await page.keyboard.press("Escape");
 await expect(sidebar).toBeHidden();
 await expect(openButton).toBeFocused();
 await openButton.click();
 await expect(sidebar).toBeVisible();
 await expect(page.locator(".sidebar-backdrop")).toHaveClass(/visible/);
 await page.locator(".sidebar-backdrop").click({position:{x:350,y:400}});
 await expect(sidebar).toBeHidden();
 await expect(openButton).toBeFocused();
});


test("all 44 modules keep every progressive section within mobile, tablet and desktop widths",async({page})=>{
 test.setTimeout(300000);
 const sections=["Overview","Workflows","Actions & reports","Records","Requirements"];
 await page.setViewportSize({width:390,height:844});
 for(const module of modules){
  await page.goto(`/${module.id}`);
  const tabs=page.getByRole("tablist",{name:module.name+" sections"});
  for(const section of sections){
   const tab=tabs.getByRole("tab",{name:section,exact:true});
   await tab.click();
   await expect(tab).toHaveAttribute("aria-selected","true");
   await expect(page.locator("#module-section-panel-"+({Overview:"overview",Workflows:"workflows","Actions & reports":"actions",Records:"records",Requirements:"requirements"} as Record<string,string>)[section])).toBeVisible();
   const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
   expect(dimensions.scroll,module.code+" "+section+" mobile horizontal overflow").toBeLessThanOrEqual(dimensions.client+1);
  }
 }
 for(const viewport of [{width:820,height:1180},{width:1440,height:1000}]){
  await page.setViewportSize(viewport);
  for(const module of [modules[0],modules[2],modules[4],modules[10],modules[18],modules[23],modules[28],modules[34],modules[43]]){
   if(!module)continue;
   await page.goto(`/${module.id}`);
   const tabs=page.getByRole("tablist",{name:module.name+" sections"});
   for(const section of sections){
    const tab=tabs.getByRole("tab",{name:section,exact:true});
    await tab.click();
    const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
    expect(dimensions.scroll,viewport.width+"px "+module.code+" "+section+" horizontal overflow").toBeLessThanOrEqual(dimensions.client+1);
   }
  }
 }
});

test("representative module section states expose no serious WCAG A/AA axe violations",async({page})=>{
 test.setTimeout(240000);
 const routes=["/edu-001","/edu-003","/edu-005","/edu-011","/edu-019","/edu-024","/edu-029","/edu-035","/edu-044"];
 const sections=[["Overview","overview"],["Workflows","workflows"],["Actions & reports","actions"],["Records","records"],["Requirements","requirements"]] as const;
 const tags=["wcag2a","wcag2aa","wcag21a","wcag21aa"];
 for(const route of routes){
  await page.goto(route);
  const tabs=page.getByRole("tablist").first();
  for(const [label,id] of sections){
   await tabs.getByRole("tab",{name:label,exact:true}).click();
   await expect(page.locator("#module-section-panel-"+id)).toBeVisible();
   const results=await new AxeBuilder({page}).withTags(tags).analyze();
   expect(results.violations.map(item=>({id:item.id,impact:item.impact,targets:item.nodes.map(node=>node.target)})),route+" "+label+" WCAG A/AA violations").toEqual([]);
  }
 }
});


test("module summary metrics remain compact and within small mobile widths",async({page})=>{
 for(const width of [390,360,320]){
  await page.setViewportSize({width,height:844});
  await page.goto("/edu-001");
  const metrics=page.locator(".module-stat-grid");
  await expect(metrics.locator(".panel")).toHaveCount(3);
  const columns=await metrics.evaluate(element=>getComputedStyle(element).gridTemplateColumns.split(" ").length);
  expect(columns,width+"px summary metric columns").toBe(3);
  const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(dimensions.scroll,width+"px summary metrics horizontal overflow").toBeLessThanOrEqual(dimensions.client+1);
 }
});

test("module section tabs support arrow, Home and End keyboard navigation",async({page})=>{
 const module=modules[0];
 await page.goto(`/${module.id}`);
 const tabs=page.getByRole("tablist",{name:module.name+" sections"});
 const overview=tabs.getByRole("tab",{name:"Overview",exact:true});
 const workflows=tabs.getByRole("tab",{name:"Workflows",exact:true});
 const requirements=tabs.getByRole("tab",{name:"Requirements",exact:true});
 await overview.focus();
 await page.keyboard.press("ArrowRight");
 await expect(workflows).toBeFocused();
 await expect(workflows).toHaveAttribute("aria-selected","true");
 await page.keyboard.press("End");
 await expect(requirements).toBeFocused();
 await expect(requirements).toHaveAttribute("aria-selected","true");
 await page.keyboard.press("Home");
 await expect(overview).toBeFocused();
 await expect(overview).toHaveAttribute("aria-selected","true");
});


test("mobile workspace appearance controls keep full selected values visible",async({page})=>{
 for(const width of [390,360,320]){
  await page.setViewportSize({width,height:844});
  await page.goto("/app");
  const theme=page.getByRole("combobox",{name:"Theme"});
  const contrast=page.getByRole("combobox",{name:"Contrast"});
  await expect(theme).toBeVisible();
  await expect(contrast).toBeVisible();
  const sizes=await Promise.all([theme,contrast].map(control=>control.evaluate(element=>Math.round(element.getBoundingClientRect().width))));
  expect(sizes[0],width+"px theme selector width").toBeGreaterThanOrEqual(width<=360?60:68);
  expect(sizes[1],width+"px contrast selector width").toBeGreaterThanOrEqual(width<=360?70:80);
  const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(dimensions.scroll,width+"px application shell horizontal overflow").toBeLessThanOrEqual(dimensions.client+1);
 }
});


test("tablet workspace header keeps every appearance and account control within the visible topbar",async({page})=>{
 await page.setViewportSize({width:820,height:1180});
 await page.goto("/student");
 const topbar=page.locator(".topbar");
 const theme=page.getByRole("combobox",{name:"Theme"});
 const contrast=page.getByRole("combobox",{name:"Contrast"});
 await expect(theme).toBeVisible();
 await expect(contrast).toBeVisible();
 await expect(page.getByRole("button",{name:/Search anything/i})).toBeVisible();
 await expect(page.getByRole("button",{name:/Student/}).first()).toBeVisible();
 const geometry=await page.evaluate(()=>{
  const top=document.querySelector<HTMLElement>(".topbar");
  const actions=document.querySelector<HTMLElement>(".topbar-actions");
  if(!top||!actions)throw new Error("Workspace topbar is missing.");
  const bounds=top.getBoundingClientRect();
  const controls=[...actions.querySelectorAll<HTMLElement>(
   ".appearance-control,.search-trigger,.portal-switch-trigger,.notification-button,.topbar-user,.sign-out-button"
  )].map(element=>{
   const rect=element.getBoundingClientRect();
   return {name:element.className,left:rect.left,right:rect.right,width:rect.width};
  });
  return {left:bounds.left,right:bounds.right,scroll:actions.scrollWidth,client:actions.clientWidth,controls};
 });
 expect(geometry.scroll).toBeLessThanOrEqual(geometry.client+1);
 for(const control of geometry.controls){
  expect(control.width,control.name+" must be visible").toBeGreaterThan(0);
  expect(control.left,control.name+" left edge").toBeGreaterThanOrEqual(geometry.left-1);
  expect(control.right,control.name+" right edge").toBeLessThanOrEqual(geometry.right+1);
 }
 const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
 expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);
});
