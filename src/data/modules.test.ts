import {describe,expect,it} from "vitest";
import {modules} from "./modules";
import {roles,roleGroups,roleLabels,roleHome} from "../domain/access";
import {moduleApi} from "../services/moduleApi";
import {moduleWorkspaceConfig} from "../components/modules/ModuleWorkspacePanel";
import {moduleRequirementCoverage,commonRequirementCoverage} from "./requirementCoverage";
import {domainWorkflowSpecs} from "../components/modules/DomainWorkflowWorkbench";
import {AcademicFinanceWorkbench} from "../components/modules/AcademicFinanceWorkbench";
import {GovernanceReportingWorkbench} from "../components/modules/GovernanceReportingWorkbench";
import {ModuleOperationsConsole} from "../components/modules/ModuleOperationsConsole";
import {AsyncState} from "../components/ui/AsyncState";
import {PerformanceComplianceWorkbench} from "../components/modules/PerformanceComplianceWorkbench";
import {VisitsEngagementSupportWorkbench} from "../components/modules/VisitsEngagementSupportWorkbench";
import {InstitutionIdentityWorkbench} from "../components/modules/InstitutionIdentityWorkbench";

describe("Education ERP requirements catalogue",()=>{
  it("contains all 44 baseline functional modules in stable ID order",()=>{
    expect(modules).toHaveLength(44);
    expect(modules.map(item=>item.code)).toEqual(Array.from({length:44},(_,index)=>"EDU-"+String(index+1).padStart(3,"0")));
  });
  it("has unique route IDs and non-empty descriptions",()=>{
    expect(new Set(modules.map(item=>item.id)).size).toBe(44);
    for(const item of modules){expect(item.name.length).toBeGreaterThan(0);expect(item.description.length).toBeGreaterThan(10);}
  });
  it("defines fields and valid role assignments for every module",()=>{
    for(const item of modules){expect(item.fields.length).toBeGreaterThanOrEqual(7);expect(new Set(item.fields.map(field=>field.name)).size).toBe(item.fields.length);for(const field of item.fields){expect(["text","date","number","email","select"]).toContain(field.type);if(field.type==="select")expect(field.options?.length).toBeGreaterThan(0);}for(const role of item.roles)expect(roles).toContain(role);}
  });
  it("provides a label and a role group for every role",()=>{
    for(const role of roles){expect(roleLabels[role]).toBeTruthy();expect(roleGroups[role]).toContain(role);}
  });
  it("maps every functional module to a stable API resource family",()=>{
    for(const item of modules){
      expect(moduleApi.resourceFor(item.code)).toMatch(new RegExp("^/[a-z0-9/-]+$"));
    }
  });
  it("routes every role to a registered portal or an accessible module",()=>{
    const portalRoutes=["/app","/teacher","/student","/parent","/platform"];
    for(const role of roles){
      const target=roleHome[role];
      expect(target).toBeTruthy();
      if(!portalRoutes.includes(target)){
        const module=modules.find(item=>"/"+item.id===target);
        expect(module,role+" must have a valid home route").toBeTruthy();
        expect(module?.roles).toContain(role);
      }
    }
  });
  it("maps screens, actions, validations, workflows and reports for all 44 SRS modules",()=>{
    expect(Object.keys(moduleRequirementCoverage)).toHaveLength(44);
    for(const item of modules){
      const coverage=moduleRequirementCoverage[item.code];
      expect(coverage,item.code+" requirement map").toBeTruthy();
      if(!coverage) throw new Error("Missing requirement coverage for "+item.code);
      expect(coverage.screens.length).toBeGreaterThanOrEqual(5);
      expect(coverage.actions.length).toBeGreaterThanOrEqual(5);
      expect(coverage.validations.length).toBeGreaterThanOrEqual(4);
      expect(coverage.workflow.length).toBeGreaterThanOrEqual(5);
      expect(coverage.reports.length).toBeGreaterThanOrEqual(3);
    }
    expect(commonRequirementCoverage.map(item=>item.id)).toEqual(Array.from({length:10},(_,index)=>"FR-COM-"+String(index+1).padStart(3,"0")));
  });
  it("provides dedicated domain work areas and lifecycle actions for all 44 modules",()=>{
    expect(Object.keys(domainWorkflowSpecs)).toHaveLength(44);
    for(const item of modules){
      const domain=domainWorkflowSpecs[item.code];
      expect(domain,item.code+" domain workspace").toBeTruthy();
      if(!domain) throw new Error("Missing domain workspace for "+item.code);
      expect(domain.areas.length).toBeGreaterThanOrEqual(4);
      expect(domain.actions.length).toBeGreaterThanOrEqual(4);
      expect(domain.states.length).toBeGreaterThanOrEqual(3);
      expect(domain.evidence.length).toBeGreaterThan(10);
    }
  });
  it("registers the institution, CMS, identity, authorization and academic-structure workbench",()=>{expect(typeof InstitutionIdentityWorkbench).toBe("function");for(const code of ["EDU-001","EDU-002","EDU-003","EDU-004","EDU-010"])expect(modules.find(item=>item.code===code)).toBeTruthy();});
  it("registers specialist workbench components for the final eight module codes",()=>{
    expect(typeof PerformanceComplianceWorkbench).toBe("function");
    expect(typeof VisitsEngagementSupportWorkbench).toBe("function");
    for(const code of ["EDU-036","EDU-037","EDU-038","EDU-039","EDU-040","EDU-041","EDU-042","EDU-043","EDU-044"]){expect(modules.find(item=>item.code===code)).toBeTruthy();}
  });
  it("registers dedicated academic, finance, governance and reporting UI components",()=>{
    expect(typeof AcademicFinanceWorkbench).toBe("function");
    expect(typeof GovernanceReportingWorkbench).toBe("function");
    for(const code of ["EDU-011","EDU-012","EDU-014","EDU-015","EDU-019","EDU-020","EDU-024","EDU-025","EDU-029","EDU-035"]){
      expect(modules.find(item=>item.code===code),code+" must be a registered domain module").toBeTruthy();
    }
  });
  it("provides a tailored operational workspace for every module",()=>{
    expect(Object.keys(moduleWorkspaceConfig)).toHaveLength(44);
    for(const item of modules){
      const workspace=moduleWorkspaceConfig[item.code];
      expect(workspace, item.code+" workspace configuration").toBeTruthy();
      expect(workspace.focus.length).toBeGreaterThan(0);
      expect(workspace.steps.length).toBeGreaterThanOrEqual(4);
      expect(workspace.tasks.length).toBeGreaterThanOrEqual(3);
    }
  });
  it("provides a distinct actionable workspace definition for every module",()=>{
    expect(typeof ModuleOperationsConsole).toBe("function");
    expect(typeof AsyncState).toBe("function");
    for(const item of modules){
      const coverage=moduleRequirementCoverage[item.code];
      expect(new Set(coverage.screens).size).toBe(coverage.screens.length);
      expect(new Set(coverage.actions).size).toBe(coverage.actions.length);
      expect(new Set(coverage.validations).size).toBe(coverage.validations.length);
      expect(item.fields.length).toBeGreaterThanOrEqual(5);
      expect(coverage.actions.every(action=>action.trim().length>2)).toBe(true);
    }
  });
});
