import {describe,expect,it} from "vitest";
import {getLocalDateInputValue,getLocalMonthStartInputValue,getLocalYearStartInputValue} from "./date";

describe("local date input helpers",()=>{
 it("formats a local calendar date without changing its day",()=>{
  const localDate=new Date(2026,11,23,12,0,0);
  expect(getLocalDateInputValue(0,localDate)).toBe("2026-12-23");
 });
 it("supports offsets across month and year boundaries",()=>{
  const localDate=new Date(2026,11,31,12,0,0);
  expect(getLocalDateInputValue(1,localDate)).toBe("2027-01-01");
  expect(getLocalDateInputValue(7,localDate)).toBe("2027-01-07");
 });
 it("returns the local month and year start",()=>{
  const localDate=new Date(2026,11,23,12,0,0);
  expect(getLocalMonthStartInputValue(localDate)).toBe("2026-12-01");
  expect(getLocalYearStartInputValue(localDate)).toBe("2026-01-01");
 });
});
