import{createElement}from"react";
import{renderToStaticMarkup}from"react-dom/server";
import{describe,expect,it}from"vitest";
import{AsyncState}from"./AsyncState";
describe("AsyncState accessibility and actions",()=>{
 it("announces errors assertively and exposes retry and correlation details",()=>{
  const markup=renderToStaticMarkup(createElement(AsyncState,{state:"error",title:"Unable to load records",description:"The service is unavailable.",errorCode:"service-unavailable",correlationId:"corr-123",onRetry:()=>undefined}));
  expect(markup).toContain('role="alert"');expect(markup).toContain('aria-live="assertive"');expect(markup).toContain("Retry");expect(markup).toContain("corr-123");
 });
 it("announces access denial without a retry button",()=>{
  const markup=renderToStaticMarkup(createElement(AsyncState,{state:"denied",title:"Access denied"}));expect(markup).toContain('role="alert"');expect(markup).not.toContain("Retry");
 });
 it("marks busy loading states for assistive technology",()=>{
  const markup=renderToStaticMarkup(createElement(AsyncState,{state:"loading",title:"Loading attendance",retrying:true}));expect(markup).toContain('aria-busy="true"');expect(markup).toContain('role="status"');
 });
});
