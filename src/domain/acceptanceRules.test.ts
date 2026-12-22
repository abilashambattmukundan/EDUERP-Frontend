import {describe,expect,it} from "vitest";
import {calculateProratedPayroll,findTimetableConflicts,validateDateRange,validateMark,validateRefund} from "./acceptanceRules";
describe("Education ERP acceptance rules",()=>{
 it("detects overlapping teacher and room assignments but ignores adjacent slots",()=>{
  const slots=[{id:"a",day:"Mon",start:9,end:10,teacher:"T1",room:"R1"},{id:"b",day:"Mon",start:9.5,end:10.5,teacher:"t1",room:"R2"},{id:"c",day:"Mon",start:10.5,end:11,teacher:"T1",room:"R1"}];
  expect(findTimetableConflicts(slots)).toEqual([{firstId:"a",secondId:"b",resource:"teacher"}]);
 });
 it("calculates prorated payroll and rejects invalid or over-deducted inputs",()=>{
  expect(calculateProratedPayroll({basic:30000,allowances:6000,deductions:3000,paidDays:15,periodDays:30})).toEqual({valid:true,gross:18000,deductions:1500,net:16500});
  expect(calculateProratedPayroll({basic:1000,allowances:0,deductions:1200,paidDays:30,periodDays:30}).valid).toBe(false);
  expect(calculateProratedPayroll({basic:1,allowances:0,deductions:0,paidDays:31,periodDays:30}).valid).toBe(false);
 });
 it("validates refunds against a captured payment",()=>{
  expect(validateRefund(250,1000)).toBe(true);expect(validateRefund(250,1000,750)).toBe(true);expect(validateRefund(251,1000,750)).toBe(false);expect(validateRefund(1001,1000)).toBe(false);expect(validateRefund(0,1000)).toBe(false);expect(validateRefund(10,1000,-1)).toBe(false);
 });
 it("rejects marks outside the configured maximum",()=>{
  expect(validateMark(0,100)).toBe(true);expect(validateMark(100,100)).toBe(true);expect(validateMark(101,100)).toBe(false);expect(validateMark(-1,100)).toBe(false);
 });
 it("validates ordered date ranges",()=>{
  expect(validateDateRange("2026-01-01","2026-12-31")).toBe(true);expect(validateDateRange("2026-12-31","2026-01-01")).toBe(false);expect(validateDateRange("2026-02-30","2026-03-01")).toBe(false);expect(validateDateRange("2026-13-01","2026-13-02")).toBe(false);
 });
});
