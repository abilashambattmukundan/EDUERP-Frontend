import { describe, expect, it } from "vitest";
import { encodeCsv, encodeCsvCell } from "./csv";

describe("CSV export encoding", () => {
  it("quotes cells and escapes embedded quotes", () => {
    expect(encodeCsvCell('A "quoted" value')).toBe('"A ""quoted"" value"');
  });

  it("neutralises spreadsheet formula prefixes", () => {
    for (const value of ["=1+1", "+SUM(A1:A2)", "-1+1", "@SUM(A1)", "  =HYPERLINK(\"https://example.test\")", "\t=1+1", "\uFEFF=1+1"]) {
      expect(encodeCsvCell(value)).toBe('"' + "'" + value.replace(/"/g, '""') + '"');
    }
  });

  it("preserves ordinary values and empty cells", () => {
    expect(encodeCsvCell("North Campus")).toBe('"North Campus"');
    expect(encodeCsvCell(0)).toBe('"0"');
    expect(encodeCsvCell(null)).toBe('""');
  });

  it("encodes a complete CSV while retaining commas and line breaks inside quoted cells", () => {
    expect(encodeCsv([["name", "note"], ["Asha", "Room 1, floor 2"], ["Ravi", "line one\nline two"]]))
      .toBe('"name","note"\r\n"Asha","Room 1, floor 2"\r\n"Ravi","line one\nline two"');
  });
});
