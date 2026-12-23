import {describe,expect,it} from "vitest";
import {demoAccounts,DEMO_PASSWORD,getDemoAccount,findDemoAccountByEmail} from "./demoAccounts";
import {roles} from "./access";

describe("role demo identities",()=>{
 it("provides exactly one unique demo account for every supported role",()=>{
  expect(demoAccounts).toHaveLength(roles.length);
  expect(new Set(demoAccounts.map(account=>account.role)).size).toBe(roles.length);
  expect(new Set(demoAccounts.map(account=>account.email.toLowerCase())).size).toBe(roles.length);
  expect(new Set(demoAccounts.map(account=>account.id)).size).toBe(roles.length);
  for(const role of roles)expect(demoAccounts.filter(account=>account.role===role)).toHaveLength(1);
 });
 it("supports deterministic identity lookup and one published demo password",()=>{
  for(const account of demoAccounts){
   expect(getDemoAccount(account.id)).toEqual(account);
   expect(findDemoAccountByEmail(account.email.toUpperCase())).toEqual(account);
  }
  expect(DEMO_PASSWORD).toBe("FormaDemo@2026");
 });
});
