import { describe, expect, it } from "vitest";
import { modules } from "./modules";
import {
  moduleHasWorkbench,
  moduleWorkbenchRegistry,
  type SpecialistWorkbenchKey,
} from "./moduleWorkbenchRegistry";

const expectedRegistry: Record<string, readonly SpecialistWorkbenchKey[]> = {
  "EDU-001": ["institution-identity"],
  "EDU-002": ["institution-identity"],
  "EDU-003": ["institution-identity"],
  "EDU-004": ["institution-identity"],
  "EDU-005": ["admissions-lifecycle"],
  "EDU-006": ["admissions-lifecycle"],
  "EDU-007": ["attendance-assessment"],
  "EDU-008": ["employee-lifecycle"],
  "EDU-009": ["employee-lifecycle"],
  "EDU-010": ["institution-identity"],
  "EDU-011": ["academic-finance"],
  "EDU-012": ["academic-finance", "attendance-assessment"],
  "EDU-013": ["attendance-assessment"],
  "EDU-014": ["academic-finance", "attendance-assessment"],
  "EDU-015": ["academic-finance", "attendance-assessment"],
  "EDU-016": ["learning-operations"],
  "EDU-017": ["learning-operations"],
  "EDU-018": ["learning-operations"],
  "EDU-019": ["finance-operations", "learning-operations"],
  "EDU-020": ["finance-operations"],
  "EDU-021": ["engagement-governance"],
  "EDU-022": ["engagement-governance"],
  "EDU-023": ["engagement-governance"],
  "EDU-024": ["engagement-governance", "governance-reporting"],
  "EDU-025": ["engagement-governance", "governance-reporting", "operations-control"],
  "EDU-026": ["academic-community"],
  "EDU-027": ["academic-community"],
  "EDU-028": ["academic-community"],
  "EDU-029": ["academic-community", "governance-reporting", "operations-control"],
  "EDU-030": ["academic-community"],
  "EDU-031": ["operations-insights"],
  "EDU-032": ["operations-insights"],
  "EDU-033": ["operations-insights"],
  "EDU-034": ["operations-insights", "operations-control"],
  "EDU-035": ["operations-insights", "governance-reporting", "operations-control"],
  "EDU-036": ["performance-compliance", "operations-control"],
  "EDU-037": ["performance-compliance"],
  "EDU-038": ["performance-compliance"],
  "EDU-039": ["performance-compliance"],
  "EDU-040": ["performance-compliance"],
  "EDU-041": ["visits-engagement-support"],
  "EDU-042": ["visits-engagement-support"],
  "EDU-043": ["visits-engagement-support"],
  "EDU-044": ["visits-engagement-support"],
};

describe("module specialist workbench registry", () => {
  it("maps every one of the 44 modules to the specialist workbench its component supports", () => {
    expect(modules).toHaveLength(44);
    expect(Object.keys(moduleWorkbenchRegistry).sort()).toEqual(
      modules.map(module => module.code).sort(),
    );
    expect(moduleWorkbenchRegistry).toEqual(expectedRegistry);
  });

  it("returns true for every specialist explicitly assigned to each module", () => {
    for (const [moduleCode, workbenches] of Object.entries(expectedRegistry)) {
      for (const workbench of workbenches) {
        expect(moduleHasWorkbench(moduleCode, workbench), moduleCode + " " + workbench).toBe(true);
      }
    }
  });

  it("returns false for unknown module and specialist identifiers", () => {
    const workbenches: SpecialistWorkbenchKey[] = [
      "institution-identity",
      "employee-lifecycle",
      "admissions-lifecycle",
      "attendance-assessment",
      "academic-finance",
      "finance-operations",
      "learning-operations",
      "engagement-governance",
      "academic-community",
      "operations-insights",
      "performance-compliance",
      "visits-engagement-support",
      "governance-reporting",
      "operations-control",
    ];
    for (const workbench of workbenches) {
      expect(moduleHasWorkbench("EDU-999", workbench)).toBe(false);
    }
  });
});
