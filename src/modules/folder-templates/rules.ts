import { formatMomentDate } from "../../shared/formatDate.ts";
import type { FolderTemplateRule } from "./types.ts";

export function normalizeVaultPath(path: string): string {
  return path.trim().replace(/^\/+|\/+$/g, "");
}

export function findFolderTemplateRule(
  folder: string,
  rules: FolderTemplateRule[]
): FolderTemplateRule | undefined {
  const target = normalizeVaultPath(folder);
  let best: FolderTemplateRule | undefined;
  let bestLength = -1;

  for (const rule of rules) {
    const ruleFolder = normalizeVaultPath(rule.folder);
    if (!ruleFolder) continue;
    const matches = target === ruleFolder || target.startsWith(`${ruleFolder}/`);
    if (matches && ruleFolder.length >= bestLength) {
      best = rule;
      bestLength = ruleFolder.length;
    }
  }

  return best;
}

export function isReportDirectoryPath(path: string, directories: string[]): boolean {
  const target = normalizeVaultPath(path);
  return directories.some((directory) => {
    const reportDir = normalizeVaultPath(directory);
    return !!reportDir && (target === reportDir || target.startsWith(`${reportDir}/`));
  });
}

export function renderFolderTemplate(content: string, title: string, date = new Date()): string {
  return content
    .replace(/\{\{title\}\}/g, title)
    .replace(/\{\{date(?::([^}]+))?\}\}/g, (_match, format?: string) =>
      formatMomentDate(date, format || "YYYY-MM-DD")
    );
}
