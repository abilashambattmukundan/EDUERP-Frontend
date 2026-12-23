import {defineConfig,devices} from "@playwright/test";
const demoStorageState={
 cookies:[],
 origins:[{
  origin:"http://127.0.0.1:4173",
  localStorage:[{
   name:"forma.demo-session.v1",
   value:JSON.stringify({accountId:"institution-admin",createdAt:"2026-12-23T00:00:00.000Z"})
  }]
 }]
};
export default defineConfig({
 testDir:"./e2e",testMatch:"**/*.pw.ts",outputDir:"test-results",preserveOutput:"always",
 fullyParallel:true,reporter:"list",
 use:{baseURL:"http://127.0.0.1:4173",storageState:demoStorageState,trace:"retain-on-failure",screenshot:"only-on-failure"},
 projects:[{name:"chromium",use:{...devices["Desktop Chrome"]}}],
 webServer:{command:"npm run dev -- --host 127.0.0.1 --port 4173",url:"http://127.0.0.1:4173",reuseExistingServer:!process.env.CI,timeout:120000}
});
