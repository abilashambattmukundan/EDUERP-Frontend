// Spreadsheet programs may ignore leading control characters before formula prefixes.
// eslint-disable-next-line no-control-regex
const FORMULA_PREFIX = /^[\u0000-\u0020\uFEFF]*[=+\-@]/;

export function encodeCsvCell(value: unknown): string {
  const raw = String(value ?? "");
  const safe = FORMULA_PREFIX.test(raw) ? `'${raw}` : raw;
  return '"' + safe.replace(/"/g, '""') + '"';
}

export function encodeCsv(rows: readonly (readonly unknown[])[]): string {
  return rows.map(row => row.map(encodeCsvCell).join(",")).join("\r\n");
}

export function downloadCsv(filename: string, rows: readonly (readonly unknown[])[]): void {
  const blob = new Blob(["\uFEFF", encodeCsv(rows)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.hidden = true;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
