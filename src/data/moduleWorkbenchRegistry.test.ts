import { describe, expect, it } from "vitest";
import { modules } from "./modules";
import { moduleHasWorkbench, moduleWorkbenchRegistry, type SpecialistWorkbenchKey } from "./moduleWorkbenchRegistry";

describe("module specialist workbench registry", () => {
  it("contains only known module codes", () => {
    const knownCodes = new Set(modules.map(module => module.code));
    expect(Object.keys(moduleWorkbenchRegistry).every(code => knownCodes.has(code))).toBe(true);
  });

  it("keeps the specialist component ownership aligned with module routes", () => {
    const expected: Record<string, SpecialistWorkbenchKey[]> = {
      "EDU-001": ["institution-identity"],
      "EDU-005": ["admissions"],
      "EDU-007": ["attendance-assessment"],
      "EDU-011": ["academic-finance"],
      "EDU-016": ["learning-operations"],
      "EDU-021": ["engagement-governance"],
      "EDU-026": ["academic-community"],
      "EDU-031": ["operations-insights"],
      "EDU-036": ["performance-compliance", "operations-control"],
      "EDU-041": ["visits-engagement-support"],
      "EDU-025": ["engagement-governance", "governance-reporting", "operations-control"],
      "EDU-029": ["academic-community", "governance-reporting", "operations-control"],
    };

    for (const [moduleCode, workbenches] of Object.entries(expected)) {
      for (const workbench of workbenches) {
        expect(moduleHasWorkbench(moduleCode, workbench), moduleCode + " " + workbench).toBe(true);
      }
    }
  });

  it("returns no specialist workbench for module codes without specialist controls", () => {
    const workbenches: SpecialistWorkbenchKey[] = [
      "institution-identity",
      "admissions",
      "attendance-assessment",
      "academic-finance",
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
      expect(moduleHasWorkbench("EDU-009", workbench)).toBe(false);
    }
  });

  it("maps all 44 module routes to an explicit code or the shared workflow base", () => {
    expect(modules).toHaveLength(44);
    expect(modules.every(module => module.code.startsWith("EDU-"))).toBe(true);
  });
});
