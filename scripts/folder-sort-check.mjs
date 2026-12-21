import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  findFolderSortRule,
  sortByFileName,
  sortByProperty,
} from "../src/modules/folder-sort/rules.ts";

const sortServiceSource = readFileSync(
  new URL("../src/modules/folder-sort/FileExplorerSortService.ts", import.meta.url),
  "utf8"
);
assert.match(sortServiceSource, /getSortedFolderItems/);
assert.doesNotMatch(sortServiceSource, /MutationObserver|appendChild|insertBefore/);

const mainSource = readFileSync(new URL("../src/main.ts", import.meta.url), "utf8");
assert.match(mainSource, /workspace\.on\("layout-change"[\s\S]{0,120}patchViews/);

const rules = [
  { folder: "raw", property: "priority", direction: "desc" },
  { folder: "raw/private", property: "created", direction: "desc" },
];
assert.equal(findFolderSortRule("raw/private/notes", rules)?.property, "created");
assert.equal(findFolderSortRule("wiki", rules), undefined);

const byName = sortByFileName([
  { path: "folder/第10篇.md", name: "第10篇", value: null },
  { path: "folder/第2篇.md", name: "第2篇", value: null },
  { path: "folder/第1篇.md", name: "第1篇", value: null },
]);
assert.deepEqual(byName.map((entry) => entry.name), ["第1篇", "第2篇", "第10篇"]);

const numeric = sortByProperty([
  { path: "a.md", name: "a", value: 2 },
  { path: "b.md", name: "b", value: 10 },
  { path: "c.md", name: "c", value: null },
], "desc");
assert.deepEqual(numeric.map((entry) => entry.name), ["b", "a", "c"]);

const dates = sortByProperty([
  { path: "a.md", name: "a", value: "2026-12-18" },
  { path: "b.md", name: "b", value: "2026-12-19" },
  { path: "c.md", name: "c", value: "bad-date" },
], "asc");
assert.deepEqual(dates.map((entry) => entry.name), ["a", "b", "c"]);

console.log("folder-sort checks passed");
