import assert from "node:assert/strict";
import { renderReportTemplate } from "../src/modules/heatmap/reportTemplate.ts";

const template = `---
title: "template-daily"
type: note
created: 2026-07-17
updated: 2026-07-17
---

{{title}} {{date:YYYY/MM/DD}}`;

const content = renderReportTemplate(
  template,
  "raw/reports/2026/12/2026-12-13.md",
  new Date(2026, 11, 13),
  new Date(2026, 11, 13)
);

assert.match(content, /^title: "2026-12-13"$/m);
assert.match(content, /^created: 2026-12-13$/m);
assert.match(content, /^updated: 2026-12-13$/m);
assert.match(content, /\n2026-12-13 2026\/12\/13$/);

console.log("report-template checks passed");
