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

export function matchPathSuggestions(values: Iterable<string>, query: string): string[] {
  const normalized = normalizeVaultPath(query).toLowerCase();
  return [...values]
    .filter((value) => !normalized || value.toLowerCase().includes(normalized))
    .sort((a, b) => {
      const aStarts = a.toLowerCase().startsWith(normalized) ? 0 : 1;
      const bStarts = b.toLowerCase().startsWith(normalized) ? 0 : 1;
      return aStarts - bStarts || a.localeCompare(b);
    });
}

export function replaceFrontmatterTitle(
  content: string,
  expectedTitle: string,
  nextTitle: string
): string {
  let result = content;
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (frontmatter) {
    const titleLine = frontmatter[1].match(/^title:\s*(.*?)\s*$/m);
    if (titleLine) {
      const raw = titleLine[1].trim();
      let current = raw;
      if (raw.startsWith("\"") && raw.endsWith("\"")) {
        try {
          current = JSON.parse(raw);
        } catch {
          current = raw;
        }
      } else if (raw.startsWith("'") && raw.endsWith("'")) {
        current = raw.slice(1, -1).replace(/''/g, "'");
      }
      if (current === expectedTitle) {
        const fields = frontmatter[1].replace(
          /^title:\s*.*$/m,
          `title: ${JSON.stringify(nextTitle)}`
        );
        result = result.replace(frontmatter[0], `---\n${fields}\n---`);
      }
    }
  }

  const escapedOldTitle = expectedTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return result.replace(
    new RegExp(`^#\\s+${escapedOldTitle}\\s*$`, "gm"),
    `# ${nextTitle}`
  );
}

export function updateFrontmatterUpdated(content: string, date = new Date()): string {
  if (content.includes("{{date") || content.includes("{{title}}")) return content;

  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) return content;

  const updatedLine = /^updated:[^\r\n]*(?:\r?\n[ \t]+[^\r\n]*)*/m;
  if (!updatedLine.test(frontmatter[1])) return content;

  const fields = frontmatter[1].replace(
    updatedLine,
    `updated: ${formatMomentDate(date, "YYYY-MM-DD")}`
  );
  return content.replace(frontmatter[0], `---\n${fields}\n---`);
}
