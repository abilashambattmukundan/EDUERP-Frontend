import {describe,expect,it} from "vitest";
import {navigation,missingModuleIcons} from "./navigation";
import {modules} from "./modules";
describe("navigation icon system",()=>{
 it("assigns a distinct, meaningful icon to every module",()=>{
  const moduleNavigation=navigation.filter(item=>item.code!=="HOME");
  expect(moduleNavigation).toHaveLength(modules.length);
  expect(missingModuleIcons).toEqual([]);
  expect(new Set(moduleNavigation.map(item=>item.icon)).size).toBe(modules.length);
 });
 it("retains the protected overview destination and unique routes",()=>{
  expect(navigation[0].path).toBe("/app");
  expect(new Set(navigation.map(item=>item.path)).size).toBe(navigation.length);
 });
});
