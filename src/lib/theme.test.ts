import{describe,expect,it}from"vitest";
import{resolveTheme,type ContrastPreference,type ThemePreference}from"./theme";
describe("theme preference resolution",()=>{
 it.each([["light",false,"light"],["light",true,"light"],["dark",false,"dark"],["dark",true,"dark"],["system",false,"light"],["system",true,"dark"]]as const)("resolves %s with system dark=%s to %s",(preference,systemDark,resolved)=>expect(resolveTheme(preference as ThemePreference,systemDark)).toBe(resolved));
 it("keeps high contrast independent from color theme",()=>{
  const cases:Array<[ThemePreference,ContrastPreference,boolean,string,string]>=[["light","high",false,"light","high"],["dark","standard",false,"dark","standard"],["system","high",true,"dark","high"]];
  for(const[theme,contrast,systemDark,expectedTheme,expectedContrast]of cases){expect(resolveTheme(theme,systemDark)).toBe(expectedTheme);expect(contrast).toBe(expectedContrast);}
 });
});
