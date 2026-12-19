import assert from "node:assert/strict";
import {
  findFolderTemplateRule,
  isReportDirectoryPath,
  matchPathSuggestions,
  replaceFrontmatterTitle,
  renderFolderTemplate,
  updateFrontmatterUpdated,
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
assert.deepEqual(
  matchPathSuggestions(["raw/private/秦", "raw/private/诸子百家", "raw/templates/note"], "诸子"),
  ["raw/private/诸子百家"]
);
assert.deepEqual(
  matchPathSuggestions(["raw/a", "raw/ab", "wiki/a"], "a").slice(0, 2),
  ["raw/a", "raw/ab"]
);
assert.equal(
  replaceFrontmatterTitle('---\ntitle: "旧文件名"\ntype: note\n---\n\n# 正文', "旧文件名", "新文件名"),
  '---\ntitle: "新文件名"\ntype: note\n---\n\n# 正文'
);
assert.equal(
  replaceFrontmatterTitle('---\ntitle: "旧文件名"\n---\n\n# 旧文件名', "旧文件名", "新文件名"),
  '---\ntitle: "新文件名"\n---\n\n# 新文件名'
);
assert.equal(
  replaceFrontmatterTitle('---\ntitle: "自定义标题"\n---', "旧文件名", "新文件名"),
  '---\ntitle: "自定义标题"\n---'
);
assert.equal(
  replaceFrontmatterTitle('---\ntitle: "自定义标题"\n---\n\n# 旧文件名', "旧文件名", "新文件名"),
  '---\ntitle: "自定义标题"\n---\n\n# 新文件名'
);
assert.equal(
  updateFrontmatterUpdated("---\nupdated: 2026-01-01\n---\n正文", new Date(2026, 11, 19)),
  "---\nupdated: 2026-12-19\n---\n正文"
);
assert.equal(
  updateFrontmatterUpdated(
    '---\nupdated:\n  "{ date:YYYY-MM-DD }":\n---',
    new Date(2026, 11, 19)
  ),
  "---\nupdated: 2026-12-19\n---"
);
assert.equal(
  updateFrontmatterUpdated('---\nupdated: "{{date:YYYY-MM-DD}}"\n---', new Date(2026, 11, 19)),
  '---\nupdated: "{{date:YYYY-MM-DD}}"\n---'
);

console.log("folder-templates checks passed");
