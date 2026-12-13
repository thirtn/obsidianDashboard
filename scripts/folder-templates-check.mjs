import assert from "node:assert/strict";
import {
  findFolderTemplateRule,
  isReportDirectoryPath,
  renderFolderTemplate,
} from "../src/modules/folder-templates/rules.ts";

const rules = [
  { folder: "raw", templatePath: "templates/raw" },
  { folder: "raw/project", templatePath: "templates/project" },
  { folder: "raw/private", templatePath: "" },
];

assert.equal(findFolderTemplateRule("raw/project/notes", rules)?.templatePath, "templates/project");
assert.equal(findFolderTemplateRule("raw/project", rules)?.templatePath, "templates/project");
assert.equal(findFolderTemplateRule("raw/private", rules)?.templatePath, "");
assert.equal(findFolderTemplateRule("wiki", rules), undefined);
assert.equal(isReportDirectoryPath("raw/dayReport/2026/12/2026-12-13.md", ["raw/dayReport"]), true);
assert.equal(isReportDirectoryPath("raw/project/dayReport.md", ["raw/dayReport"]), false);
assert.equal(
  renderFolderTemplate("{{title}} {{date:YYYY/MM/DD}}", "note", new Date(2026, 11, 13)),
  "note 2026/12/13"
);

console.log("folder-templates checks passed");
