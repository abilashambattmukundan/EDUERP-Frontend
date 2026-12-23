import{describe,expect,it}from"vitest";
import{ApiRequestError}from"./api";
describe("API request error classification",()=>{
 it("distinguishes expired sessions and permission denials",()=>{
  expect(new ApiRequestError("Unauthorized","unauthenticated",[],undefined,false,401).kind).toBe("unauthenticated");
  expect(new ApiRequestError("Forbidden","forbidden",[],undefined,false,403).kind).toBe("forbidden");
 });
 it("distinguishes validation and concurrent update conflicts",()=>{
  expect(new ApiRequestError("Validation failed","validation",[],undefined,false,422).kind).toBe("validation");
  expect(new ApiRequestError("Stale record","conflict",[],undefined,false,409).kind).toBe("conflict");
 });
 it("classifies offline, rate-limit and service-unavailable failures",()=>{
  expect(new ApiRequestError("Offline","offline",[],undefined,true,undefined,true).kind).toBe("offline");
  expect(new ApiRequestError("Slow down","rate-limited",[],undefined,true,429).kind).toBe("rate-limited");
  expect(new ApiRequestError("Unavailable","unavailable",[],undefined,true,503).kind).toBe("unavailable");
 });
});
