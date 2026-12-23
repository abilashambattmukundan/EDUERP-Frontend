import {createElement} from "react";
import {MemoryRouter} from "react-router-dom";
import {PhaseDeliveryCenter} from "../dashboard/PhaseDeliveryCenter";
import {RecordDetailPanel} from "./RecordDetailPanel";
import {InstitutionIdentityWorkbench} from "./InstitutionIdentityWorkbench";
import {OperationsControlWorkbench} from "./OperationsControlWorkbench";
import {renderToStaticMarkup} from "react-dom/server";
import {describe,expect,it} from "vitest";
import {modules} from "../../data/modules";
import {AcademicCommunityWorkbench} from "./AcademicCommunityWorkbench";
import {AcademicFinanceWorkbench} from "./AcademicFinanceWorkbench";
import {FinanceOperationsWorkbench} from "./FinanceOperationsWorkbench";
import {EmployeeLifecycleWorkbench} from "./EmployeeLifecycleWorkbench";
import {AdmissionsStudentLifecycleWorkbench} from "./AdmissionsStudentLifecycleWorkbench";
import {AttendanceAssessmentWorkbench} from "./AttendanceAssessmentWorkbench";
import {EngagementGovernanceWorkbench} from "./EngagementGovernanceWorkbench";
import {DomainWorkflowWorkbench,domainWorkflowSpecs} from "./DomainWorkflowWorkbench";
import {GovernanceReportingWorkbench} from "./GovernanceReportingWorkbench";
import {LearningOperationsWorkbench} from "./LearningOperationsWorkbench";
import {ModuleOperationsConsole} from "./ModuleOperationsConsole";
import {ModuleRequirementAuditPanel} from "./ModuleRequirementAuditPanel";
import {ModuleWorkspacePanel} from "./ModuleWorkspacePanel";
import {OperationsInsightsWorkbench} from "./OperationsInsightsWorkbench";
import {PerformanceComplianceWorkbench} from "./PerformanceComplianceWorkbench";
import {VisitsEngagementSupportWorkbench} from "./VisitsEngagementSupportWorkbench";

const specialistWorkbenches=[
 AcademicFinanceWorkbench,
 EmployeeLifecycleWorkbench,
 AdmissionsStudentLifecycleWorkbench,
 FinanceOperationsWorkbench,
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
 it("renders investigation, approval, report, backup and incident consoles for their module routes",()=>{
  const cases=[
   ["EDU-029","Investigation evidence & case history","Evidence register","Case activity history"],
   ["EDU-025","Approval routing & delegation","Decision history","Record delegation"],
   ["EDU-035","Report preview & schedule","Build report preview","Export configuration CSV"],
   ["EDU-034","Backup policy & restore evidence","Recovery acceptance checklist","Record restore-test evidence"],
   ["EDU-036","Incident register","Create incident","Severity"]
  ];
  for(const [code,...labels] of cases){
   const module=modules.find(item=>item.code===code);
   expect(module).toBeTruthy();
   const markup=renderToStaticMarkup(createElement(OperationsControlWorkbench,{module:module!})).replace(/&amp;/g,"&");
   for(const label of labels)expect(markup,code+" "+label).toContain(label);
  }
 });
 it("renders MFA enrollment and session management controls in the identity workbench",()=>{
  const identity=modules.find(module=>module.code==="EDU-003");
  expect(identity).toBeTruthy();
  const markup=renderToStaticMarkup(createElement(InstitutionIdentityWorkbench,{module:identity!}));
  expect(markup).toContain("Multi-factor authentication");
  expect(markup).toContain("Authenticator app");
  expect(markup).toContain("Prepare enrolment");
  expect(markup).toContain("Active sessions");
  expect(markup).toContain("Revoke");
  expect(markup).toContain("demo-only");
 });
 it("renders dedicated fee and payroll review workflows",()=>{
  const fees=modules.find(module=>module.code==="EDU-019");
  const payroll=modules.find(module=>module.code==="EDU-020");
  expect(fees).toBeTruthy();
  expect(payroll).toBeTruthy();
  const feeMarkup=renderToStaticMarkup(createElement(FinanceOperationsWorkbench,{module:fees!})).replace(/&amp;/g,"&");
  expect(feeMarkup).toContain("Fee plans, invoices & payment controls");
  expect(feeMarkup).toContain("Settlement reconciliation");
  expect(feeMarkup).toContain("Fee transaction register");
  expect(feeMarkup).toContain("OUTSTANDING");
  const payrollMarkup=renderToStaticMarkup(createElement(FinanceOperationsWorkbench,{module:payroll!})).replace(/&amp;/g,"&");
  expect(payrollMarkup).toContain("Payroll calculation & review batch");
  expect(payrollMarkup).toContain("Payroll review register");
  expect(payrollMarkup).toContain("Export review CSV");
  expect(payrollMarkup).toContain("statutory PF");
 });

 it("renders the full applicant intake and student lifecycle clearance/review workspaces",()=>{
  const admissions=modules.find(module=>module.code==="EDU-005");
  const students=modules.find(module=>module.code==="EDU-006");
  expect(admissions).toBeTruthy();
  expect(students).toBeTruthy();
  const admissionMarkup=renderToStaticMarkup(createElement(AdmissionsStudentLifecycleWorkbench,{module:admissions!}));
  expect(admissionMarkup).toContain("New applicant intake");
  expect(admissionMarkup).toContain("Required document verification");
  expect(admissionMarkup).toContain("Assess eligibility");
  expect(admissionMarkup).toContain("Application history");
  expect(admissionMarkup).toContain("No real application is submitted");
  const studentMarkup=renderToStaticMarkup(createElement(AdmissionsStudentLifecycleWorkbench,{module:students!})).replace(/&amp;/g,"&");
  expect(studentMarkup).toContain("Student profile & lifecycle requests");
  expect(studentMarkup).toContain("Required clearance checklist");
  expect(studentMarkup).toContain("Submit lifecycle request");
  expect(studentMarkup).toContain("Destination institution / class");
  expect(studentMarkup).toContain("durable audit");
 });

 it("renders staged employee onboarding and two-level HR request review",()=>{
  const employees=modules.find(module=>module.code==="EDU-008");
  const hrms=modules.find(module=>module.code==="EDU-009");
  expect(employees).toBeTruthy();
  expect(hrms).toBeTruthy();
  const onboarding=renderToStaticMarkup(createElement(EmployeeLifecycleWorkbench,{module:employees!}));
  expect(onboarding).toContain("Employee onboarding &amp; separation control");
  expect(onboarding).toContain("Mandatory onboarding evidence");
  expect(onboarding).toContain("Submit onboarding");
  const requests=renderToStaticMarkup(createElement(EmployeeLifecycleWorkbench,{module:hrms!}));
  expect(requests).toContain("Leave, shift &amp; attendance requests");
  expect(requests).toContain("Manager approve");
  expect(requests).toContain("HR approve");
  expect(requests).toContain("Close approved request");
 });

 it("renders attendance correction, QR redemption, exam readiness and result governance states",()=>{
  const attendance=modules.find(module=>module.code==="EDU-012");
  const qr=modules.find(module=>module.code==="EDU-013");
  const exams=modules.find(module=>module.code==="EDU-014");
  const results=modules.find(module=>module.code==="EDU-015");
  expect(attendance).toBeTruthy();
  expect(qr).toBeTruthy();
  expect(exams).toBeTruthy();
  expect(results).toBeTruthy();
  const attendanceMarkup=renderToStaticMarkup(createElement(AttendanceAssessmentWorkbench,{module:attendance!})).replace(/&amp;/g,"&");
  expect(attendanceMarkup).toContain("Attendance session, correction approval & locking");
  expect(attendanceMarkup).toContain("Evidence reference");
  expect(attendanceMarkup).toContain("Approve correction");
  const qrMarkup=renderToStaticMarkup(createElement(AttendanceAssessmentWorkbench,{module:qr!}));
  expect(qrMarkup).toContain("Device-bound credential issuance &amp; one-time redemption");
  expect(qrMarkup).toContain("Redeem once");
  const examMarkup=renderToStaticMarkup(createElement(AttendanceAssessmentWorkbench,{module:exams!})).replace(/&amp;/g,"&");
  expect(examMarkup).toContain("Examination setup, question bank &amp; invigilation readiness");
  expect(examMarkup).toContain("Candidate accommodations and accessible room ready");
  const resultMarkup=renderToStaticMarkup(createElement(AttendanceAssessmentWorkbench,{module:results!})).replace(/&amp;/g,"&");
  expect(resultMarkup).toContain("Result submission, independent moderation &amp; publication");
  expect(resultMarkup).toContain("Request revaluation");
 });

 it("renders structured detail panels for every module field and supports close and edit actions",()=>{
  for(const module of modules){
   const record={id:"DEMO-"+module.code,values:Object.fromEntries(module.fields.map(field=>[field.name,"Sample "+field.label]))};
   const markup=renderToStaticMarkup(createElement(RecordDetailPanel,{module,record,onClose:()=>{},onEdit:()=>{}})).replace(/&amp;/g,"&");
   expect(markup,module.code+" detail heading").toContain(module.name);
   expect(markup,module.code+" record reference").toContain(record.id);
   for(const field of module.fields)expect(markup,module.code+" "+field.label).toContain(field.label);
   expect(markup.replace(/&amp;/g,"&")).toContain("Evidence & controls");
  }
 });
 it("renders the all-phase UI delivery center with ten phases and explicit frontend-only boundaries",()=>{
  const markup=renderToStaticMarkup(createElement(MemoryRouter,null,createElement(PhaseDeliveryCenter)));
  expect(markup).toContain("All-phase UI completion");
  expect(markup).toContain("Authentication and access experience");
  expect(markup).toContain("Production acceptance and release experience");
  expect(markup).toContain("backend later");
 });
 it("renders a dedicated domain workflow with screens, actions, states and evidence for all 44 modules",()=>{
  expect(Object.keys(domainWorkflowSpecs)).toHaveLength(44);
  for(const module of modules){
   const spec=domainWorkflowSpecs[module.code];
   expect(spec,module.code+" domain specification").toBeTruthy();
   expect(spec?.areas.length,module.code+" work areas").toBeGreaterThanOrEqual(4);
   expect(spec?.actions.length,module.code+" actions").toBeGreaterThanOrEqual(4);
   expect(spec?.states.length,module.code+" lifecycle states").toBeGreaterThanOrEqual(3);
   expect(spec?.evidence,module.code+" evidence").toBeTruthy();
   const markup=renderToStaticMarkup(createElement(DomainWorkflowWorkbench,{module,onCreate:()=>{}}));
   expect(markup.replace(/&amp;/g,"&"),module.code+" mounted domain workflow").toContain(module.name+" operations");
  }
 });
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
   "EDU-012":["AttendanceAssessmentWorkbench"],
   "EDU-014":["AttendanceAssessmentWorkbench"],
   "EDU-015":["AttendanceAssessmentWorkbench"],
   "EDU-019":["FinanceOperationsWorkbench"],
   "EDU-020":["FinanceOperationsWorkbench"],
   "EDU-001":["InstitutionIdentityWorkbench"],
   "EDU-002":["InstitutionIdentityWorkbench"],
   "EDU-003":["InstitutionIdentityWorkbench"],
   "EDU-004":["InstitutionIdentityWorkbench"],
   "EDU-005":["AdmissionsStudentLifecycleWorkbench"],
   "EDU-006":["AdmissionsStudentLifecycleWorkbench"],
   "EDU-007":["AttendanceAssessmentWorkbench"],
   "EDU-008":["EmployeeLifecycleWorkbench"],
   "EDU-009":["EmployeeLifecycleWorkbench"],
   "EDU-010":["InstitutionIdentityWorkbench"],
   "EDU-013":["AttendanceAssessmentWorkbench"],
   "EDU-016":["LearningOperationsWorkbench"],
   "EDU-017":["LearningOperationsWorkbench"],
   "EDU-018":["LearningOperationsWorkbench"],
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
});
