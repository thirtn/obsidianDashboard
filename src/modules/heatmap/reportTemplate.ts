import { formatMomentDate } from "../../shared/formatDate.ts";

export function renderReportTemplate(
  template: string,
  reportPath: string,
  reportDate: Date,
  createdAt = new Date()
): string {
  const title = reportPath.split("/").pop()!.replace(/\.md$/i, "");
  let content = template
    .replace(/\{\{title\}\}/g, title)
    .replace(/\{\{date(?::([^}]+))?\}\}/g, (_match, format?: string) =>
      formatMomentDate(reportDate, format || "YYYY-MM-DD")
    );
  content = formatMomentDate(reportDate, content);

  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) return content;

  const createdDate = formatMomentDate(createdAt, "YYYY-MM-DD");
  const fields = frontmatter[1]
    .replace(/^title:\s*.*$/m, `title: ${JSON.stringify(title)}`)
    .replace(/^created:\s*.*$/m, `created: ${createdDate}`)
    .replace(/^updated:\s*.*$/m, `updated: ${createdDate}`);

  return content.replace(frontmatter[0], `---\n${fields}\n---`);
}
