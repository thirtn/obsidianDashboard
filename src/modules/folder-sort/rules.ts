import type { FolderSortDirection, FolderSortRule } from "./types.ts";

export interface FolderSortEntry {
  path: string;
  name: string;
  value: unknown;
}

export function normalizeFolderPath(path: string): string {
  const normalized = path.trim().replace(/^\/+|\/+$/g, "");
  return normalized === "/" ? "" : normalized;
}

export function findFolderSortRule(
  folder: string,
  rules: FolderSortRule[]
): FolderSortRule | undefined {
  const target = normalizeFolderPath(folder);
  let best: FolderSortRule | undefined;
  let bestLength = -1;
  for (const rule of rules) {
    const ruleFolder = normalizeFolderPath(rule.folder);
    if (!ruleFolder || !rule.property.trim()) continue;
    const matches = target === ruleFolder || target.startsWith(`${ruleFolder}/`);
    if (matches && ruleFolder.length >= bestLength) {
      best = rule;
      bestLength = ruleFolder.length;
    }
  }
  return best;
}

export function sortByFileName(entries: FolderSortEntry[]): FolderSortEntry[] {
  return [...entries].sort((a, b) =>
    a.name.localeCompare(b.name, "zh-CN", { numeric: true, sensitivity: "base" })
  );
}

export function sortByProperty(
  entries: FolderSortEntry[],
  direction: FolderSortDirection
): FolderSortEntry[] {
  const kind = inferValueKind(entries.map((entry) => entry.value));
  return [...entries].sort((a, b) => {
    const aValue = parseValue(a.value, kind);
    const bValue = parseValue(b.value, kind);
    if (aValue === null && bValue === null) return compareNames(a.name, b.name);
    if (aValue === null) return 1;
    if (bValue === null) return -1;

    const compared = typeof aValue === "number" && typeof bValue === "number"
      ? aValue - bValue
      : String(aValue).localeCompare(String(bValue), "zh-CN", { numeric: true, sensitivity: "base" });
    if (compared !== 0) return direction === "desc" ? -compared : compared;
    return compareNames(a.name, b.name);
  });
}

export function formatSortValue(value: unknown): string {
  if (value == null || value === "") return "缺少属性";
  if (Array.isArray(value)) return value.join("、");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function compareNames(a: string, b: string): number {
  return a.localeCompare(b, "zh-CN", { numeric: true, sensitivity: "base" });
}

function isMissing(value: unknown): boolean {
  return value == null || (typeof value === "string" && value.trim() === "");
}

function toNumber(value: unknown): number | null {
  if (isMissing(value)) return null;
  const parsed = typeof value === "number" ? value : Number(String(value).trim());
  return Number.isFinite(parsed) ? parsed : null;
}

function toDate(value: unknown): number | null {
  if (isMissing(value)) return null;
  if (value instanceof Date) return Number.isFinite(value.getTime()) ? value.getTime() : null;
  const text = String(value).trim();
  const parsed = Date.parse(text);
  return Number.isFinite(parsed) ? parsed : null;
}

function toText(value: unknown): string | null {
  if (isMissing(value)) return null;
  if (Array.isArray(value)) return value.join("、");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

type ValueKind = "number" | "date" | "text";

function inferValueKind(values: unknown[]): ValueKind {
  const present = values.filter((value) => !isMissing(value));
  if (present.length > 0 && present.every((value) => toNumber(value) !== null)) return "number";
  if (present.length > 0 && present.every((value) => toDate(value) !== null)) return "date";
  return "text";
}

function parseValue(value: unknown, kind: ValueKind): number | string | null {
  if (kind === "number") return toNumber(value);
  if (kind === "date") return toDate(value);
  return toText(value);
}
