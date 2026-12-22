import {readFileSync} from "node:fs";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {describe,expect,it} from "vitest";
import {modules} from "../../data/modules";
import {AcademicCommunityWorkbench} from "./AcademicCommunityWorkbench";
import {AcademicFinanceWorkbench} from "./AcademicFinanceWorkbench";
import {AdmissionsLifecycleWorkbench} from "./AdmissionsLifecycleWorkbench";
import {AttendanceAssessmentWorkbench} from "./AttendanceAssessmentWorkbench";
import {EngagementGovernanceWorkbench} from "./EngagementGovernanceWorkbench";
import {GovernanceReportingWorkbench} from "./GovernanceReportingWorkbench";
import {InstitutionIdentityWorkbench} from "./InstitutionIdentityWorkbench";
import {LearningOperationsWorkbench} from "./LearningOperationsWorkbench";
import {ModuleOperationsConsole} from "./ModuleOperationsConsole";
import {ModuleRequirementAuditPanel} from "./ModuleRequirementAuditPanel";
import {ModuleWorkspacePanel} from "./ModuleWorkspacePanel";
import {OperationsInsightsWorkbench} from "./OperationsInsightsWorkbench";
import {PerformanceComplianceWorkbench} from "./PerformanceComplianceWorkbench";
import {VisitsEngagementSupportWorkbench} from "./VisitsEngagementSupportWorkbench";

const specialistWorkbenches=[
 AcademicFinanceWorkbench,
 AdmissionsLifecycleWorkbench,
 AttendanceAssessmentWorkbench,
 LearningOperationsWorkbench,
 EngagementGovernanceWorkbench,
 AcademicCommunityWorkbench,
 OperationsInsightsWorkbench,
 PerformanceComplianceWorkbench,
 VisitsEngagementSupportWorkbench,
 InstitutionIdentityWorkbench,
 GovernanceReportingWorkbench
];

describe("Phase 3 specialist workbench rendering",()=>{
 it("renders the shared operational and requirement panels for all 44 modules",()=>{
  for(const module of modules){
   const workspace=renderToStaticMarkup(createElement(ModuleWorkspacePanel,{module,onCreate:()=>{}}));
   const operations=renderToStaticMarkup(createElement(ModuleOperationsConsole,{module,onCreate:()=>{},recordCount:0}));
   const requirements=renderToStaticMarkup(createElement(ModuleRequirementAuditPanel,{module}));
   expect(workspace,module.code+" workspace panel").not.toBe("");
   expect(operations,module.code+" operations console").not.toBe("");
   expect(requirements,module.code+" requirement panel").not.toBe("");
  }
 });

 it("renders every specialist workbench against the complete module catalogue without runtime errors",()=>{
  for(const module of modules){
   for(const Workbench of specialistWorkbenches){
    const markup=renderToStaticMarkup(createElement(Workbench,{module}));
    expect(typeof markup,module.code+" "+Workbench.name).toBe("string");
   }
  }
 });

 it("renders dedicated workflows for every module assigned to a specialist workbench",()=>{
  const expected:Record<string,string[]>={
   "EDU-011":["AcademicFinanceWorkbench"],
   "EDU-012":["AcademicFinanceWorkbench"],
   "EDU-014":["AcademicFinanceWorkbench"],
   "EDU-015":["AcademicFinanceWorkbench"],
   "EDU-019":["AcademicFinanceWorkbench"],
   "EDU-020":["AcademicFinanceWorkbench"],
   "EDU-001":["InstitutionIdentityWorkbench"],
   "EDU-002":["InstitutionIdentityWorkbench"],
   "EDU-003":["InstitutionIdentityWorkbench"],
   "EDU-004":["InstitutionIdentityWorkbench"],
   "EDU-005":["AdmissionsLifecycleWorkbench"],
   "EDU-006":["AdmissionsLifecycleWorkbench"],
   "EDU-007":["AttendanceAssessmentWorkbench"],
   "EDU-008":["AdmissionsLifecycleWorkbench"],
   "EDU-009":["AdmissionsLifecycleWorkbench"],
   "EDU-010":["InstitutionIdentityWorkbench"],
   "EDU-012":["AttendanceAssessmentWorkbench"],
   "EDU-013":["AttendanceAssessmentWorkbench"],
   "EDU-014":["AttendanceAssessmentWorkbench"],
   "EDU-015":["AttendanceAssessmentWorkbench"],
   "EDU-016":["LearningOperationsWorkbench"],
   "EDU-017":["LearningOperationsWorkbench"],
   "EDU-018":["LearningOperationsWorkbench"],
   "EDU-019":["LearningOperationsWorkbench"],
   "EDU-021":["EngagementGovernanceWorkbench"],
   "EDU-022":["EngagementGovernanceWorkbench"],
   "EDU-023":["EngagementGovernanceWorkbench"],
   "EDU-024":["EngagementGovernanceWorkbench"],
   "EDU-025":["EngagementGovernanceWorkbench"],
   "EDU-026":["AcademicCommunityWorkbench"],
   "EDU-027":["AcademicCommunityWorkbench"],
   "EDU-028":["AcademicCommunityWorkbench"],
   "EDU-029":["AcademicCommunityWorkbench"],
   "EDU-030":["AcademicCommunityWorkbench"],
   "EDU-031":["OperationsInsightsWorkbench"],
   "EDU-032":["OperationsInsightsWorkbench"],
   "EDU-033":["OperationsInsightsWorkbench"],
   "EDU-034":["OperationsInsightsWorkbench"],
   "EDU-035":["OperationsInsightsWorkbench"],
   "EDU-036":["PerformanceComplianceWorkbench"],
   "EDU-037":["PerformanceComplianceWorkbench"],
   "EDU-038":["PerformanceComplianceWorkbench"],
   "EDU-039":["PerformanceComplianceWorkbench"],
   "EDU-040":["PerformanceComplianceWorkbench"],
   "EDU-041":["VisitsEngagementSupportWorkbench"],
   "EDU-042":["VisitsEngagementSupportWorkbench"],
   "EDU-043":["VisitsEngagementSupportWorkbench"],
   "EDU-044":["VisitsEngagementSupportWorkbench"]
  };
  const byName=new Map(specialistWorkbenches.map(component=>[component.name,component]));
  for(const [code,names] of Object.entries(expected)){
   const module=modules.find(item=>item.code===code);
   expect(module,code+" must exist").toBeTruthy();
   if(!module)continue;
   for(const name of names){
    const component=byName.get(name);
    expect(component,name+" must be registered").toBeTruthy();
    if(component)expect(renderToStaticMarkup(createElement(component,{module})),code+" "+name).not.toBe("");
   }
  }
  expect(Object.keys(expected)).toHaveLength(44);
 });

 it("keeps responsive and keyboard-accessibility safeguards in the shared UI stylesheet",()=>{
  const styles=readFileSync(new URL("../../styles.css",import.meta.url),"utf8");
  expect(styles).toContain(":focus-visible");
  expect(styles).toContain(".skip-link:focus");
  expect(styles).toContain("@media(max-width:600px)");
  expect(styles).toContain("@media(max-width:650px)");
  expect(styles).toContain("@media(max-width:900px)");
  expect(styles).toContain("@media(prefers-reduced-motion:reduce)");
 });
});
