var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => LLMWikiDashboardPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian35 = require("obsidian");

// src/modules/heatmap/types.ts
var REPORT_LABELS = {
  daily: "\u65E5\u62A5",
  weekly: "\u5468\u62A5",
  monthly: "\u6708\u62A5",
  quarterly: "\u5B63\u62A5",
  yearly: "\u5E74\u62A5"
};

// src/modules/task-quickadd/types.ts
var DEFAULT_TASK_DEFAULTS = {
  urgent: "",
  normal: "",
  low: "",
  ongoing: "",
  ongoingPercent: "0"
};

// src/modules/folder-templates/types.ts
var DEFAULT_FOLDER_TEMPLATE_RULES = [];

// src/types.ts
var MODULE_IDS = [
  "file-stats",
  "folder-templates",
  "folder-sort",
  "heatmap",
  "llm-command",
  "operation-log",
  "git-sync",
  "remotely-save",
  "task-quickadd",
  "plugin-manage",
  "voice-transcription",
  "large-files"
];
var MODULE_LABELS = {
  "file-stats": "\u6587\u4EF6\u7EDF\u8BA1",
  heatmap: "\u5DE5\u4F5C\u70ED\u529B\u56FE",
  "folder-templates": "\u6587\u4EF6\u5939\u6A21\u677F",
  "folder-sort": "\u6587\u4EF6\u5939\u6392\u5E8F",
  "llm-command": "LLM \u6307\u4EE4\u6267\u884C",
  "operation-log": "\u64CD\u4F5C\u65E5\u5FD7",
  "git-sync": "Git \u540C\u6B65",
  "remotely-save": "\u4E91\u540C\u6B65\u8BB0\u5F55",
  "task-quickadd": "\u5FEB\u901F\u6DFB\u52A0\u4EFB\u52A1",
  "plugin-manage": "\u63D2\u4EF6\u7BA1\u7406",
  "voice-transcription": "\u8BED\u97F3\u8F6C\u6587\u5B57",
  "large-files": "\u5927\u6587\u4EF6"
};
function defaultModuleVisibility() {
  const all = Object.fromEntries(MODULE_IDS.map((id) => [id, true]));
  all["voice-transcription"] = false;
  return all;
}
var defaultReportConfigs = {
  daily: { enabled: true, confirmBeforeCreate: true, directory: "raw/dayReport", filenameFormat: "YYYY/MM/YYYY-MM-DD", templatePath: "raw/dayReport/template" },
  weekly: { enabled: false, confirmBeforeCreate: true, directory: "raw/weekReport", filenameFormat: "YYYY/MM/YYYY-[W]ww", templatePath: "raw/weekReport/template" },
  monthly: { enabled: false, confirmBeforeCreate: true, directory: "raw/monthReport", filenameFormat: "YYYY/MM/YYYY-MM", templatePath: "raw/monthReport/template" },
  quarterly: { enabled: false, confirmBeforeCreate: true, directory: "raw/quarterReport", filenameFormat: "YYYY/MM/YYYY-[Q]Q", templatePath: "raw/quarterReport/template" },
  yearly: { enabled: false, confirmBeforeCreate: true, directory: "raw/yearReport", filenameFormat: "YYYY/YYYY", templatePath: "raw/yearReport/template" }
};
var DEFAULT_SETTINGS = {
  apiBaseUrl: "https://api.openai.com/v1",
  apiKey: "",
  modelName: "gpt-4o",
  temperature: 0.7,
  maxTokens: 2048,
  tokenUsageApiUrl: "",
  tokenBalanceApiUrl: "",
  trackedFolders: ["raw", "wiki", "outputs", "concepts", "entities"],
  lastConnectionStatus: "untested",
  lastConnectionTime: "",
  reportConfigs: defaultReportConfigs,
  folderTemplatesEnabled: false,
  folderTemplateDefaultPath: "templates/note",
  folderTemplateRules: DEFAULT_FOLDER_TEMPLATE_RULES,
  folderSortRules: [],
  taskDefaults: DEFAULT_TASK_DEFAULTS,
  dashboardTitle: "Dashboard",
  dashboardDesc: "\u79B9\u601D\u5929\u4E0B\u6709\u6EBA\u8005\uFF0C\u7531\u5DF1\u6EBA\u4E4B\u4E5F\uFF1B\u7A37\u601D\u5929\u4E0B\u6709\u9965\u8005\uFF0C\u7531\u5DF1\u9965\u4E4B\u4E5F\u3002",
  gitEnabled: false,
  gitRemoteURL: "",
  gitRemoteName: "origin",
  gitBranchName: "main",
  gitUsername: "",
  gitPassword: "",
  gitAutoPushEnabled: false,
  gitAutoPushInterval: 30,
  gitPollInterval: 30,
  gitPushTimeout: 5,
  gitCommitTemplate: "auto: {{date}} {{time}}",
  moduleOrder: [
    "file-stats",
    "folder-templates",
    "folder-sort",
    "heatmap",
    "llm-command",
    "operation-log",
    "git-sync",
    "remotely-save",
    "task-quickadd",
    "plugin-manage",
    "large-files"
  ],
  moduleVisibility: defaultModuleVisibility(),
  moduleDeviceVisibility: {
    "file-stats": "both",
    "folder-templates": "both",
    "folder-sort": "both",
    "heatmap": "both",
    "llm-command": "both",
    "operation-log": "both",
    "git-sync": "both",
    "remotely-save": "both",
    "task-quickadd": "both",
    "plugin-manage": "both",
    "voice-transcription": "both",
    "large-files": "both"
  },
  openOnStartup: false,
  heatmapDataPath: ".dashboard/heatmap.json",
  tokenUsageDataPath: ".dashboard/token-usage.json",
  whisperModelName: "whisper-1",
  whisperApiBaseUrl: "",
  largeFilesMinSizeKB: 0,
  largeFilesMaxCount: 20
};

// src/ui/DashboardView.ts
var import_obsidian28 = require("obsidian");

// src/services/FileService.ts
var import_obsidian = require("obsidian");
var FileService = class {
  constructor(app) {
    this.app = app;
  }
  async getStats(trackedFolders) {
    var _a, _b;
    const allFiles = this.app.vault.getFiles();
    const total = allFiles.length;
    const folderStats = trackedFolders.map((folderPath) => {
      const count = this.countFilesInFolder(folderPath, allFiles);
      return { name: folderPath, count };
    });
    const mdFiles = allFiles.filter((f) => f.extension === "md");
    const linkedFiles = /* @__PURE__ */ new Set();
    const filesWithSource = /* @__PURE__ */ new Set();
    for (const file of mdFiles) {
      const cache = this.app.metadataCache.getFileCache(file);
      const links = (_a = cache == null ? void 0 : cache.links) != null ? _a : [];
      const embeds = (_b = cache == null ? void 0 : cache.embeds) != null ? _b : [];
      for (const link of [...links, ...embeds]) {
        const resolved = this.app.metadataCache.getFirstLinkpathDest(link.link, file.path);
        if (resolved)
          linkedFiles.add(resolved.path);
      }
      const fm = cache == null ? void 0 : cache.frontmatter;
      if (fm && (fm["source"] || fm["sources"] || fm["origin"])) {
        filesWithSource.add(file.path);
      }
    }
    const orphanFilesArr = mdFiles.filter((f) => !linkedFiles.has(f.path));
    const nosourceFilesArr = mdFiles.filter((f) => !filesWithSource.has(f.path));
    const orphanCount = orphanFilesArr.length;
    const nosourceCount = nosourceFilesArr.length;
    const emptyFilesArr = [];
    const maybeEmpty = mdFiles.filter((f) => f.stat.size === 0);
    for (const f of maybeEmpty)
      emptyFilesArr.push(f.path);
    const smallFiles = mdFiles.filter(
      (f) => f.stat.size > 0 && f.stat.size <= 256 && !emptyFilesArr.includes(f.path)
    );
    if (smallFiles.length > 0) {
      const checks = await Promise.all(
        smallFiles.map(async (f) => {
          const content = await this.app.vault.cachedRead(f);
          return content.trim().length === 0 ? f.path : null;
        })
      );
      for (const p of checks) {
        if (p)
          emptyFilesArr.push(p);
      }
    }
    const emptyCount = emptyFilesArr.length;
    const healthScore = this.calcHealthScore(mdFiles.length, orphanCount, nosourceCount, emptyCount);
    return {
      total,
      folderStats,
      orphanCount,
      nosourceCount,
      emptyCount,
      healthScore,
      orphanFiles: orphanFilesArr.map((f) => f.path),
      nosourceFiles: nosourceFilesArr.map((f) => f.path),
      emptyFilesList: emptyFilesArr
    };
  }
  countFilesInFolder(folderPath, _allFiles) {
    const folder = this.findFolder(folderPath);
    if (!folder)
      return 0;
    return this.countFilesRecursive(folder);
  }
  countFilesRecursive(folder) {
    let count = 0;
    for (const child of folder.children) {
      if (child instanceof import_obsidian.TFile)
        count++;
      else if (child instanceof import_obsidian.TFolder)
        count += this.countFilesRecursive(child);
    }
    return count;
  }
  findFolder(path) {
    const pathLower = path.toLowerCase();
    for (const f of this.app.vault.getAllLoadedFiles()) {
      if (f instanceof import_obsidian.TFolder && f.path.toLowerCase() === pathLower) {
        return f;
      }
    }
    return null;
  }
  calcHealthScore(total, orphan, nosource, empty) {
    if (total === 0)
      return 100;
    const score = 100 - orphan / total * 40 - nosource / total * 30 - empty / total * 30;
    return Math.max(0, Math.round(score));
  }
  getFolderPaths() {
    const paths = [];
    this.app.vault.getAllLoadedFiles().forEach((f) => {
      if (f instanceof import_obsidian.TFolder && f.path !== "/") {
        paths.push(f.path);
      }
    });
    return [...new Set(paths)].sort();
  }
  async openFile(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (file instanceof import_obsidian.TFile) {
      const leaf = this.app.workspace.getLeaf(false);
      await leaf.openFile(file);
    }
  }
  // ─── Recently modified files ──────────────────────────────────────────
  getRecentlyModified(limit = 5) {
    const mdFiles = this.app.vault.getFiles().filter((f) => f.extension === "md");
    return mdFiles.sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, limit).map((f) => ({ path: f.path, mtime: f.stat.mtime }));
  }
  getLatestInFolder(folderPrefix) {
    const prefix = folderPrefix.replace(/^\/+|\/+$/g, "") + "/";
    const files = this.app.vault.getFiles().filter((f2) => f2.path.startsWith(prefix)).sort((a, b) => b.stat.mtime - a.stat.mtime);
    if (files.length === 0)
      return null;
    const f = files[0];
    return { path: f.path, mtime: f.stat.mtime };
  }
  async toggleFolderInExplorer(name2) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
    let leaves = this.app.workspace.getLeavesOfType("file-explorer");
    if (leaves.length === 0) {
      const leaf = this.app.workspace.getLeftLeaf(false);
      if (leaf)
        await leaf.setViewState({ type: "file-explorer" });
      leaves = this.app.workspace.getLeavesOfType("file-explorer");
    }
    if (leaves.length === 0)
      return;
    const view = leaves[0].view;
    const fileItems = view.fileItems;
    if (!fileItems)
      return;
    const isMap = fileItems instanceof Map;
    const findKey = (target) => {
      if (isMap ? fileItems.has(target) : target in fileItems)
        return target;
      const lower = target.toLowerCase();
      const keys = isMap ? [...fileItems.keys()] : Object.keys(fileItems);
      for (const key of keys) {
        if (key.toLowerCase() === lower)
          return key;
      }
      return null;
    };
    const matchKey = findKey(name2);
    if (!matchKey)
      return;
    const item = isMap ? fileItems.get(matchKey) : fileItems[matchKey];
    if (!item)
      return;
    const findTreeComponent = (it) => {
      var _a2;
      if (!it)
        return null;
      if (typeof it.setCollapsed === "function")
        return it;
      const vc = it.vChildren;
      if (!vc)
        return null;
      if (typeof vc.setCollapsed === "function")
        return vc;
      for (const kid of (_a2 = vc._children) != null ? _a2 : []) {
        if (typeof kid.setCollapsed === "function")
          return kid;
      }
      return null;
    };
    const parts = matchKey.split("/");
    let ancPath = "";
    for (let i = 0; i < parts.length - 1; i++) {
      ancPath += (ancPath ? "/" : "") + parts[i];
      const ancItem = isMap ? fileItems.get(ancPath) : fileItems[ancPath];
      const anc = findTreeComponent(ancItem);
      if ((ancItem == null ? void 0 : ancItem.collapsed) && typeof (anc == null ? void 0 : anc.setCollapsed) === "function") {
        anc.setCollapsed(false);
        await new Promise((r) => setTimeout(r, 50));
        const nextPart = parts[i + 1].toLowerCase();
        const siblings = (_b = (_a = anc.vChildren) == null ? void 0 : _a._children) != null ? _b : [];
        for (const sib of siblings) {
          const sibName = (_e = (_d = (_c = sib == null ? void 0 : sib.file) == null ? void 0 : _c.name) == null ? void 0 : _d.toLowerCase()) != null ? _e : "";
          if (sibName && sibName !== nextPart && typeof sib.setCollapsed === "function") {
            sib.setCollapsed(true);
          }
        }
      }
    }
    const comp = findTreeComponent(item);
    if (comp && typeof comp.setCollapsed === "function") {
      comp.setCollapsed(!((_f = item.collapsed) != null ? _f : true));
    }
    await new Promise((r) => setTimeout(r, 300));
    const folder = this.findFolder(matchKey);
    if (folder) {
      try {
        const fe = (_h = (_g = this.app.internalPlugins) == null ? void 0 : _g.plugins) == null ? void 0 : _h["file-explorer"];
        if (typeof ((_i = fe == null ? void 0 : fe.instance) == null ? void 0 : _i.revealInFolder) === "function") {
          fe.instance.revealInFolder(folder);
          return;
        }
      } catch (e) {
      }
    }
    const explorerEl = (_k = (_j = leaves[0]) == null ? void 0 : _j.view) == null ? void 0 : _k.containerEl;
    if (!explorerEl)
      return;
    const items = explorerEl.querySelectorAll(".tree-item-self");
    for (let i = 0; i < items.length; i++) {
      if (items[i].getAttribute("data-path") === matchKey) {
        items[i].scrollIntoView({ block: "center" });
        return;
      }
    }
  }
};

// src/modules/operation-log/LogService.ts
var import_obsidian2 = require("obsidian");
var LogService = class {
  constructor(app) {
    this.app = app;
  }
  async getRecentLogs(count = 5) {
    const logFolder = this.app.vault.getAbstractFileByPath("wiki/log");
    if (!logFolder)
      return [];
    const logFiles = [];
    this.app.vault.getAllLoadedFiles().forEach((f) => {
      if (f instanceof import_obsidian2.TFile && f.path.startsWith("wiki/log/") && f.extension === "md") {
        logFiles.push(f);
      }
    });
    if (logFiles.length === 0)
      return [];
    logFiles.sort((a, b) => b.stat.mtime - a.stat.mtime);
    const entries = [];
    for (const file of logFiles) {
      if (entries.length >= count)
        break;
      const content = await this.app.vault.cachedRead(file);
      const parsed = this.parseLogFile(content, file.basename);
      entries.push(...parsed);
    }
    return entries.slice(0, count);
  }
  parseLogFile(content, filename) {
    const entries = [];
    const lines = content.split("\n").filter((l) => l.trim().length > 0);
    for (const line of lines) {
      entries.push(this.parseLine(line, filename));
    }
    return entries.reverse();
  }
  parseLine(line, filename) {
    const lower = line.toLowerCase();
    let type = "unknown";
    if (lower.includes("ingest"))
      type = "ingest";
    else if (lower.includes("query"))
      type = "query";
    else if (lower.includes("lint"))
      type = "lint";
    const timeMatch = line.match(/\[?(\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2})?)\]?/);
    const time = timeMatch ? timeMatch[1] : filename;
    const targetMatch = line.match(/(?:ingest|query|lint)[^\w]*([\w/\-. ]+)/i);
    const target = targetMatch ? targetMatch[1].trim() : line.slice(0, 40);
    return { type, target, time, raw: line };
  }
  async writeLog(type, target) {
    const now = /* @__PURE__ */ new Date();
    const dateStr = now.toISOString().slice(0, 10);
    const timeStr = now.toISOString().slice(11, 19);
    const line = `[${dateStr} ${timeStr}] ${type} ${target}`;
    const dirPath = "wiki/log";
    const filePath = `${dirPath}/${dateStr}.md`;
    try {
      const dir = this.app.vault.getAbstractFileByPath(dirPath);
      if (!dir) {
        await this.app.vault.createFolder(dirPath);
      }
      const file = this.app.vault.getAbstractFileByPath(filePath);
      if (file) {
        await this.app.vault.append(file, `
${line}`);
      } else {
        await this.app.vault.create(filePath, line);
      }
    } catch (e) {
    }
  }
};

// src/modules/llm-command/LLMService.ts
var import_obsidian4 = require("obsidian");

// src/services/VaultPersistenceService.ts
var import_obsidian3 = require("obsidian");
var VaultPersistenceService = class {
  constructor(app) {
    this.app = app;
  }
  async readJSON(path) {
    try {
      const file = this.app.vault.getAbstractFileByPath(path);
      if (!(file instanceof import_obsidian3.TFile))
        return null;
      const raw = await this.app.vault.read(file);
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }
  async writeJSON(path, data) {
    try {
      const dir = path.split("/").slice(0, -1).join("/");
      if (dir && !this.app.vault.getAbstractFileByPath(dir)) {
        const segs = dir.split("/");
        let acc = "";
        for (const seg of segs) {
          acc += (acc ? "/" : "") + seg;
          if (!this.app.vault.getAbstractFileByPath(acc)) {
            try {
              await this.app.vault.createFolder(acc);
            } catch (e) {
            }
          }
        }
      }
      const file = this.app.vault.getAbstractFileByPath(path);
      const json = JSON.stringify(data, null, 2);
      if (file instanceof import_obsidian3.TFile) {
        await this.app.vault.modify(file, json);
      } else {
        await this.app.vault.create(path, json);
      }
    } catch (e) {
    }
  }
  getLocalStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  setLocalStore(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
    }
  }
};

// src/modules/llm-command/LLMService.ts
var LOCAL_STORAGE_KEY = "llm-wiki-dashboard-token-usage";
var LLMService = class {
  constructor(app, settings, vaultPath) {
    this.settings = settings;
    this.persistence = new VaultPersistenceService(app);
    this.vaultPath = vaultPath || ".dashboard/token-usage.json";
  }
  updateSettings(settings) {
    this.settings = settings;
  }
  async executeCommand(command, input, onChunk, signal) {
    var _a, _b, _c, _d, _e, _f;
    if (onChunk) {
      return this.executeCommandStreaming(command, input, onChunk, signal);
    }
    const body = this.buildRequestBody(command, input, false);
    const resp = await (0, import_obsidian4.requestUrl)({
      url: `${this.settings.apiBaseUrl}/chat/completions`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.settings.apiKey}`
      },
      body: JSON.stringify(body),
      throw: false
    });
    this.throwOnErrorStatus(resp.status, resp.text);
    const data = resp.json;
    const content = (_d = (_c = (_b = (_a = data == null ? void 0 : data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) != null ? _d : "";
    const totalTokens = (_f = (_e = data == null ? void 0 : data.usage) == null ? void 0 : _e.total_tokens) != null ? _f : 0;
    if (totalTokens > 0)
      this.recordLocalTokens(totalTokens);
    return content;
  }
  buildRequestBody(command, input, stream) {
    var _a;
    const systemPrompts = {
      ingest: "You are a knowledge ingestion assistant. Process the following content and extract key information for the wiki.",
      query: "You are a wiki assistant. Answer the following question based on the knowledge base.",
      "lint-wiki": "You are a wiki linter. Review the following content and suggest improvements for clarity, structure, and completeness."
    };
    return {
      model: this.settings.modelName,
      temperature: this.settings.temperature,
      max_tokens: this.settings.maxTokens,
      stream,
      messages: [
        { role: "system", content: (_a = systemPrompts[command]) != null ? _a : "You are a helpful assistant." },
        { role: "user", content: input }
      ]
    };
  }
  throwOnErrorStatus(status, text) {
    if (status === 401)
      throw new Error("401: API Key \u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E");
    if (status === 429)
      throw new Error("429: \u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
    if (status === 408 || status === 504)
      throw new Error("\u8D85\u65F6: \u8BF7\u6C42\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
    if (status >= 500)
      throw new Error(`\u670D\u52A1\u5668\u9519\u8BEF (${status})\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5`);
    if (status !== 200)
      throw new Error(`\u8BF7\u6C42\u5931\u8D25 (${status}): ${text}`);
  }
  async executeCommandStreaming(command, input, onChunk, signal) {
    var _a, _b, _c, _d, _e, _f;
    const url = `${this.settings.apiBaseUrl}/chat/completions`;
    let resp;
    try {
      resp = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.settings.apiKey}`
        },
        body: JSON.stringify(this.buildRequestBody(command, input, true)),
        signal
      });
    } catch (e) {
      if ((e == null ? void 0 : e.name) === "AbortError")
        throw e;
      throw new Error("\u7F51\u7EDC\u9519\u8BEF: \u65E0\u6CD5\u8FDE\u63A5 API");
    }
    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      this.throwOnErrorStatus(resp.status, text);
    }
    if (!resp.body) {
      throw new Error("\u6D41\u5F0F\u54CD\u5E94\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5 API \u662F\u5426\u652F\u6301 stream");
    }
    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let full = "";
    let totalTokens = 0;
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done)
        break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = (_a = lines.pop()) != null ? _a : "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:"))
          continue;
        const payload = trimmed.slice(5).trim();
        if (!payload || payload === "[DONE]")
          continue;
        try {
          const json = JSON.parse(payload);
          const delta = (_e = (_d = (_c = (_b = json == null ? void 0 : json.choices) == null ? void 0 : _b[0]) == null ? void 0 : _c.delta) == null ? void 0 : _d.content) != null ? _e : "";
          if (delta) {
            full += delta;
            onChunk(delta);
          }
          const usage = (_f = json == null ? void 0 : json.usage) == null ? void 0 : _f.total_tokens;
          if (typeof usage === "number" && usage > 0)
            totalTokens = usage;
        } catch (e) {
        }
      }
    }
    if (totalTokens > 0) {
      this.recordLocalTokens(totalTokens);
    } else if (full.length > 0) {
      this.recordLocalTokens(Math.max(1, Math.ceil(full.length / 4)));
    }
    return full;
  }
  async testConnection() {
    const resp = await (0, import_obsidian4.requestUrl)({
      url: `${this.settings.apiBaseUrl}/models`,
      method: "GET",
      headers: { Authorization: `Bearer ${this.settings.apiKey}` },
      throw: false
    });
    if (resp.status === 401)
      throw new Error("401: API Key \u65E0\u6548");
    if (resp.status === 404)
      throw new Error("404: Base URL \u4E0D\u6B63\u786E");
    if (resp.status >= 400)
      throw new Error(`\u8FDE\u63A5\u5931\u8D25 (${resp.status})`);
  }
  async getTokenUsage() {
    var _a, _b, _c, _d;
    const hasUsageApi = !!this.settings.tokenUsageApiUrl;
    const hasBalanceApi = !!this.settings.tokenBalanceApiUrl;
    const localUsage = await this.getLocalTokenUsage();
    const [apiUsage, balanceInfo] = await Promise.all([
      hasUsageApi ? this.fetchUsageApi() : null,
      hasBalanceApi ? this.fetchBalanceApi() : null
    ]);
    return {
      today: (_a = apiUsage == null ? void 0 : apiUsage.today) != null ? _a : localUsage.today,
      thisMonth: (_b = apiUsage == null ? void 0 : apiUsage.thisMonth) != null ? _b : localUsage.thisMonth,
      remaining: (_c = apiUsage == null ? void 0 : apiUsage.remaining) != null ? _c : null,
      dailyBreakdown: (_d = apiUsage == null ? void 0 : apiUsage.dailyBreakdown) != null ? _d : localUsage.dailyBreakdown,
      balanceInfo
    };
  }
  async getLocalTokenUsage() {
    var _a, _b;
    const vaultData = await this.persistence.readJSON(this.vaultPath);
    const localData = this.loadLocalStoreSync();
    const store = vaultData != null ? vaultData : localData;
    let _unusedStore;
    if (!vaultData && Object.keys(localData).length > 0) {
      this.persistence.writeJSON(this.vaultPath, localData).catch(() => {
      });
    } else if (vaultData) {
      let merged = false;
      for (const [date, tokens] of Object.entries(localData)) {
        if (!(date in vaultData) || localData[date] > ((_a = vaultData[date]) != null ? _a : 0)) {
          store[date] = tokens;
          merged = true;
        }
      }
      if (merged) {
        this.persistence.writeJSON(this.vaultPath, store).catch(() => {
        });
      }
    }
    const today = this.todayStr();
    const monthPrefix = today.slice(0, 7);
    const todayTokens = (_b = store[today]) != null ? _b : 0;
    let thisMonth = 0;
    const dailyBreakdown = [];
    for (const [date, tokens] of Object.entries(store)) {
      if (date.startsWith(monthPrefix)) {
        thisMonth += tokens;
        dailyBreakdown.push({ date, tokens });
      }
    }
    dailyBreakdown.sort((a, b) => b.date.localeCompare(a.date));
    return { today: todayTokens, thisMonth, remaining: null, dailyBreakdown: dailyBreakdown.slice(0, 30) };
  }
  async fetchUsageApi() {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    try {
      const resp = await (0, import_obsidian4.requestUrl)({
        url: this.settings.tokenUsageApiUrl,
        method: "GET",
        headers: { Authorization: `Bearer ${this.settings.apiKey}` },
        throw: false
      });
      if (resp.status !== 200)
        return null;
      const data = resp.json;
      const today = (_c = (_b = (_a = data == null ? void 0 : data.daily) == null ? void 0 : _a.today) != null ? _b : data == null ? void 0 : data.today) != null ? _c : 0;
      const thisMonth = (_f = (_e = (_d = data == null ? void 0 : data.monthly) == null ? void 0 : _d.total) != null ? _e : data == null ? void 0 : data.this_month) != null ? _f : 0;
      const remaining = (_h = (_g = data == null ? void 0 : data.remaining) != null ? _g : data == null ? void 0 : data.quota_remaining) != null ? _h : null;
      return { today, thisMonth, remaining, dailyBreakdown: [] };
    } catch (e) {
      return null;
    }
  }
  async fetchBalanceApi() {
    try {
      const resp = await (0, import_obsidian4.requestUrl)({
        url: this.settings.tokenBalanceApiUrl,
        method: "GET",
        headers: { Authorization: `Bearer ${this.settings.apiKey}` },
        throw: false
      });
      if (resp.status !== 200)
        return null;
      const data = resp.json;
      if (data == null ? void 0 : data.balance_infos)
        return data.balance_infos;
      if (data == null ? void 0 : data.currency)
        return [data];
      return null;
    } catch (e) {
      return null;
    }
  }
  recordLocalTokens(tokens) {
    var _a;
    const store = this.loadLocalStoreSync();
    const today = this.todayStr();
    store[today] = ((_a = store[today]) != null ? _a : 0) + tokens;
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(store));
    this.persistence.writeJSON(this.vaultPath, store).catch(() => {
    });
  }
  loadLocalStoreSync() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
  todayStr() {
    const d = /* @__PURE__ */ new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
};

// src/modules/heatmap/HeatmapService.ts
var HEATMAP_KEY = "llm-wiki-dashboard-heatmap";
var HeatmapService = class {
  constructor(app, vaultPath) {
    this.app = app;
    this.unregister = null;
    this.cache = null;
    this.persistence = new VaultPersistenceService(app);
    this.vaultPath = vaultPath || ".dashboard/heatmap.json";
  }
  startTracking() {
    let pending = null;
    const handler = () => {
      if (pending)
        return;
      pending = setTimeout(() => {
        pending = null;
        this.recordActivity();
      }, 300);
    };
    const vault = this.app.vault;
    vault.on("modify", handler);
    vault.on("create", handler);
    vault.on("rename", handler);
    this.unregister = () => {
      if (pending) {
        clearTimeout(pending);
        pending = null;
      }
      vault.off("modify", handler);
      vault.off("create", handler);
      vault.off("rename", handler);
    };
  }
  stopTracking() {
    var _a;
    (_a = this.unregister) == null ? void 0 : _a.call(this);
    this.unregister = null;
  }
  recordActivity(count = 1) {
    var _a;
    const data = this.loadSync();
    const today = this.todayStr();
    data[today] = ((_a = data[today]) != null ? _a : 0) + count;
    localStorage.setItem(HEATMAP_KEY, JSON.stringify(data));
    this.cache = data;
    this.persistence.writeJSON(this.vaultPath, data).catch(() => {
    });
  }
  async getData() {
    var _a;
    if (this.cache)
      return this.cache;
    const vaultData = await this.persistence.readJSON(this.vaultPath);
    const localData = this.loadSync();
    if (vaultData) {
      this.cache = vaultData;
      let merged = false;
      for (const [date, count] of Object.entries(localData)) {
        if (!(date in vaultData) || localData[date] > ((_a = vaultData[date]) != null ? _a : 0)) {
          vaultData[date] = count;
          merged = true;
        }
      }
      if (merged) {
        this.cache = vaultData;
        localStorage.setItem(HEATMAP_KEY, JSON.stringify(vaultData));
        this.persistence.writeJSON(this.vaultPath, vaultData).catch(() => {
        });
      }
    } else {
      this.cache = localData;
      this.persistence.writeJSON(this.vaultPath, localData).catch(() => {
      });
    }
    return this.cache;
  }
  getDataSync() {
    return this.loadSync();
  }
  getMonthData(year, month) {
    const all = this.loadSync();
    const prefix = `${year}-${String(month).padStart(2, "0")}`;
    const result = {};
    for (const [date, count] of Object.entries(all)) {
      if (date.startsWith(prefix))
        result[date] = count;
    }
    return result;
  }
  loadSync() {
    try {
      const raw = localStorage.getItem(HEATMAP_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
  todayStr() {
    const d = /* @__PURE__ */ new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
};

// src/modules/git-sync/GitService.ts
var import_obsidian5 = require("obsidian");
var import_child_process = require("child_process");
var GitService = class {
  constructor(app) {
    this.statusCache = null;
    this.STATUS_CACHE_TTL = 2e3;
    this.app = app;
    this.vaultPath = this.getVaultPath();
  }
  clearStatusCache() {
    this.statusCache = null;
  }
  getVaultPath() {
    var _a, _b, _c;
    try {
      return (_c = (_b = (_a = this.app.vault.adapter).getBasePath) == null ? void 0 : _b.call(_a)) != null ? _c : "";
    } catch (e) {
      return "";
    }
  }
  get isMobile() {
    return import_obsidian5.Platform.isMobile;
  }
  /** Async version using execFile — does NOT block the main thread. */
  execArgs(args, opts = {}) {
    if (this.isMobile) {
      return Promise.reject(new Error("Git \u64CD\u4F5C\u4EC5\u652F\u6301\u684C\u9762\u7AEF"));
    }
    return new Promise((resolve, reject) => {
      var _a;
      const execOpts = {
        cwd: this.vaultPath,
        encoding: opts.encoding === "buffer" ? void 0 : "utf-8",
        maxBuffer: 10 * 1024 * 1024
      };
      const t = (_a = opts.timeout) != null ? _a : 3e4;
      if (t > 0)
        execOpts.timeout = t;
      (0, import_child_process.execFile)("git", args, execOpts, (error, stdout, stderr) => {
        if (error) {
          const msg = (stderr || error.message || "Git \u547D\u4EE4\u6267\u884C\u5931\u8D25").trim();
          const err = new Error(msg);
          if (error.signal === "SIGTERM" || /ETIMEDOUT|timed out/i.test(msg)) {
            err.code = "TIMEOUT";
          }
          reject(err);
        } else {
          resolve(stdout);
        }
      });
    });
  }
  async isGitRepo() {
    if (this.isMobile)
      return false;
    try {
      await this.execArgs(["rev-parse", "--is-inside-work-tree"]);
      return true;
    } catch (e) {
      return false;
    }
  }
  async initRepo() {
    if (this.isMobile)
      throw new Error("Git \u64CD\u4F5C\u4EC5\u652F\u6301\u684C\u9762\u7AEF");
    await this.execArgs(["init"]);
    this.clearStatusCache();
  }
  async ensureRemote(url, name2) {
    if (this.isMobile)
      return;
    try {
      const remotesRaw = (await this.execArgs(["remote", "-v"])).trim();
      const lines = remotesRaw.split("\n");
      const byUrl = {};
      for (const line of lines) {
        const m = line.match(/^(\S+)\s+(\S+)\s+\(fetch\)/);
        if (m)
          byUrl[m[2]] = m[1];
      }
      if (byUrl[url] && byUrl[url] !== name2) {
        return;
      }
    } catch (e) {
    }
    let isNew = false;
    try {
      const existing = (await this.execArgs(["remote", "get-url", name2])).trim();
      if (existing !== url) {
        await this.execArgs(["remote", "set-url", name2, url]);
      }
    } catch (e) {
      await this.execArgs(["remote", "add", name2, url]);
      isNew = true;
    }
    if (isNew) {
      try {
        await this.execArgs(["fetch", name2]);
      } catch (e) {
      }
    }
  }
  async hasCommits() {
    try {
      await this.execArgs(["rev-parse", "HEAD"]);
      return true;
    } catch (e) {
      return false;
    }
  }
  async getStatus(remoteName, branchName) {
    if (this.isMobile)
      return { clean: true, files: [], ahead: 0, behind: 0 };
    const cached = this.statusCache;
    if (cached && cached.remoteName === remoteName && cached.branchName === branchName && Date.now() - cached.time < this.STATUS_CACHE_TTL) {
      return cached.status;
    }
    let clean = true;
    let files = [];
    try {
      const statusFiles = await this.getStatusFiles();
      if (statusFiles.length > 0) {
        clean = false;
        files = statusFiles.map((f) => f.path);
      }
    } catch (e) {
    }
    let ahead = 0;
    let behind = 0;
    try {
      if (remoteName && branchName) {
        try {
          const counts = await this.execArgs([
            "rev-list",
            "--left-right",
            "--count",
            `${remoteName}/${branchName}...${branchName}`
          ]);
          const parts = counts.trim().split("	");
          behind = parseInt(parts[0]) || 0;
          ahead = parseInt(parts[1]) || 0;
        } catch (e) {
        }
      } else {
        const branch = (await this.execArgs(["rev-parse", "--abbrev-ref", "HEAD"])).trim();
        const counts = await this.execArgs([
          "rev-list",
          "--left-right",
          "--count",
          `${branch}@{upstream}...${branch}`
        ]);
        const parts = counts.trim().split("	");
        behind = parseInt(parts[0]) || 0;
        ahead = parseInt(parts[1]) || 0;
      }
    } catch (e) {
    }
    const status = { clean, files, ahead, behind };
    this.statusCache = { remoteName, branchName, status, time: Date.now() };
    return status;
  }
  async getStatusFiles() {
    if (this.isMobile)
      return [];
    try {
      const buf = await this.execArgs(
        ["-c", "core.quotePath=false", "status", "--porcelain=v1", "-z"],
        { encoding: "buffer" }
      );
      if (!buf || buf.length === 0)
        return [];
      const output = buf.toString("utf-8");
      const parts = output.split("\0").filter((p) => p.length > 0);
      const files = [];
      for (let i = 0; i < parts.length; i++) {
        const entry = parts[i];
        if (entry.length < 3)
          continue;
        const status = entry.slice(0, 2);
        const path = entry.slice(3);
        const staged = status[0] !== " " && status[0] !== "?";
        files.push({ status, path, staged });
        if (status[0] === "R" || status[0] === "C")
          i++;
      }
      return files;
    } catch (e) {
      return [];
    }
  }
  async stageFiles(files) {
    const staged = [];
    const skipped = [];
    for (const f of files) {
      if (!f || !f.trim())
        continue;
      try {
        await this.execArgs(["add", "--", f]);
        staged.push(f);
        continue;
      } catch (e) {
        try {
          await this.execArgs(["rm", "--cached", "--", f]);
          staged.push(f);
          continue;
        } catch (e2) {
        }
        try {
          await this.execArgs(["add", "-A", "--", f]);
          staged.push(f);
          continue;
        } catch (e2) {
        }
        try {
          await this.execArgs(["add", "-f", "--", f]);
          staged.push(f);
          continue;
        } catch (e2) {
          skipped.push(f);
        }
      }
    }
    if (staged.length === 0 && files.length > 0) {
      throw new Error("\u6CA1\u6709\u6587\u4EF6\u53EF\u4EE5\u6682\u5B58\uFF08\u6240\u6709\u6587\u4EF6\u5747\u5DF2\u4E0D\u5B58\u5728\uFF09");
    }
    this.clearStatusCache();
    return staged;
  }
  async restoreFiles(files) {
    const restored = [];
    for (const f of files) {
      let ok = false;
      try {
        await this.execArgs(["restore", "--staged", "--", f]);
      } catch (e) {
      }
      try {
        await this.execArgs(["restore", "--", f]);
        ok = true;
      } catch (e) {
      }
      if (!ok) {
        try {
          await this.execArgs(["checkout", "HEAD", "--", f]);
          ok = true;
        } catch (e) {
        }
      }
      if (!ok) {
        try {
          await this.execArgs(["checkout", "--", f]);
          ok = true;
        } catch (e) {
        }
      }
      if (ok) {
        restored.push(f);
      }
    }
    if (restored.length === 0 && files.length > 0) {
      throw new Error("\u65E0\u6CD5\u56DE\u6EDA\u4EFB\u4F55\u6587\u4EF6");
    }
    this.clearStatusCache();
    return restored;
  }
  async commit(message) {
    try {
      await this.execArgs(["diff", "--cached", "--quiet"]);
      return false;
    } catch (e) {
    }
    await this.execArgs(["commit", "-m", message]);
    this.clearStatusCache();
    return true;
  }
  async stageAndCommit(message) {
    await this.execArgs(["add", "-A"]);
    try {
      await this.execArgs(["diff", "--cached", "--quiet"]);
      return false;
    } catch (e) {
    }
    await this.execArgs(["commit", "-m", message]);
    this.clearStatusCache();
    return true;
  }
  async push(remote, branch, username, password, timeoutMinutes) {
    const min = timeoutMinutes != null ? timeoutMinutes : 5;
    const timeout = min > 0 ? min * 60 * 1e3 : 0;
    const args = this.withAuthArgs(username, password);
    args.push("push", "--set-upstream", remote, branch);
    try {
      await this.execArgs(args, { timeout });
      try {
        await this.execArgs(["fetch", remote, branch], { timeout: 3e4 });
      } catch (e) {
      }
      this.clearStatusCache();
      return "\u63A8\u9001\u6210\u529F";
    } catch (e) {
      if ((e == null ? void 0 : e.code) === "TIMEOUT") {
        const reconciled = await this.verifyRemoteMatchesLocal(remote, branch, username, password);
        if (reconciled) {
          this.clearStatusCache();
          return "\u63A8\u9001\u6210\u529F\uFF08\u5BA2\u6237\u7AEF\u8D85\u65F6\uFF0C\u4F46\u670D\u52A1\u7AEF\u5DF2\u5B8C\u6210\uFF09";
        }
      }
      throw e;
    }
  }
  /** Fetch and check whether remote/branch tip equals local HEAD. Returns true if reconciled. */
  async verifyRemoteMatchesLocal(remote, branch, username, password) {
    try {
      const auth = this.withAuthArgs(username, password);
      await this.execArgs([...auth, "fetch", remote, branch], { timeout: 3e4 });
      const localHead = (await this.execArgs(["rev-parse", "HEAD"])).trim();
      const remoteHead = (await this.execArgs(["rev-parse", `${remote}/${branch}`])).trim();
      return localHead === remoteHead && localHead.length > 0;
    } catch (e) {
      return false;
    }
  }
  async pull(remote, branch, username, password, timeoutMinutes) {
    const min = timeoutMinutes != null ? timeoutMinutes : 5;
    const timeout = min > 0 ? min * 60 * 1e3 : 0;
    const args = this.withAuthArgs(username, password);
    args.push("pull", remote, branch, "--no-edit");
    const output = await this.execArgs(args, { timeout });
    this.clearStatusCache();
    return output.trim() || "\u62C9\u53D6\u5B8C\u6210";
  }
  /** Prefix git args with `-c http.extraHeader=...` for GitHub token auth, avoiding token in URL. */
  withAuthArgs(username, password) {
    if (!username || !password)
      return [];
    const basic = Buffer.from(`${username}:${password}`).toString("base64");
    return ["-c", `http.extraHeader=Authorization: Basic ${basic}`];
  }
  async pushAll(remote, branch, message, username, password, timeoutMinutes) {
    await this.stageAndCommit(message);
    return this.push(remote, branch, username, password, timeoutMinutes);
  }
  async getRecentCommits(n) {
    if (this.isMobile)
      return [];
    try {
      const output = await this.execArgs(["log", "--format=%H%x00%an%x00%s%x00%ai", "-n", String(n)]);
      return output.trim().split("\n").filter(Boolean).map((line) => {
        const parts = line.split("\0");
        return { hash: parts[0].slice(0, 7), message: parts[2], date: parts[3], author: parts[1] };
      });
    } catch (e) {
      return [];
    }
  }
  async getCommitFiles(hash) {
    if (this.isMobile)
      return [];
    try {
      const output = await this.execArgs(["-c", "core.quotePath=false", "diff-tree", "--no-commit-id", "--name-only", "-r", hash]);
      return output.trim().split("\n").filter(Boolean);
    } catch (e) {
      return [];
    }
  }
  buildAuthUrl(remoteUrl, username, password) {
    if (remoteUrl.startsWith("https://")) {
      const withoutProtocol = remoteUrl.slice(8);
      return `https://${encodeURIComponent(username)}:${encodeURIComponent(password)}@${withoutProtocol}`;
    }
    return remoteUrl;
  }
};

// src/modules/remotely-save/RemotelySaveService.ts
var RemotelySaveService = class {
  constructor() {
    this.dbName = "remotelysavedb";
    this.storeName = "syncplanshistory";
  }
  async openDB() {
    return new Promise((resolve, reject) => {
      try {
        const req = indexedDB.open(this.dbName);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(new Error("\u65E0\u6CD5\u6253\u5F00 Remotely Save \u6570\u636E\u5E93"));
        req.onblocked = () => {
          if (req.result)
            req.result.close();
          reject(new Error("\u6570\u636E\u5E93\u88AB\u963B\u585E\uFF0C\u8BF7\u91CD\u8BD5"));
        };
      } catch (e) {
        reject(new Error("indexedDB not available: " + e.message));
      }
    });
  }
  async getTotalSyncCount() {
    let db = null;
    try {
      db = await this.openDB();
    } catch (e) {
      return 0;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.storeName, "readonly");
        const store = tx.objectStore(this.storeName);
        const countReq = store.count();
        countReq.onsuccess = () => resolve(countReq.result);
        countReq.onerror = () => resolve(0);
        tx.onerror = () => resolve(0);
      } catch (e) {
        resolve(0);
      }
    });
  }
  async getSyncHistory(limit = 10) {
    let db = null;
    try {
      db = await this.openDB();
    } catch (e) {
      return [];
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.storeName, "readonly");
        const store = tx.objectStore(this.storeName);
        const sessions = [];
        store.openCursor(null, "prev").onsuccess = (event) => {
          const cursor = event.target.result;
          if (cursor) {
            const record = cursor.value;
            try {
              const plan = typeof record.syncPlan === "string" ? JSON.parse(record.syncPlan) : record.syncPlan;
              const session = this.parseSyncPlan(record, plan);
              if (session) {
                sessions.push(session);
              }
            } catch (e) {
            }
            if (sessions.length >= limit) {
              resolve(sessions);
              return;
            }
            cursor.continue();
          } else {
            resolve(sessions);
          }
        };
        tx.onerror = () => resolve(sessions);
      } catch (e) {
        resolve([]);
      }
    });
  }
  parseSyncPlan(record, plan) {
    if (!plan || typeof plan !== "object")
      return null;
    const entries = this.extractFileEntries(plan);
    const uploads = [];
    const downloads = [];
    const deletions = [];
    for (const [key, info] of entries) {
      if (info.change !== true)
        continue;
      const decision = String(info.decision || "").toLowerCase();
      const category = this.categorize(decision);
      if (category === "upload")
        uploads.push(key);
      else if (category === "download")
        downloads.push(key);
      else if (category === "delete")
        deletions.push(key);
      else
        uploads.push(key);
    }
    return {
      ts: record.ts || 0,
      tsFmt: record.tsFmt || "",
      remoteType: record.remoteType || "",
      uploads,
      downloads,
      deletions,
      totalCount: uploads.length + downloads.length + deletions.length
    };
  }
  /** Map a Remotely Save `decision` enum value to a coarse operation category. */
  categorize(decision) {
    if (/(^|_)del(_|$)|delete|remove|delhist/.test(decision))
      return "delete";
    if (/push|upload|local_is_modified|local_is_created|keep_local|overwrite_remote/.test(decision))
      return "upload";
    if (/pull|download|remote_is_modified|remote_is_created|keep_remote|overwrite_local/.test(decision))
      return "download";
    return "unknown";
  }
  /** Extract file entries from a sync plan, tolerating multiple Remotely Save formats. */
  extractFileEntries(plan) {
    const results = [];
    const nestedKeys = ["mixedStates", "mixedEntities", "syncPlanEntries", "entries"];
    for (const nk of nestedKeys) {
      const nested = plan[nk];
      if (nested && typeof nested === "object" && !Array.isArray(nested)) {
        for (const [k, v] of Object.entries(nested)) {
          if (v && typeof v === "object" && v.decision !== void 0) {
            results.push([this.entryKey(k, v), v]);
          }
        }
        if (results.length > 0)
          return results;
      }
    }
    for (const [k, v] of Object.entries(plan)) {
      if (!v || typeof v !== "object" || Array.isArray(v))
        continue;
      if (v.decision === void 0 && v.change === void 0)
        continue;
      results.push([this.entryKey(k, v), v]);
    }
    return results;
  }
  entryKey(k, v) {
    if (v && typeof v === "object" && typeof v.key === "string" && v.key)
      return v.key;
    return k;
  }
};

// src/modules/heatmap/ReportService.ts
var import_obsidian6 = require("obsidian");

// src/shared/formatDate.ts
function formatMomentDate(date, format) {
  const y = String(date.getFullYear());
  const m = String(date.getMonth() + 1);
  const d = String(date.getDate());
  const temp = new Date(date.getTime());
  temp.setHours(0, 0, 0, 0);
  temp.setDate(temp.getDate() + 3 - (temp.getDay() + 6) % 7);
  const week1 = new Date(temp.getFullYear(), 0, 4);
  const w = String(
    1 + Math.round(
      ((temp.getTime() - week1.getTime()) / 864e5 - 3 + (week1.getDay() + 6) % 7) / 7
    )
  );
  const Q = String(Math.floor(date.getMonth() / 3) + 1);
  let result = format.replace(/\[([^\]]+)\]/g, "$1");
  result = result.replace(/YYYY/g, y).replace(/YY/g, y.slice(2)).replace(/MM/g, m.padStart(2, "0")).replace(/DD/g, d.padStart(2, "0")).replace(/ww/g, w.padStart(2, "0")).replace(/M/g, m).replace(/D/g, d).replace(/w/g, w).replace(/Q/g, Q);
  return result;
}

// src/modules/heatmap/reportTemplate.ts
function renderReportTemplate(template, reportPath, reportDate, createdAt = /* @__PURE__ */ new Date()) {
  const title = reportPath.split("/").pop().replace(/\.md$/i, "");
  let content = template.replace(/\{\{title\}\}/g, title).replace(
    /\{\{date(?::([^}]+))?\}\}/g,
    (_match, format) => formatMomentDate(reportDate, format || "YYYY-MM-DD")
  );
  content = formatMomentDate(reportDate, content);
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter)
    return content;
  const createdDate = formatMomentDate(createdAt, "YYYY-MM-DD");
  const fields = frontmatter[1].replace(/^title:\s*.*$/m, `title: ${JSON.stringify(title)}`).replace(/^created:\s*.*$/m, `created: ${createdDate}`).replace(/^updated:\s*.*$/m, `updated: ${createdDate}`);
  return content.replace(frontmatter[0], `---
${fields}
---`);
}

// src/modules/heatmap/ReportService.ts
var ReportService = class _ReportService {
  constructor(app, settings) {
    this.app = app;
    this.settings = settings;
  }
  updateSettings(settings) {
    this.settings = settings;
  }
  static formatMomentDate(date, format) {
    const y = String(date.getFullYear());
    const m = String(date.getMonth() + 1);
    const d = String(date.getDate());
    const temp = new Date(date.getTime());
    temp.setHours(0, 0, 0, 0);
    temp.setDate(temp.getDate() + 3 - (temp.getDay() + 6) % 7);
    const week1 = new Date(temp.getFullYear(), 0, 4);
    const w = String(
      1 + Math.round(
        ((temp.getTime() - week1.getTime()) / 864e5 - 3 + (week1.getDay() + 6) % 7) / 7
      )
    );
    const Q = String(Math.floor(date.getMonth() / 3) + 1);
    let result = format.replace(/\[([^\]]+)\]/g, "$1");
    result = result.replace(/YYYY/g, y).replace(/YY/g, y.slice(2)).replace(/MM/g, m.padStart(2, "0")).replace(/DD/g, d.padStart(2, "0")).replace(/ww/g, w.padStart(2, "0")).replace(/M/g, m).replace(/D/g, d).replace(/w/g, w).replace(/Q/g, Q);
    return result;
  }
  resolveReportPath(type, date) {
    const cfg = this.settings.reportConfigs[type];
    const relPath = _ReportService.formatMomentDate(date, cfg.filenameFormat);
    const dir = cfg.directory.replace(/^\/+|\/+$/g, "");
    return dir ? `${dir}/${relPath}.md` : `${relPath}.md`;
  }
  reportExists(type, date) {
    const path = this.resolveReportPath(type, date);
    const file = this.app.vault.getAbstractFileByPath(path);
    return file instanceof import_obsidian6.TFile;
  }
  /** Reference date for the current reporting period */
  getPeriodDate(type, ref = /* @__PURE__ */ new Date()) {
    switch (type) {
      case "daily":
        return new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
      case "weekly": {
        const d = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
        d.setDate(d.getDate() - (d.getDay() + 6) % 7);
        return d;
      }
      case "monthly":
        return new Date(ref.getFullYear(), ref.getMonth(), 1);
      case "quarterly":
        return new Date(ref.getFullYear(), Math.floor(ref.getMonth() / 3) * 3, 1);
      case "yearly":
        return new Date(ref.getFullYear(), 0, 1);
    }
  }
  getMissingReports(ref = /* @__PURE__ */ new Date()) {
    const missing = [];
    for (const type of Object.keys(REPORT_LABELS)) {
      const cfg = this.settings.reportConfigs[type];
      if (!cfg.enabled)
        continue;
      const date = this.getPeriodDate(type, ref);
      if (!this.reportExists(type, date)) {
        missing.push({
          type,
          label: REPORT_LABELS[type],
          path: this.resolveReportPath(type, date),
          date
        });
      }
    }
    return missing;
  }
  async openOrCreateReport(type, date) {
    const cfg = this.settings.reportConfigs[type];
    const path = this.resolveReportPath(type, date);
    const file = this.app.vault.getAbstractFileByPath(path);
    if (file instanceof import_obsidian6.TFile) {
      await this.app.workspace.getLeaf(false).openFile(file);
      return;
    }
    const doCreate = async () => {
      let content = "";
      if (cfg.templatePath) {
        const tpl = this.app.vault.getAbstractFileByPath(`${cfg.templatePath}.md`);
        if (tpl instanceof import_obsidian6.TFile) {
          content = renderReportTemplate(await this.app.vault.read(tpl), path, date);
        }
      }
      const segs = path.split("/");
      let acc = "";
      for (let i = 0; i < segs.length - 1; i++) {
        acc += (acc ? "/" : "") + segs[i];
        if (!this.app.vault.getAbstractFileByPath(acc)) {
          try {
            await this.app.vault.createFolder(acc);
          } catch (e) {
          }
        }
      }
      const created = await this.app.vault.create(path, content);
      await this.app.workspace.getLeaf(false).openFile(created);
    };
    if (cfg.confirmBeforeCreate) {
      const name2 = REPORT_LABELS[type];
      new class extends import_obsidian6.Modal {
        onOpen() {
          this.contentEl.createEl("p", { text: `${name2}\u4E0D\u5B58\u5728\uFF0C\u662F\u5426\u65B0\u5EFA\uFF1F` });
          this.contentEl.createEl("p", { text: path, cls: "dashboard-field-hint" });
          const btns = this.contentEl.createDiv("dashboard-confirm-btns");
          btns.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
          btns.createEl("button", { text: "\u65B0\u5EFA", cls: "mod-cta" }).addEventListener("click", async () => {
            this.close();
            try {
              await doCreate();
            } catch (e) {
              new import_obsidian6.Notice(`\u521B\u5EFA\u5931\u8D25: ${e.message}`);
            }
          });
        }
        onClose() {
          this.contentEl.empty();
        }
      }(this.app).open();
    } else {
      try {
        await doCreate();
      } catch (e) {
        new import_obsidian6.Notice(`\u521B\u5EFA${REPORT_LABELS[type]}\u5931\u8D25: ${e.message}`);
      }
    }
  }
};

// src/shared/utils.ts
function formatRelativeTime(mtime) {
  const diff = Math.floor((Date.now() - mtime) / 6e4);
  if (diff < 1)
    return "\u521A\u521A";
  if (diff < 60)
    return `${diff}\u5206\u949F\u524D`;
  if (diff < 1440)
    return `${Math.floor(diff / 60)}\u5C0F\u65F6\u524D`;
  return `${Math.floor(diff / 1440)}\u5929\u524D`;
}
function fmtDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function attachFileListPopover(trigger, files, title, onFileClick) {
  let popover = null;
  let hideTimer = null;
  const clearTimer = () => {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
  };
  const remove = () => {
    clearTimer();
    if (popover) {
      popover.remove();
      popover = null;
    }
  };
  const show = () => {
    clearTimer();
    remove();
    popover = document.body.createDiv("dashboard-popover");
    popover.createDiv("dashboard-popover-title").textContent = `${title} (${files.length})`;
    for (const filePath of files) {
      const item = popover.createDiv("dashboard-popover-item");
      item.textContent = `\u2022 ${filePath}`;
      if (onFileClick) {
        item.addEventListener("mousedown", async (e) => {
          e.preventDefault();
          onFileClick(filePath);
          remove();
        });
      }
    }
    const rect = trigger.getBoundingClientRect();
    popover.style.top = `${rect.bottom + 6}px`;
    popover.style.left = `${Math.min(rect.left, window.innerWidth - 420)}px`;
    popover.addEventListener("mouseenter", clearTimer);
    popover.addEventListener("mouseleave", () => {
      hideTimer = setTimeout(remove, 200);
    });
  };
  trigger.addEventListener("mouseenter", show);
  trigger.addEventListener("mouseleave", () => {
    hideTimer = setTimeout(remove, 200);
  });
}
var MODULE_COLLAPSE_KEY = "llm-wiki-dashboard-module-collapsed";
function loadModuleCollapsed() {
  try {
    const raw = localStorage.getItem(MODULE_COLLAPSE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}
function isModuleCollapsed(moduleId) {
  return !!loadModuleCollapsed()[moduleId];
}
function setModuleCollapsed(moduleId, collapsed) {
  const state = loadModuleCollapsed();
  if (collapsed)
    state[moduleId] = true;
  else
    delete state[moduleId];
  localStorage.setItem(MODULE_COLLAPSE_KEY, JSON.stringify(state));
}
var LAST_LLM_OUTPUT_KEY = "llm-wiki-dashboard-last-output";
function loadLastLlmOutput() {
  try {
    const raw = localStorage.getItem(LAST_LLM_OUTPUT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}
function formatRemoteType(remoteType) {
  var _a;
  if (!remoteType)
    return "\u672A\u77E5";
  const map = {
    onedrive: "OneDrive",
    dropbox: "Dropbox",
    webdav: "WebDAV",
    s3: "S3",
    googledrive: "Google Drive",
    box: "Box",
    pcloud: "pCloud",
    yandexdisk: "Yandex Disk",
    koofr: "Koofr",
    azureblobstorage: "Azure Blob"
  };
  const key = remoteType.toLowerCase().replace(/[^a-z0-9]/g, "");
  return (_a = map[key]) != null ? _a : remoteType;
}

// src/modules/header/HeaderComponent.ts
var import_obsidian8 = require("obsidian");

// src/shared/BaseComponent.ts
var BaseComponent = class {
  constructor(app, settings) {
    this.containerEl = null;
    this.lastHash = "";
    this.app = app;
    this.settings = settings;
  }
  /** Incremental update. Called when data may have changed.
   *  Default no-op — override in components that support incrementality. */
  async update(_data) {
  }
  updateSettings(settings) {
    this.settings = settings;
  }
  /** Clean up any timers, listeners, etc. */
  destroy() {
    this.containerEl = null;
  }
  /** Compute a stable hash of data to detect changes.
   *  Subclasses call this in update() to skip re-rendering when data is unchanged. */
  dataHash(data) {
    try {
      return JSON.stringify(data).slice(0, 2e3);
    } catch (e) {
      return "";
    }
  }
  hasChanged(data) {
    const hash = this.dataHash(data);
    if (hash === this.lastHash && this.lastHash !== "")
      return false;
    this.lastHash = hash;
    return true;
  }
};

// src/modules/header/ModelConfigModal.ts
var import_obsidian7 = require("obsidian");
var ModelConfigModal = class extends import_obsidian7.Modal {
  constructor(app, settings, onSave) {
    super(app);
    this.statusEl = null;
    this.modelSelect = null;
    this.settings = { ...settings };
    this.onSave = onSave;
    this.llmService = new LLMService(this.app, this.settings);
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("dashboard-modal");
    contentEl.createEl("h2", { text: "\u8BBE\u7F6E" });
    contentEl.createEl("h3", { text: "\u6807\u7B7E\u8BBE\u7F6E" });
    this.createTextField(contentEl, "\u6807\u7B7E\u9875\u6807\u9898", "dashboardTitle", "text", "Dashboard");
    this.createTextField(contentEl, "\u6807\u7B7E\u9875\u63CF\u8FF0", "dashboardDesc", "text", "\u79B9\u601D\u5929\u4E0B\u6709\u6EBA\u8005\uFF0C\u7531\u5DF1\u6EBA\u4E4B\u4E5F");
    contentEl.createEl("h3", { text: "\u6A21\u578B\u914D\u7F6E" });
    this.createTextField(contentEl, "API Base URL", "apiBaseUrl", "text", "https://api.openai.com/v1");
    this.createTextField(contentEl, "API Key", "apiKey", "password", "sk-...");
    this.createModelField(contentEl);
    this.createNumberField(contentEl, "Temperature", "temperature", 0, 2, 0.1);
    this.createNumberField(contentEl, "Max Tokens", "maxTokens", 256, 32768, 1);
    this.createTextField(contentEl, "\u7528\u91CF\u63A5\u53E3\u5730\u5740\uFF08\u9009\u586B\uFF0C\u672A\u586B\u5219\u7528\u672C\u5730\u7EDF\u8BA1\uFF09", "tokenUsageApiUrl", "text", "https://...");
    this.createTextField(contentEl, "\u4F59\u989D\u63A5\u53E3\u5730\u5740\uFF08\u9009\u586B\uFF0C\u5982 DeepSeek: https://api.deepseek.com/user/balance\uFF09", "tokenBalanceApiUrl", "text", "https://...", "https://api.deepseek.com/user/balance");
    const actionsRow = contentEl.createDiv("dashboard-modal-actions");
    const testBtn = actionsRow.createEl("button", { text: "\u6D4B\u8BD5\u8FDE\u63A5", cls: "mod-cta" });
    this.statusEl = actionsRow.createDiv("dashboard-connection-status");
    testBtn.addEventListener("click", async () => {
      testBtn.disabled = true;
      testBtn.textContent = "\u8FDE\u63A5\u4E2D...";
      if (this.statusEl)
        this.statusEl.textContent = "";
      try {
        this.llmService.updateSettings(this.settings);
        const models = await this.fetchModels();
        if (models.length > 0) {
          this.populateModelSelect(models);
          this.statusEl.textContent = `\u2705 \u8FDE\u63A5\u6B63\u5E38\uFF0C\u83B7\u53D6\u5230 ${models.length} \u4E2A\u6A21\u578B`;
          this.statusEl.className = "dashboard-connection-status ok";
        } else {
          this.statusEl.textContent = "\u2705 \u8FDE\u63A5\u6B63\u5E38";
          this.statusEl.className = "dashboard-connection-status ok";
        }
        this.settings.lastConnectionStatus = "ok";
        this.settings.lastConnectionTime = (/* @__PURE__ */ new Date()).toLocaleTimeString();
      } catch (e) {
        this.statusEl.textContent = `\u274C ${e.message}`;
        this.statusEl.className = "dashboard-connection-status error";
        this.settings.lastConnectionStatus = "error";
      } finally {
        testBtn.disabled = false;
        testBtn.textContent = "\u6D4B\u8BD5\u8FDE\u63A5";
      }
    });
    const saveBtn = contentEl.createEl("button", { text: "\u4FDD\u5B58", cls: "mod-cta" });
    saveBtn.addEventListener("click", () => {
      this.onSave(this.settings);
      this.close();
      new import_obsidian7.Notice("\u6A21\u578B\u914D\u7F6E\u5DF2\u4FDD\u5B58");
    });
    const btnRow = contentEl.createDiv("dashboard-modal-actions");
    btnRow.style.cssText = "justify-content:flex-end;";
    btnRow.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
    btnRow.appendChild(saveBtn);
  }
  createModelField(parent) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: "\u6A21\u578B\u540D\u79F0" });
    const wrap = row.createDiv("dashboard-model-select-wrap");
    this.modelSelect = wrap.createEl("select", { cls: "dashboard-model-select" });
    const defaultOpt = this.modelSelect.createEl("option", {
      value: this.settings.modelName,
      text: this.settings.modelName
    });
    defaultOpt.selected = true;
    this.modelSelect.addEventListener("change", () => {
      this.settings.modelName = this.modelSelect.value;
    });
    const hint = wrap.createDiv({ text: "\u70B9\u51FB\u300C\u6D4B\u8BD5\u8FDE\u63A5\u300D\u81EA\u52A8\u83B7\u53D6\u53EF\u7528\u6A21\u578B\u5217\u8868", cls: "dashboard-field-hint" });
  }
  populateModelSelect(models) {
    var _a;
    if (!this.modelSelect)
      return;
    const current = this.settings.modelName;
    this.modelSelect.empty();
    for (const m of models) {
      const opt = this.modelSelect.createEl("option", { value: m, text: m });
      if (m === current)
        opt.selected = true;
    }
    if (!models.includes(current) && models.length > 0) {
      this.modelSelect.options[0].selected = true;
      this.settings.modelName = models[0];
    } else {
      this.settings.modelName = this.modelSelect.value;
    }
    const hint = (_a = this.modelSelect.parentElement) == null ? void 0 : _a.querySelector(".dashboard-field-hint");
    if (hint)
      hint.textContent = `\u5171 ${models.length} \u4E2A\u53EF\u7528\u6A21\u578B`;
  }
  async fetchModels() {
    var _a;
    const resp = await (0, import_obsidian7.requestUrl)({
      url: `${this.settings.apiBaseUrl}/models`,
      method: "GET",
      headers: { Authorization: `Bearer ${this.settings.apiKey}` },
      throw: false
    });
    if (resp.status === 401)
      throw new Error("401: API Key \u65E0\u6548");
    if (resp.status === 404)
      throw new Error("404: Base URL \u4E0D\u6B63\u786E\uFF0CDeepSeek \u8BF7\u586B https://api.deepseek.com/v1\uFF0COpenAI \u8BF7\u586B https://api.openai.com/v1");
    if (resp.status >= 400)
      throw new Error(`\u8FDE\u63A5\u5931\u8D25 (${resp.status})`);
    const data = resp.json;
    const items = (_a = data == null ? void 0 : data.data) != null ? _a : [];
    return items.map((m) => m.id).filter(Boolean).sort();
  }
  createTextField(parent, label, key, type, placeholder, example) {
    var _a;
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: label });
    const inputWrap = row.createDiv("dashboard-input-wrap");
    const input = inputWrap.createEl("input");
    input.type = type;
    input.placeholder = placeholder;
    input.value = String((_a = this.settings[key]) != null ? _a : "");
    input.addEventListener("input", () => {
      this.settings[key] = input.value;
    });
    const exampleVal = example || (placeholder && placeholder !== "https://..." && placeholder !== "sk-..." ? placeholder : "");
    if (exampleVal) {
      const hint = inputWrap.createEl("span", { cls: "dashboard-example-hint", text: "\u{1F4CB}", attr: { "data-tooltip": exampleVal } });
      hint.addEventListener("click", () => {
        input.value = exampleVal;
        input.dispatchEvent(new Event("input"));
      });
    }
    return row;
  }
  createNumberField(parent, label, key, min, max, step, example) {
    var _a;
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: label });
    const inputWrap = row.createDiv("dashboard-input-wrap");
    const input = inputWrap.createEl("input");
    input.type = "number";
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String((_a = this.settings[key]) != null ? _a : "");
    input.addEventListener("input", () => {
      this.settings[key] = parseFloat(input.value);
    });
    if (example !== void 0) {
      const hint = inputWrap.createEl("span", { cls: "dashboard-example-hint", text: "\u{1F4CB}", attr: { "data-tooltip": String(example) } });
      hint.addEventListener("click", () => {
        input.value = String(example);
        input.dispatchEvent(new Event("input"));
      });
    }
    return row;
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/utils/lunar.ts
function getLunarInfo(date) {
  const ganzhi = getGanzhiYear(date);
  const zodiac = getZodiac(date);
  const [lm, ld] = getLunarDate(date);
  return {
    ganzhiYear: ganzhi,
    zodiac,
    lunarMonth: lm,
    lunarDay: ld,
    shichen: getShichen(date.getHours())
  };
}
var HEAVENLY_STEMS = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
var EARTHLY_BRANCHES = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
var ZODIAC = ["\u9F20", "\u725B", "\u864E", "\u5154", "\u9F99", "\u86C7", "\u9A6C", "\u7F8A", "\u7334", "\u9E21", "\u72D7", "\u732A"];
function getGanzhiYear(date) {
  const year = getLunarYear(date);
  const idx = (year - 4) % 60;
  const stem = HEAVENLY_STEMS[idx % 10];
  const branch = EARTHLY_BRANCHES[idx % 12];
  return stem + branch;
}
function getZodiac(date) {
  const year = getLunarYear(date);
  return ZODIAC[(year - 4) % 12];
}
function getShichen(hour) {
  const idx = Math.floor((hour + 1) % 24 / 2);
  return EARTHLY_BRANCHES[idx] + "\u65F6";
}
var CN_NUM = ["\u96F6", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E5D", "\u5341"];
function lunarDayCn(day) {
  if (day === 10)
    return "\u521D\u5341";
  if (day === 20)
    return "\u4E8C\u5341";
  if (day === 30)
    return "\u4E09\u5341";
  const prefix = day < 10 ? "\u521D" : day < 20 ? "\u5341" : day < 30 ? "\u5EFF" : "\u4E09\u5341";
  const rem = day < 10 ? day : day < 20 ? day - 10 : day < 30 ? day - 20 : day - 30;
  if (rem === 0)
    return prefix;
  return prefix + CN_NUM[rem];
}
function lunarMonthCn(month, leap) {
  const names = ["\u6B63", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E5D", "\u5341", "\u51AC", "\u814A"];
  return (leap ? "\u95F0" : "") + names[month - 1] + "\u6708";
}
var LUNAR_INFO = [
  19416,
  19168,
  42352,
  21717,
  53856,
  55632,
  91476,
  22176,
  39632,
  21970,
  19168,
  42422,
  42192,
  53840,
  119381,
  46400,
  54944,
  44450,
  38320,
  84343,
  18800,
  42160,
  46261,
  27216,
  27968,
  109396,
  11104,
  38256,
  21234,
  18800,
  25958,
  54432,
  59984,
  28309,
  23248,
  11104,
  100067,
  37600,
  116951,
  51536,
  54432,
  120998,
  46416,
  22176,
  107956,
  9680,
  37584,
  53938,
  43344,
  46423,
  27808,
  46416,
  86869,
  19872,
  42416,
  83315,
  21168,
  43432,
  59728,
  27296,
  44710,
  43856,
  19296,
  43748,
  42352,
  21088,
  62051,
  55632,
  23383,
  22176,
  38608,
  19925,
  19152,
  42192,
  54484,
  53840,
  54616,
  46400,
  46752,
  103846,
  38320,
  18864,
  43380,
  42160,
  45690,
  27216,
  27968,
  44870,
  43872,
  38256,
  19189,
  18800,
  25776,
  29859,
  59984,
  27480,
  21952,
  43872,
  38613,
  37600,
  51552,
  55636,
  54432,
  55888,
  30034,
  22176,
  43959,
  9680,
  37584,
  51893,
  43344,
  46240,
  47780,
  44368,
  21977,
  19360,
  42416,
  86390,
  21168,
  43312,
  31060,
  27296,
  44368,
  23378,
  19296,
  42726,
  42208,
  53856,
  60005,
  54576,
  23200,
  30371,
  38608,
  19195,
  19152,
  42192,
  118966,
  53840,
  54560,
  56645,
  46496,
  22224,
  21938,
  18864,
  42359,
  42160,
  43600,
  111189,
  27936,
  44448,
  84835,
  37744,
  18936,
  18800,
  25776,
  92326,
  59984,
  27424,
  108228,
  43744,
  41696,
  53987,
  51552,
  54615,
  54432,
  55888,
  23893,
  22176,
  42704,
  21972,
  21200,
  43448,
  43344,
  46240,
  46758,
  44368,
  21920,
  43940,
  42416,
  21168,
  45683,
  26928,
  29495,
  27296,
  44368,
  84821,
  19296,
  42352,
  21732,
  53600,
  59752,
  54560,
  55968,
  92838,
  22224,
  19168,
  43476,
  41680,
  53584,
  62034,
  54560
];
function daysBetween(y1, m1, d1, y2, m2, d2) {
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / 864e5);
}
function lunarYearDays(year) {
  let sum = 348;
  const info = LUNAR_INFO[year - 1900];
  for (let i = 32768; i > 8; i >>= 1) {
    sum += info & i ? 1 : 0;
  }
  return sum + leapDays(year);
}
function leapMonth(year) {
  return LUNAR_INFO[year - 1900] & 15;
}
function leapDays(year) {
  if (leapMonth(year) === 0)
    return 0;
  return LUNAR_INFO[year - 1900] & 65536 ? 30 : 29;
}
function monthDays(year, month) {
  return LUNAR_INFO[year - 1900] & 65536 >> month ? 30 : 29;
}
function solarToLunar(date) {
  let offset = daysBetween(1900, 1, 31, date.getFullYear(), date.getMonth() + 1, date.getDate());
  let year = 1900;
  let temp = 0;
  while (year < 2101 && offset > 0) {
    temp = lunarYearDays(year);
    if (offset < temp)
      break;
    offset -= temp;
    year++;
  }
  const leap = leapMonth(year);
  let isLeap = false;
  let month = 1;
  temp = 0;
  while (month < 13 && offset >= 0) {
    if (leap > 0 && month === leap + 1 && !isLeap) {
      month--;
      isLeap = true;
      temp = leapDays(year);
    } else {
      temp = monthDays(year, month);
    }
    if (isLeap && month === leap + 1)
      isLeap = false;
    offset -= temp;
    if (offset < 0) {
      offset += temp;
      break;
    }
    month++;
  }
  const day = offset + 1;
  return { year, month, day, leap: isLeap };
}
function getLunarYear(date) {
  return solarToLunar(date).year;
}
function getLunarDate(date) {
  const { month, day, leap } = solarToLunar(date);
  return [lunarMonthCn(month, leap), lunarDayCn(day)];
}

// src/modules/header/HeaderComponent.ts
var HeaderComponent = class _HeaderComponent extends BaseComponent {
  constructor(app, settings, llmService, onSettingsChange, onRefresh) {
    super(app, settings);
    this.tokenBarEl = null;
    this.clockEl = null;
    this.lunarEl = null;
    this.clockTimer = null;
    this.llmService = llmService;
    this.onSettingsChange = onSettingsChange;
    this.onRefresh = onRefresh;
  }
  get id() {
    return "header";
  }
  async render(container) {
    const header = container.createDiv("dashboard-header");
    const titleRow = header.createDiv("dashboard-header-title-row");
    titleRow.createEl("h2", { text: this.settings.dashboardTitle || "Dashboard", cls: "dashboard-title" });
    const actions = titleRow.createDiv("dashboard-header-actions");
    if (this.settings.dashboardDesc) {
      header.createDiv({ text: this.settings.dashboardDesc, cls: "dashboard-desc" });
    }
    const refreshBtn = actions.createEl("button", { cls: "dashboard-icon-btn", title: "\u5237\u65B0" });
    refreshBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`;
    refreshBtn.addEventListener("click", () => this.onRefresh());
    const cfgBtn = actions.createEl("button", { cls: "dashboard-icon-btn", title: "\u6A21\u578B\u914D\u7F6E" });
    cfgBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    cfgBtn.addEventListener("click", () => {
      new ModelConfigModal(this.app, this.settings, async (s) => {
        await this.onSettingsChange(s);
      }).open();
    });
    const metaRow = header.createDiv("dashboard-header-meta");
    metaRow.createEl("span", { text: `\u6700\u540E\u5237\u65B0: ${(/* @__PURE__ */ new Date()).toLocaleTimeString()}`, cls: "dashboard-refresh-time" });
    const obsVersion = _HeaderComponent.getObsidianVersion(this.app);
    if (obsVersion) {
      metaRow.createEl("span", { text: `Obsidian v${obsVersion}`, cls: "dashboard-version-label" });
    }
    this.clockEl = metaRow.createEl("span", {
      text: _HeaderComponent.fmtClock(/* @__PURE__ */ new Date()),
      cls: "dashboard-clock"
    });
    this.lunarEl = metaRow.createEl("span", {
      text: _HeaderComponent.fmtLunar(/* @__PURE__ */ new Date()),
      cls: "dashboard-lunar"
    });
    this.startClock();
    this.renderTokenBar(header);
  }
  startClock() {
    if (this.clockTimer !== null)
      window.clearInterval(this.clockTimer);
    let lastLunarKey = "";
    this.clockTimer = window.setInterval(() => {
      if (!this.clockEl || !this.clockEl.isConnected) {
        if (this.clockTimer !== null) {
          window.clearInterval(this.clockTimer);
          this.clockTimer = null;
        }
        return;
      }
      const now = /* @__PURE__ */ new Date();
      this.clockEl.textContent = _HeaderComponent.fmtClock(now);
      const key = `${now.toDateString()}#${now.getHours()}`;
      if (this.lunarEl && key !== lastLunarKey) {
        this.lunarEl.textContent = _HeaderComponent.fmtLunar(now);
        lastLunarKey = key;
      }
    }, 1e3);
  }
  destroy() {
    if (this.clockTimer !== null) {
      window.clearInterval(this.clockTimer);
      this.clockTimer = null;
    }
    this.clockEl = null;
    this.lunarEl = null;
    super.destroy();
  }
  static fmtLunar(d) {
    const info = getLunarInfo(d);
    return `${info.ganzhiYear}${info.zodiac}\u5E74\xB7\u519C\u5386${info.lunarMonth}${info.lunarDay}\xB7${info.shichen}`;
  }
  static fmtClock(d) {
    const pad = (n) => String(n).padStart(2, "0");
    const y = d.getFullYear();
    const m = pad(d.getMonth() + 1);
    const day = pad(d.getDate());
    const w = ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"][d.getDay()];
    return `${y}-${m}-${day} \u5468${w} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
  renderTokenBar(header) {
    var _a;
    const bar = header.createDiv("dashboard-header-token");
    this.tokenBarEl = bar;
    let today = 0, thisMonth = 0;
    try {
      const store = this.loadLocalTokenStore();
      const todayStr = _HeaderComponent.fmtDate(/* @__PURE__ */ new Date());
      const monthPrefix = todayStr.slice(0, 7);
      today = (_a = store[todayStr]) != null ? _a : 0;
      for (const [date, tokens] of Object.entries(store)) {
        if (date.startsWith(monthPrefix))
          thisMonth += tokens;
      }
    } catch (e) {
    }
    const makeChip = (label, value) => {
      const chip = bar.createDiv("dashboard-token-chip");
      chip.createEl("span", { text: label, cls: "dashboard-token-chip-label" });
      chip.createEl("span", { text: value, cls: "dashboard-token-chip-value" });
    };
    makeChip("\u4ECA\u65E5", `${today.toLocaleString()} tokens`);
    makeChip("\u672C\u6708", `${thisMonth.toLocaleString()} tokens`);
    if (this.settings.tokenBalanceApiUrl && this.settings.apiKey) {
      (async () => {
        var _a2;
        try {
          const resp = await (0, import_obsidian8.requestUrl)({
            url: this.settings.tokenBalanceApiUrl,
            method: "GET",
            headers: { Authorization: `Bearer ${this.settings.apiKey}` },
            throw: false
          });
          if (resp.status === 200 && ((_a2 = resp.json) == null ? void 0 : _a2.balance_infos)) {
            for (const item of resp.json.balance_infos) {
              makeChip(`\u4F59\u989D(${item.currency})`, item.total_balance);
            }
          }
        } catch (e) {
        }
      })();
    }
  }
  async refreshTokenBar() {
    var _a;
    const bar = this.tokenBarEl;
    if (!bar || !bar.isConnected)
      return;
    let today = 0, thisMonth = 0;
    try {
      const store = this.loadLocalTokenStore();
      const todayStr = _HeaderComponent.fmtDate(/* @__PURE__ */ new Date());
      const monthPrefix = todayStr.slice(0, 7);
      today = (_a = store[todayStr]) != null ? _a : 0;
      for (const [date, tokens] of Object.entries(store)) {
        if (date.startsWith(monthPrefix))
          thisMonth += tokens;
      }
    } catch (e) {
    }
    const chips = bar.querySelectorAll(".dashboard-token-chip-value");
    if (chips.length >= 2) {
      chips[0].textContent = `${today.toLocaleString()} tokens`;
      chips[1].textContent = `${thisMonth.toLocaleString()} tokens`;
    }
  }
  loadLocalTokenStore() {
    try {
      const raw = localStorage.getItem("llm-wiki-dashboard-token-usage");
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
  static fmtDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  static getObsidianVersion(app) {
    var _a, _b;
    try {
      const a = app;
      if (typeof a.version === "string")
        return a.version;
      if (typeof a.appVersion === "string")
        return a.appVersion;
      const ua = navigator.userAgent;
      const m = ua.match(/[Oo]bsidian\/([\d.]+)/);
      if (m)
        return m[1];
      const w = window;
      if ((_b = (_a = w.electronRemote) == null ? void 0 : _a.app) == null ? void 0 : _b.getVersion)
        return w.electronRemote.app.getVersion();
      return "";
    } catch (e) {
      return "";
    }
  }
};

// src/modules/search/SearchComponent.ts
var import_obsidian9 = require("obsidian");
var SearchComponent = class extends BaseComponent {
  constructor() {
    super(...arguments);
    this.index = [];
    this.indexDirty = true;
    this.indexing = false;
    this.inputTimer = null;
    this.searchInput = null;
    this.resultDropdown = null;
    this.blurTimer = null;
    this.vaultHandler = null;
  }
  get id() {
    return "search";
  }
  async render(container) {
    const searchWrap = container.createDiv("dashboard-search-wrap");
    this.searchInput = searchWrap.createEl("input", {
      cls: "dashboard-search-input",
      placeholder: "\u641C\u7D22\u7B14\u8BB0 (\u652F\u6301\u6807\u7B7E#\u3001\u6807\u9898\u3001\u522B\u540D)..."
    });
    this.resultDropdown = searchWrap.createDiv("dashboard-search-dropdown");
    this.resultDropdown.style.display = "none";
    this.ensureVaultListeners();
    this.ensureIndex().catch(() => {
    });
    this.searchInput.addEventListener("input", () => this.handleInput());
    this.searchInput.addEventListener("focus", () => this.handleInput());
    this.searchInput.addEventListener("blur", () => {
      this.blurTimer = setTimeout(() => {
        if (this.resultDropdown)
          this.resultDropdown.style.display = "none";
      }, 200);
    });
    this.searchInput.addEventListener("keydown", (e) => {
      var _a, _b;
      if (e.key === "Escape") {
        if (this.resultDropdown)
          this.resultDropdown.style.display = "none";
        (_a = this.searchInput) == null ? void 0 : _a.blur();
      } else if (e.key === "Enter") {
        const firstItem = (_b = this.resultDropdown) == null ? void 0 : _b.querySelector(".dashboard-search-item");
        if (firstItem)
          firstItem.click();
      }
    });
  }
  async update(_data) {
    this.indexDirty = true;
  }
  destroy() {
    if (this.vaultHandler) {
      this.app.vault.off("create", this.vaultHandler);
      this.app.vault.off("delete", this.vaultHandler);
      this.app.vault.off("rename", this.vaultHandler);
      this.app.metadataCache.off("changed", this.vaultHandler);
      this.vaultHandler = null;
    }
    if (this.blurTimer) {
      clearTimeout(this.blurTimer);
      this.blurTimer = null;
    }
    if (this.inputTimer) {
      clearTimeout(this.inputTimer);
      this.inputTimer = null;
    }
    super.destroy();
  }
  ensureVaultListeners() {
    if (this.vaultHandler)
      return;
    this.vaultHandler = () => {
      this.indexDirty = true;
    };
    this.app.vault.on("create", this.vaultHandler);
    this.app.vault.on("delete", this.vaultHandler);
    this.app.vault.on("rename", this.vaultHandler);
    this.app.metadataCache.on("changed", this.vaultHandler);
  }
  async ensureIndex() {
    if (!this.indexDirty || this.indexing)
      return;
    this.indexing = true;
    try {
      await this.buildIndex();
    } finally {
      this.indexing = false;
    }
  }
  async buildIndex() {
    var _a;
    this.index = [];
    const files = this.app.vault.getFiles().filter((f) => f.extension === "md");
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (i > 0 && i % 50 === 0) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const cache = this.app.metadataCache.getFileCache(file);
      const frontmatter = cache == null ? void 0 : cache.frontmatter;
      const title = (_a = frontmatter == null ? void 0 : frontmatter.title) != null ? _a : "";
      const aliases = [];
      if (frontmatter == null ? void 0 : frontmatter.aliases) {
        if (Array.isArray(frontmatter.aliases))
          aliases.push(...frontmatter.aliases.map(String));
        else
          aliases.push(String(frontmatter.aliases));
      }
      const tags = [];
      if (frontmatter == null ? void 0 : frontmatter.tags) {
        const rawTags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [frontmatter.tags];
        for (const t of rawTags) {
          const s = String(t).replace(/^#/, "");
          tags.push(s);
        }
      }
      if (cache == null ? void 0 : cache.tags) {
        for (const t of cache.tags) {
          const s = t.tag.replace(/^#/, "");
          if (!tags.includes(s))
            tags.push(s);
        }
      }
      const searchText = [file.basename, title, ...aliases, ...tags].join(" ").toLowerCase();
      this.index.push({
        path: file.path,
        basename: file.basename,
        title,
        aliases,
        tags,
        searchText
      });
    }
    this.indexDirty = false;
  }
  fuzzyMatch(text, query) {
    const t = text.toLowerCase();
    const q = query.toLowerCase();
    let qi = 0;
    for (let pi = 0; pi < t.length && qi < q.length; pi++) {
      if (t[pi] === q[qi])
        qi++;
    }
    return qi === q.length;
  }
  doSearch() {
    const q = this.searchInput.value.trim();
    if (this.blurTimer) {
      clearTimeout(this.blurTimer);
      this.blurTimer = null;
    }
    if (!this.resultDropdown)
      return;
    if (!q) {
      this.resultDropdown.empty();
      this.resultDropdown.style.display = "none";
      return;
    }
    const isTagSearch = q.startsWith("#");
    const query = isTagSearch ? q.slice(1) : q;
    const lowerQuery = query.toLowerCase();
    const scored = [];
    for (const entry of this.index) {
      let bestScore = 0;
      let matchType = "fuzzy";
      if (isTagSearch) {
        const exactTag = entry.tags.some((t) => t.toLowerCase() === lowerQuery);
        const partialTag = entry.tags.some((t) => t.toLowerCase().includes(lowerQuery));
        if (exactTag) {
          bestScore = 50;
          matchType = "tag";
        } else if (partialTag) {
          bestScore = 40;
          matchType = "tag";
        }
      }
      if (entry.basename.toLowerCase() === lowerQuery) {
        bestScore = Math.max(bestScore, 60);
        matchType = "filename";
      } else if (entry.basename.toLowerCase().startsWith(lowerQuery)) {
        bestScore = Math.max(bestScore, 55);
        matchType = "filename";
      } else if (this.fuzzyMatch(entry.basename, query)) {
        bestScore = Math.max(bestScore, 35);
        matchType = "fuzzy";
      }
      if (entry.title && entry.title.toLowerCase() === lowerQuery) {
        bestScore = Math.max(bestScore, 45);
        matchType = "title";
      } else if (entry.title && entry.title.toLowerCase().includes(lowerQuery)) {
        bestScore = Math.max(bestScore, 30);
        matchType = "title";
      }
      for (const alias of entry.aliases) {
        if (alias.toLowerCase() === lowerQuery) {
          bestScore = Math.max(bestScore, 42);
          matchType = "alias";
        } else if (alias.toLowerCase().includes(lowerQuery)) {
          bestScore = Math.max(bestScore, 28);
          matchType = "alias";
        }
      }
      if (!isTagSearch && this.fuzzyMatch(entry.searchText, query) && bestScore === 0) {
        bestScore = 10;
        matchType = "fuzzy";
      }
      if (bestScore > 0)
        scored.push({ entry, score: bestScore, matchType });
    }
    scored.sort((a, b) => b.score - a.score);
    const results = scored.slice(0, 10);
    this.resultDropdown.empty();
    if (results.length === 0) {
      this.resultDropdown.style.display = "none";
      return;
    }
    for (const { entry, matchType } of results) {
      const item = this.resultDropdown.createDiv("dashboard-search-item");
      const nameEl = item.createEl("span", { text: entry.basename, cls: "dashboard-search-item-name" });
      item.createEl("span", { text: entry.path, cls: "dashboard-search-item-path" });
      const typeLabels = {
        filename: "\u6587\u4EF6",
        title: "\u6807\u9898",
        alias: "\u522B\u540D",
        tag: "\u6807\u7B7E",
        fuzzy: "\u5339\u914D"
      };
      const typeBadge = item.createEl("span", {
        text: typeLabels[matchType],
        cls: `dashboard-search-result-type dashboard-search-type-${matchType}`
      });
      item.addEventListener("mousedown", async (e) => {
        e.preventDefault();
        if (this.resultDropdown)
          this.resultDropdown.style.display = "none";
        if (this.searchInput)
          this.searchInput.value = "";
        const f = this.app.vault.getAbstractFileByPath(entry.path);
        if (f instanceof import_obsidian9.TFile)
          await this.app.workspace.getLeaf(false).openFile(f);
      });
    }
    this.resultDropdown.style.display = "block";
  }
  handleInput() {
    if (this.inputTimer)
      clearTimeout(this.inputTimer);
    this.inputTimer = setTimeout(() => {
      this.runSearch();
    }, 150);
  }
  async runSearch() {
    await this.ensureIndex();
    this.doSearch();
  }
};

// src/modules/workspace-bar/WorkspaceBarComponent.ts
var import_obsidian10 = require("obsidian");
var WorkspaceBarComponent = class extends BaseComponent {
  constructor(app, settings, fileService, reportService) {
    super(app, settings);
    this.fileService = fileService;
    this.reportService = reportService;
  }
  get id() {
    return "workspace-bar";
  }
  updateSettings(settings) {
    super.updateSettings(settings);
    this.reportService.updateSettings(settings);
  }
  async render(container) {
    var _a, _b;
    const bar = container.createDiv("dashboard-workspace-bar");
    const section = (label) => {
      const block = bar.createDiv("dashboard-workspace-section");
      block.createEl("span", { text: label, cls: "dashboard-workspace-label" });
      return block.createDiv("dashboard-workspace-items");
    };
    const reportItems = section("\u4ECA\u65E5");
    const dailyCfg = this.settings.reportConfigs.daily;
    if (dailyCfg.enabled) {
      const today = /* @__PURE__ */ new Date();
      const path = this.reportService.resolveReportPath("daily", today);
      const exists = this.app.vault.getAbstractFileByPath(path) instanceof import_obsidian10.TFile;
      const btn = reportItems.createEl("button", {
        text: exists ? "\u{1F4D3} \u6253\u5F00\u65E5\u62A5" : "\u{1F4D3} \u65B0\u5EFA\u65E5\u62A5",
        cls: "dashboard-workspace-chip"
      });
      btn.addEventListener("click", () => this.reportService.openOrCreateReport("daily", today));
    } else {
      reportItems.createEl("span", { text: "\u65E5\u62A5\u672A\u542F\u7528", cls: "dashboard-workspace-muted" });
    }
    const recentItems = section("\u6700\u8FD1\u4FEE\u6539");
    const recent = this.fileService.getRecentlyModified(3);
    if (recent.length === 0) {
      recentItems.createEl("span", { text: "\u65E0", cls: "dashboard-workspace-muted" });
    } else {
      for (const rf of recent) {
        const chip = recentItems.createEl("button", {
          cls: "dashboard-workspace-chip",
          title: rf.path
        });
        const name2 = (_a = rf.path.split("/").pop()) != null ? _a : rf.path;
        chip.createEl("span", { text: name2, cls: "dashboard-workspace-chip-name" });
        chip.createEl("span", { text: formatRelativeTime(rf.mtime), cls: "dashboard-workspace-chip-time" });
        chip.addEventListener("click", () => this.fileService.openFile(rf.path));
      }
    }
    const llmItems = section("\u4E0A\u6B21 LLM \u8F93\u51FA");
    const lastStored = loadLastLlmOutput();
    const storedRecent = (lastStored == null ? void 0 : lastStored.path) && this.app.vault.getAbstractFileByPath(lastStored.path) instanceof import_obsidian10.TFile ? { path: lastStored.path, mtime: lastStored.time } : null;
    const latestOutput = storedRecent != null ? storedRecent : this.fileService.getLatestInFolder("outputs");
    if (!latestOutput) {
      llmItems.createEl("span", { text: "\u6682\u65E0 outputs \u6587\u4EF6", cls: "dashboard-workspace-muted" });
    } else {
      const chip = llmItems.createEl("button", { cls: "dashboard-workspace-chip", title: latestOutput.path });
      chip.createEl("span", {
        text: (_b = latestOutput.path.split("/").pop()) != null ? _b : latestOutput.path,
        cls: "dashboard-workspace-chip-name"
      });
      chip.createEl("span", {
        text: formatRelativeTime(latestOutput.mtime),
        cls: "dashboard-workspace-chip-time"
      });
      chip.addEventListener("click", () => this.fileService.openFile(latestOutput.path));
    }
  }
};

// src/modules/file-stats/FileStatsComponent.ts
var import_obsidian12 = require("obsidian");

// src/modules/file-stats/FolderConfigModal.ts
var import_obsidian11 = require("obsidian");
var FolderConfigModal = class extends import_obsidian11.Modal {
  constructor(app, settings, fileService, onSave) {
    super(app);
    this.settings = { ...settings };
    this.fileService = fileService;
    this.onSave = onSave;
    this.selected = new Set(settings.trackedFolders);
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("dashboard-modal");
    contentEl.createEl("h2", { text: "\u7EDF\u8BA1\u6587\u4EF6\u5939\u914D\u7F6E" });
    contentEl.createEl("p", {
      text: "\u9009\u62E9\u9700\u8981\u5355\u72EC\u7EDF\u8BA1\u6570\u91CF\u7684\u6587\u4EF6\u5939\u3002\u672A\u9009\u4E2D\u7684\u6587\u4EF6\u5939\u4ECD\u8BA1\u5165 Vault \u603B\u6570\u3002",
      cls: "dashboard-modal-desc"
    });
    const vaultPaths = this.fileService.getFolderPaths();
    const allPaths = [.../* @__PURE__ */ new Set([...vaultPaths, ...this.settings.trackedFolders])].sort();
    const checkboxWrap = contentEl.createDiv("dashboard-checkbox-grid");
    const existingSet = new Set(vaultPaths);
    for (const path of allPaths) {
      const exists = existingSet.has(path);
      const label = checkboxWrap.createEl("label", { cls: "dashboard-checkbox-label" });
      const cb = label.createEl("input", { type: "checkbox" });
      cb.checked = this.selected.has(path);
      label.appendText(path);
      if (!exists) {
        label.createEl("span", { text: " (\u4E0D\u5B58\u5728)", cls: "dashboard-checkbox-missing" });
      }
      cb.addEventListener("change", () => {
        if (cb.checked)
          this.selected.add(path);
        else
          this.selected.delete(path);
      });
    }
    const actions = contentEl.createDiv("dashboard-modal-actions");
    actions.style.cssText = "justify-content:flex-end;";
    actions.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
    const saveBtn = actions.createEl("button", { text: "\u4FDD\u5B58", cls: "mod-cta" });
    saveBtn.addEventListener("click", () => {
      this.settings.trackedFolders = [...this.selected];
      this.onSave(this.settings);
      this.close();
      new import_obsidian11.Notice("\u6587\u4EF6\u5939\u914D\u7F6E\u5DF2\u4FDD\u5B58");
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/modules/file-stats/FileStatsComponent.ts
function formatSize(bytes) {
  if (bytes >= 1e9)
    return `${(bytes / 1e9).toFixed(1)} GB`;
  if (bytes >= 1e6)
    return `${(bytes / 1e6).toFixed(1)} MB`;
  if (bytes >= 1e3)
    return `${(bytes / 1e3).toFixed(1)} KB`;
  return `${bytes} B`;
}
var FileStatsComponent = class extends BaseComponent {
  constructor(app, settings, onSettingsChange) {
    super(app, settings);
    this.statsContainer = null;
    this.recentContainer = null;
    this.fileService = new FileService(app);
    this.onSettingsChange = onSettingsChange;
  }
  get id() {
    return "file-stats";
  }
  async render(container) {
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const fsTitleWrap = header.createDiv("dashboard-module-title-wrap");
    fsTitleWrap.createEl("span", { text: "\u{1F4C1}", cls: "dashboard-module-icon" });
    fsTitleWrap.createEl("span", { text: "\u6587\u4EF6\u7EDF\u8BA1", cls: "dashboard-module-title" });
    const totalSize = this.app.vault.getFiles().reduce((sum, f) => sum + f.stat.size, 0);
    fsTitleWrap.createEl("span", { text: `\u5171 ${formatSize(totalSize)}`, cls: "dashboard-module-badge" });
    const addBtn = header.createEl("button", { cls: "dashboard-icon-btn", title: "\u589E\u52A0\u6587\u4EF6\u7EDF\u8BA1" });
    addBtn.style.marginLeft = "auto";
    addBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
    addBtn.addEventListener("click", () => {
      new FolderConfigModal(this.app, this.settings, this.fileService, async (s) => {
        await this.onSettingsChange(s);
      }).open();
    });
    const body = mod.createDiv("dashboard-module-body");
    this.statsContainer = body.createDiv();
    await this.renderFileStats(this.statsContainer);
    this.recentContainer = body.createDiv({ cls: "dashboard-recent-section" });
    this.renderRecentFiles(this.recentContainer);
  }
  async refreshExternal() {
    if (this.statsContainer && this.statsContainer.isConnected) {
      await this.renderFileStats(this.statsContainer);
    }
    if (this.recentContainer && this.recentContainer.isConnected) {
      this.renderRecentFiles(this.recentContainer);
    }
  }
  async renderFileStats(container) {
    container.empty();
    let stats;
    try {
      stats = await this.fileService.getStats(this.settings.trackedFolders);
    } catch (e) {
      container.createDiv({ text: "\u52A0\u8F7D\u5931\u8D25", cls: "dashboard-error" });
      return;
    }
    const totalRow = container.createDiv("dashboard-stat-total");
    totalRow.createEl("span", { text: "Vault \u603B\u6587\u4EF6" });
    totalRow.createEl("strong", { text: String(stats.total) });
    if (stats.folderStats.length > 0) {
      const maxCount = Math.max(...stats.folderStats.map((f) => f.count), 1);
      const list = container.createDiv("dashboard-folder-list");
      for (const fs of stats.folderStats) {
        const row = list.createDiv("dashboard-folder-row");
        const nameEl = row.createEl("span", { text: fs.name, cls: "dashboard-folder-row-name", title: fs.name });
        nameEl.addEventListener("click", () => {
          this.fileService.toggleFolderInExplorer(fs.name);
        });
        const barWrap = row.createDiv("dashboard-folder-row-bar-wrap");
        barWrap.createDiv("dashboard-folder-row-bar-fill").style.width = `${Math.round(fs.count / maxCount * 100)}%`;
        row.createEl("span", { text: String(fs.count), cls: "dashboard-folder-row-count" });
      }
    }
    const anomaly = container.createDiv("dashboard-anomaly-row");
    this.createBadge(anomaly, `\u26A0 \u5B64\u7ACB ${stats.orphanCount}`, stats.orphanCount > 0 ? "warn" : "ok", `\u5B64\u7ACB\u9875\u9762\uFF08${stats.orphanCount}\uFF09`, stats.orphanFiles);
    this.createBadge(anomaly, `\u26A0 \u65E0\u6765\u6E90 ${stats.nosourceCount}`, stats.nosourceCount > 0 ? "warn" : "", `\u65E0\u6765\u6E90\u9875\u9762\uFF08${stats.nosourceCount}\uFF09`, stats.nosourceFiles);
    this.createBadge(anomaly, `\u26A0 \u7A7A\u767D ${stats.emptyCount}`, stats.emptyCount > 0 ? "warn" : "", `\u7A7A\u767D\u9875\u9762\uFF08${stats.emptyCount}\uFF09`, stats.emptyFilesList);
    const health = container.createDiv("dashboard-health");
    const healthLabel = health.createDiv("dashboard-health-label");
    healthLabel.createEl("span", { text: "\u5065\u5EB7\u5EA6" });
    healthLabel.createEl("strong", { text: `${stats.healthScore}\u5206\uFF08\u5B64\u7ACB\u536040% + \u65E0\u6765\u6E90\u536030% + \u7A7A\u767D\u536030%\uFF09` });
    const healthTrack = health.createDiv("dashboard-health-track");
    const healthFill = healthTrack.createDiv("dashboard-health-fill");
    healthFill.style.width = `${stats.healthScore}%`;
    healthFill.style.background = stats.healthScore >= 80 ? "var(--color-green)" : stats.healthScore >= 50 ? "var(--color-yellow)" : "var(--color-red)";
  }
  renderRecentFiles(container) {
    container.empty();
    const recentFiles = this.fileService.getRecentlyModified(5);
    if (recentFiles.length === 0)
      return;
    container.createEl("span", { text: "\u6700\u8FD1\u4FEE\u6539", cls: "dashboard-recent-title" });
    const list = container.createDiv("dashboard-recent-list");
    for (const rf of recentFiles) {
      const row = list.createDiv("dashboard-recent-row");
      const nameEl = row.createEl("span", { text: rf.path, cls: "dashboard-recent-path", title: rf.path });
      nameEl.addEventListener("click", () => {
        const f = this.app.vault.getAbstractFileByPath(rf.path);
        if (f instanceof import_obsidian12.TFile)
          this.app.workspace.getLeaf(false).openFile(f);
      });
      row.createEl("span", { text: formatRelativeTime(rf.mtime), cls: "dashboard-recent-time" });
    }
  }
  createBadge(parent, text, level, tooltip, files) {
    const badge = parent.createEl("span", { text, cls: `dashboard-badge dashboard-badge-${level}` });
    if (!files || files.length === 0)
      return;
    attachFileListPopover(badge, files, tooltip != null ? tooltip : text, (filePath) => {
      const f = this.app.vault.getAbstractFileByPath(filePath);
      if (f instanceof import_obsidian12.TFile)
        this.app.workspace.getLeaf(false).openFile(f);
    });
  }
};

// src/modules/heatmap/HeatmapComponent.ts
var import_obsidian14 = require("obsidian");

// src/modules/heatmap/ReportConfigModal.ts
var import_obsidian13 = require("obsidian");
var REPORT_LABELS2 = {
  daily: "\u65E5\u62A5",
  weekly: "\u5468\u62A5",
  monthly: "\u6708\u62A5",
  quarterly: "\u5B63\u62A5",
  yearly: "\u5E74\u62A5"
};
var TOKEN_HELP = "\u683C\u5F0F\u4EE4\u724C: YYYY(\u5E74) YY(\u5E74\u540E\u4E24\u4F4D) MM(\u6708\u8865\u96F6) M(\u6708) DD(\u65E5\u8865\u96F6) D(\u65E5) ww(\u5468\u8865\u96F6) w(\u5468) Q(\u5B63\u5EA6) [\u6587\u5B57](\u539F\u6587\u8F93\u51FA)";
var EXAMPLE = {
  daily: "YYYY/MM/YYYY-MM-DD",
  weekly: "YYYY/MM/YYYY-[W]ww",
  monthly: "YYYY/MM/YYYY-MM",
  quarterly: "YYYY/MM/YYYY-[Q]Q",
  yearly: "YYYY/YYYY"
};
var ReportConfigModal = class extends import_obsidian13.Modal {
  constructor(app, configs, onSave) {
    super(app);
    this.onSave = onSave;
    this.mdFiles = [];
    this.folders = [];
    this.configs = JSON.parse(JSON.stringify(configs));
    const files = this.app.vault.getMarkdownFiles();
    this.mdFiles = files.map((f) => ({ path: f.path.replace(/\.md$/, ""), name: f.path })).sort((a, b) => a.name.localeCompare(b.name));
    const dirSet = /* @__PURE__ */ new Set();
    dirSet.add("");
    for (const f of this.app.vault.getAllLoadedFiles()) {
      if (f instanceof import_obsidian13.TFolder)
        dirSet.add(f.path);
    }
    this.folders = [...dirSet].sort();
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("dashboard-modal");
    contentEl.createEl("h2", { text: "\u62A5\u8868\u914D\u7F6E" });
    const activeTab = {};
    let currentType = "daily";
    const tabBar = contentEl.createDiv("dashboard-report-tabs");
    const panel = contentEl.createDiv("dashboard-report-panel");
    const showTab = (type) => {
      currentType = type;
      for (const [t, el] of Object.entries(activeTab)) {
        el.classList.toggle("active", t === type);
      }
      this.renderTabContent(panel, type);
    };
    for (const type of Object.keys(REPORT_LABELS2)) {
      const tab = tabBar.createEl("button", {
        text: REPORT_LABELS2[type],
        cls: "dashboard-report-tab"
      });
      tab.addEventListener("click", () => showTab(type));
      activeTab[type] = tab;
    }
    showTab("daily");
    contentEl.createDiv({ text: TOKEN_HELP, cls: "dashboard-field-hint" });
    const actions = contentEl.createDiv("dashboard-modal-actions");
    actions.style.cssText = "justify-content:flex-end;";
    actions.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
    const saveBtn = actions.createEl("button", { text: "\u4FDD\u5B58", cls: "mod-cta" });
    saveBtn.addEventListener("click", () => {
      this.onSave(this.configs);
      this.close();
      new import_obsidian13.Notice("\u62A5\u8868\u914D\u7F6E\u5DF2\u4FDD\u5B58");
    });
  }
  renderTabContent(panel, type) {
    panel.empty();
    const cfg = this.configs[type];
    this.createToggle(panel, "\u542F\u7528", cfg.enabled, (v) => cfg.enabled = v);
    this.createToggle(panel, "\u65B0\u5EFA\u65F6\u5F39\u7A97\u786E\u8BA4", cfg.confirmBeforeCreate, (v) => cfg.confirmBeforeCreate = v);
    this.createDirectorySelect(panel, cfg);
    this.createFormatField(panel, cfg, type);
    this.createTemplateField(panel, cfg);
  }
  createToggle(parent, label, value, onChange) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: label });
    const toggle = row.createEl("label", { cls: "dashboard-toggle" });
    const cb = toggle.createEl("input");
    cb.type = "checkbox";
    cb.checked = value;
    cb.addEventListener("change", () => onChange(cb.checked));
    toggle.createEl("span", { cls: "dashboard-toggle-slider" });
  }
  createDirectorySelect(parent, cfg) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: "\u5B58\u653E\u76EE\u5F55" });
    const wrap = row.createDiv("dashboard-select-wrap");
    const select = wrap.createEl("select");
    for (const f of this.folders) {
      const label = f || "\uFF08vault \u6839\u76EE\u5F55\uFF09";
      const opt = select.createEl("option", { value: f, text: label });
      if (f === cfg.directory)
        opt.selected = true;
    }
    if (cfg.directory && !this.folders.includes(cfg.directory)) {
      const opt = select.createEl("option", { value: cfg.directory, text: `${cfg.directory}\uFF08\u81EA\u5B9A\u4E49\uFF09` });
      opt.selected = true;
    }
    select.addEventListener("change", () => {
      cfg.directory = select.value;
    });
  }
  createFormatField(parent, cfg, type) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: "\u6587\u4EF6\u8DEF\u5F84\u683C\u5F0F" });
    const input = row.createEl("input");
    input.type = "text";
    input.placeholder = EXAMPLE[type];
    input.value = cfg.filenameFormat;
    const preview = row.createDiv("dashboard-format-preview");
    const updatePreview = () => {
      try {
        preview.textContent = `\u793A\u4F8B: ${this.formatMomentDate(/* @__PURE__ */ new Date(), input.value || EXAMPLE[type])}`;
      } catch (e) {
        preview.textContent = "\u793A\u4F8B: \uFF08\u683C\u5F0F\u65E0\u6548\uFF09";
      }
    };
    updatePreview();
    input.addEventListener("input", () => {
      cfg.filenameFormat = input.value.trim();
      updatePreview();
    });
  }
  formatMomentDate(date, format) {
    const y = String(date.getFullYear());
    const m = String(date.getMonth() + 1);
    const d = String(date.getDate());
    const temp = new Date(date.getTime());
    temp.setHours(0, 0, 0, 0);
    temp.setDate(temp.getDate() + 3 - (temp.getDay() + 6) % 7);
    const week1 = new Date(temp.getFullYear(), 0, 4);
    const w = String(1 + Math.round(((temp.getTime() - week1.getTime()) / 864e5 - 3 + (week1.getDay() + 6) % 7) / 7));
    const Q = String(Math.floor(date.getMonth() / 3) + 1);
    let result = format.replace(/\[([^\]]+)\]/g, "$1");
    result = result.replace(/YYYY/g, y).replace(/YY/g, y.slice(2)).replace(/MM/g, m.padStart(2, "0")).replace(/DD/g, d.padStart(2, "0")).replace(/ww/g, w.padStart(2, "0")).replace(/M/g, m).replace(/D/g, d).replace(/w/g, w).replace(/Q/g, Q);
    return result;
  }
  createTemplateField(parent, cfg) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: "\u6A21\u677F\u6587\u4EF6" });
    const wrap = row.createDiv("dashboard-select-wrap");
    const listId = `dashboard-report-template-${Math.random().toString(36).slice(2)}`;
    const input = wrap.createEl("input", {
      type: "text",
      value: cfg.templatePath,
      placeholder: "\u8F93\u5165\u6A21\u677F\u8DEF\u5F84\uFF0C\u6216\u4ECE\u5339\u914D\u9879\u9009\u62E9\uFF1B\u7559\u7A7A\u5219\u4E0D\u4F7F\u7528\u6A21\u677F",
      attr: { list: listId, autocomplete: "off" }
    });
    input.value = cfg.templatePath;
    const list = wrap.createEl("datalist");
    list.id = listId;
    for (const file of this.mdFiles) {
      list.createEl("option", { value: file.path });
    }
    input.addEventListener("input", () => {
      cfg.templatePath = input.value.trim();
    });
  }
  createTextField(parent, label, value, onChange, placeholder) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: label });
    const input = row.createEl("input");
    input.type = "text";
    input.placeholder = placeholder;
    input.value = value;
    input.addEventListener("input", () => onChange(input.value));
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/modules/heatmap/HeatmapComponent.ts
var HeatmapComponent = class _HeatmapComponent extends BaseComponent {
  constructor(app, settings, heatmapService, onSettingsChange) {
    super(app, settings);
    this.currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    this.bodyEl = null;
    this.yearLabelEl = null;
    this.nextBtnEl = null;
    // ── Report helpers ──
    this.REPORT_NAMES = {
      daily: "\u65E5\u62A5",
      weekly: "\u5468\u62A5",
      monthly: "\u6708\u62A5",
      quarterly: "\u5B63\u62A5",
      yearly: "\u5E74\u62A5"
    };
    this.heatmapService = heatmapService;
    this.onSettingsChange = onSettingsChange;
  }
  get id() {
    return "heatmap";
  }
  async render(container) {
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const hmTitleWrap = header.createDiv("dashboard-module-title-wrap");
    hmTitleWrap.createEl("span", { text: "\u{1F5D3}", cls: "dashboard-module-icon" });
    hmTitleWrap.createEl("span", { text: "\u5DE5\u4F5C\u70ED\u529B\u56FE", cls: "dashboard-module-title" });
    const yearNav = header.createDiv("dashboard-heatmap-year-nav");
    const prevBtn = yearNav.createEl("span", { text: "\u25C0", cls: "dashboard-heatmap-year-arrow" });
    const yearLabel = yearNav.createEl("span", { text: String(this.currentYear), cls: "dashboard-heatmap-year-label clickable" });
    this.yearLabelEl = yearLabel;
    yearLabel.addEventListener("click", () => {
      if (this.settings.reportConfigs.yearly.enabled) {
        this.openOrCreateReport("yearly", new Date(this.currentYear, 0, 1));
      }
    });
    const nextBtn = yearNav.createEl("span", { text: "\u25B6", cls: "dashboard-heatmap-year-arrow" });
    this.nextBtnEl = nextBtn;
    const cfgBtn = yearNav.createEl("button", { cls: "dashboard-heatmap-config-btn", title: "\u65E5\u62A5/\u5468\u62A5\u914D\u7F6E" });
    cfgBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    cfgBtn.addEventListener("click", () => {
      new ReportConfigModal(this.app, this.settings.reportConfigs, async (configs) => {
        this.settings.reportConfigs = configs;
        await this.onSettingsChange(this.settings);
      }).open();
    });
    const thisYear = (/* @__PURE__ */ new Date()).getFullYear();
    if (this.currentYear >= thisYear)
      nextBtn.addClass("disabled");
    prevBtn.addEventListener("click", () => {
      this.currentYear--;
      this.refreshYear();
    });
    nextBtn.addEventListener("click", () => {
      if (this.currentYear < thisYear) {
        this.currentYear++;
        this.refreshYear();
      }
    });
    const body = mod.createDiv("dashboard-module-body");
    this.bodyEl = body;
    this.renderBody(body);
  }
  refreshYear() {
    if (this.yearLabelEl)
      this.yearLabelEl.textContent = String(this.currentYear);
    if (this.nextBtnEl) {
      const thisYear = (/* @__PURE__ */ new Date()).getFullYear();
      if (this.currentYear >= thisYear)
        this.nextBtnEl.addClass("disabled");
      else
        this.nextBtnEl.removeClass("disabled");
    }
    if (this.bodyEl && this.bodyEl.isConnected) {
      this.bodyEl.empty();
      this.renderBody(this.bodyEl);
    }
  }
  renderBody(body) {
    var _a;
    const now = /* @__PURE__ */ new Date();
    const todayStr = fmtDate(now);
    const data = this.heatmapService.getDataSync();
    const maxVal = Math.max(...Object.values(data), 1);
    const year = this.currentYear;
    const DAYS = ["Mon", "", "Wed", "", "Fri", "", "Sun"];
    const mainWrap = body.createDiv("dashboard-heatmap-main-wrap");
    const dayCol = mainWrap.createDiv("dashboard-heatmap-days");
    dayCol.createDiv({ cls: "dashboard-heatmap-days-spacer" });
    for (const d of DAYS) {
      dayCol.createDiv({ text: d, cls: "dashboard-heatmap-day-label" });
    }
    const monthsWrap = mainWrap.createDiv("dashboard-heatmap-months-wrap");
    for (let m = 0; m < 12; m++) {
      const monthBlock = monthsWrap.createDiv("dashboard-heatmap-month-block");
      if (year === now.getFullYear() && m === now.getMonth()) {
        monthBlock.addClass("current-month");
      }
      const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const monthLabel = monthBlock.createDiv({ text: MONTHS[m], cls: "dashboard-heatmap-month-label clickable" });
      monthLabel.addEventListener("click", () => {
        if (this.settings.reportConfigs.monthly.enabled) {
          this.openOrCreateReport("monthly", new Date(year, m, 1));
        }
      });
      const firstDay = new Date(year, m, 1);
      const firstDow = firstDay.getDay();
      const startOffset = firstDow === 0 ? 6 : firstDow - 1;
      const daysInMonth = new Date(year, m + 1, 0).getDate();
      const grid = monthBlock.createDiv("dashboard-heatmap-grid");
      for (let p = 0; p < startOffset; p++) {
        grid.createDiv({ cls: "dashboard-heatmap-cell future" });
      }
      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = new Date(year, m, day);
        const dateStr = fmtDate(cellDate);
        const val = (_a = data[dateStr]) != null ? _a : 0;
        const intensity = val === 0 ? 0 : Math.ceil(val / maxVal * 4);
        const isToday = dateStr === todayStr;
        const isFuture = cellDate > now;
        const cell = grid.createDiv({
          cls: [
            "dashboard-heatmap-cell",
            `level-${intensity}`,
            isToday ? "today" : "",
            isFuture ? "future" : ""
          ].filter(Boolean).join(" ")
        });
        cell.setAttribute("data-date", dateStr);
        cell.setAttribute("data-count", String(val));
        if (!isFuture) {
          cell.style.cursor = "pointer";
        }
      }
    }
    if (year === now.getFullYear()) {
      let attempts = 0;
      const alignCurrentMonth = () => {
        if (!monthsWrap.isConnected) {
          if (attempts++ < 20)
            requestAnimationFrame(alignCurrentMonth);
          return;
        }
        const currentBlock = monthsWrap.children[now.getMonth()];
        const firstBlock = monthsWrap.firstElementChild;
        if (currentBlock && firstBlock) {
          const target = Math.max(0, currentBlock.offsetLeft - firstBlock.offsetLeft);
          monthsWrap.scrollLeft = target;
          requestAnimationFrame(() => {
            if (monthsWrap.isConnected)
              monthsWrap.scrollLeft = target;
          });
        }
      };
      requestAnimationFrame(alignCurrentMonth);
    } else {
      monthsWrap.scrollLeft = 0;
    }
    let tooltip = null;
    const removeTooltip = () => {
      tooltip == null ? void 0 : tooltip.remove();
      tooltip = null;
    };
    body.addEventListener("mouseover", (e) => {
      const cell = e.target.closest(".dashboard-heatmap-cell");
      if (!cell || cell.classList.contains("future"))
        return;
      const date = cell.getAttribute("data-date");
      const count = cell.getAttribute("data-count");
      if (!date)
        return;
      removeTooltip();
      const rect = cell.getBoundingClientRect();
      tooltip = document.body.createDiv("dashboard-heatmap-tip");
      tooltip.textContent = `${date}: ${count != null ? count : "0"} \u6B21\u64CD\u4F5C`;
      tooltip.style.top = `${rect.top - 28}px`;
      tooltip.style.left = `${Math.min(rect.left, window.innerWidth - 160)}px`;
    });
    body.addEventListener("mouseout", (e) => {
      const cell = e.target.closest(".dashboard-heatmap-cell");
      if (!cell)
        return;
      const related = e.relatedTarget;
      if (related && cell.contains(related))
        return;
      removeTooltip();
    });
    body.addEventListener("click", (e) => {
      const cell = e.target.closest(".dashboard-heatmap-cell");
      if (!cell || cell.classList.contains("future"))
        return;
      const date = cell.getAttribute("data-date");
      if (!date)
        return;
      this.openOrCreateReport("daily", new Date(date));
    });
    const legendRow = body.createDiv("dashboard-heatmap-legend-row");
    const legend = legendRow.createDiv("dashboard-heatmap-legend");
    legend.createEl("span", { text: "\u5C11", cls: "dashboard-heatmap-legend-label" });
    for (let i = 0; i <= 4; i++) {
      legend.createDiv({ cls: `dashboard-heatmap-cell level-${i} legend-cell` });
    }
    legend.createEl("span", { text: "\u591A", cls: "dashboard-heatmap-legend-label" });
    const isCurrentYear = year === (/* @__PURE__ */ new Date()).getFullYear();
    const statsRow = legendRow.createDiv("dashboard-heatmap-stats");
    if (isCurrentYear) {
      const now2 = /* @__PURE__ */ new Date();
      const startOfWeek = new Date(now2);
      startOfWeek.setDate(now2.getDate() - (now2.getDay() + 6) % 7);
      const startOfMonth = new Date(now2.getFullYear(), now2.getMonth(), 1);
      const startOfYear = new Date(year, 0, 1);
      let weekCount = 0, monthCount = 0, yearCount = 0;
      for (const [d, c] of Object.entries(data)) {
        if (d >= fmtDate(startOfWeek))
          weekCount += c;
        if (d >= fmtDate(startOfMonth))
          monthCount += c;
        if (d >= fmtDate(startOfYear))
          yearCount += c;
      }
      statsRow.createEl("span", { text: `\u672C\u5468 ${weekCount} \u6B21` });
      statsRow.createEl("span", { text: `\u672C\u6708 ${monthCount} \u6B21` });
      statsRow.createEl("span", { text: `\u4ECA\u5E74 ${yearCount} \u6B21` });
    } else {
      const startOfYear = new Date(year, 0, 1);
      const endOfYear = new Date(year + 1, 0, 1);
      const endOfYearStr = fmtDate(endOfYear);
      let yearCount = 0;
      for (const [d, c] of Object.entries(data)) {
        if (d >= fmtDate(startOfYear) && d < endOfYearStr)
          yearCount += c;
      }
      statsRow.createEl("span", { text: `${year} \u5E74 ${yearCount} \u6B21` });
    }
  }
  resolveReportPath(type, date) {
    const cfg = this.settings.reportConfigs[type];
    const relPath = _HeatmapComponent.formatMomentDate(date, cfg.filenameFormat);
    const dir = cfg.directory.replace(/^\/+|\/+$/g, "");
    return dir ? `${dir}/${relPath}.md` : `${relPath}.md`;
  }
  async openOrCreateReport(type, date) {
    const cfg = this.settings.reportConfigs[type];
    const path = this.resolveReportPath(type, date);
    const file = this.app.vault.getAbstractFileByPath(path);
    if (file instanceof import_obsidian14.TFile) {
      await this.app.workspace.getLeaf(false).openFile(file);
      return;
    }
    const doCreate = async () => {
      let content = "";
      if (cfg.templatePath) {
        const tpl = this.app.vault.getAbstractFileByPath(`${cfg.templatePath}.md`);
        if (tpl instanceof import_obsidian14.TFile)
          content = renderReportTemplate(await this.app.vault.read(tpl), path, date);
      }
      const segs = path.split("/");
      let acc = "";
      for (let i = 0; i < segs.length - 1; i++) {
        acc += (acc ? "/" : "") + segs[i];
        if (!this.app.vault.getAbstractFileByPath(acc)) {
          try {
            await this.app.vault.createFolder(acc);
          } catch (e) {
          }
        }
      }
      const created = await this.app.vault.create(path, content);
      await this.app.workspace.getLeaf(false).openFile(created);
    };
    if (cfg.confirmBeforeCreate) {
      const name2 = this.REPORT_NAMES[type];
      new class extends import_obsidian14.Modal {
        onOpen() {
          this.contentEl.createEl("p", { text: `${name2}\u4E0D\u5B58\u5728\uFF0C\u662F\u5426\u65B0\u5EFA\uFF1F` });
          this.contentEl.createEl("p", { text: path, cls: "dashboard-field-hint" });
          const btns = this.contentEl.createDiv("dashboard-confirm-btns");
          btns.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
          btns.createEl("button", { text: "\u65B0\u5EFA", cls: "mod-cta" }).addEventListener("click", async () => {
            this.close();
            try {
              await doCreate();
            } catch (e) {
              new import_obsidian14.Notice(`\u521B\u5EFA\u5931\u8D25: ${e.message}`);
            }
          });
        }
        onClose() {
          this.contentEl.empty();
        }
      }(this.app).open();
    } else {
      try {
        await doCreate();
      } catch (e) {
        new import_obsidian14.Notice(`\u521B\u5EFA${name}\u5931\u8D25: ${e.message}`);
      }
    }
  }
  static formatMomentDate(date, format) {
    const y = String(date.getFullYear());
    const m = String(date.getMonth() + 1);
    const d = String(date.getDate());
    const temp = new Date(date.getTime());
    temp.setHours(0, 0, 0, 0);
    temp.setDate(temp.getDate() + 3 - (temp.getDay() + 6) % 7);
    const week1 = new Date(temp.getFullYear(), 0, 4);
    const w = String(1 + Math.round(((temp.getTime() - week1.getTime()) / 864e5 - 3 + (week1.getDay() + 6) % 7) / 7));
    const Q = String(Math.floor(date.getMonth() / 3) + 1);
    let result = format.replace(/\[([^\]]+)\]/g, "$1");
    result = result.replace(/YYYY/g, y).replace(/YY/g, y.slice(2)).replace(/MM/g, m.padStart(2, "0")).replace(/DD/g, d.padStart(2, "0")).replace(/ww/g, w.padStart(2, "0")).replace(/M/g, m).replace(/D/g, d).replace(/w/g, w).replace(/Q/g, Q);
    return result;
  }
};

// src/modules/llm-command/LLMCommandComponent.ts
var import_obsidian15 = require("obsidian");
var LLMCommandComponent = class extends BaseComponent {
  constructor(app, settings, llmService, onTokenRefresh) {
    super(app, settings);
    this.executing = false;
    this.abortController = null;
    this.modEl = null;
    this.llmService = llmService;
    this.logService = new LogService(app);
    this.onTokenRefresh = onTokenRefresh;
  }
  get id() {
    return "llm-command";
  }
  /** If currently streaming, adopt existing DOM instead of rebuilding. */
  async render(container) {
    if (this.executing && this.modEl && this.modEl.isConnected) {
      container.appendChild(this.modEl);
      return;
    }
    if (this.executing && this.modEl) {
      container.appendChild(this.modEl);
      return;
    }
    const mod = container.createDiv("dashboard-module");
    this.modEl = mod;
    const llmHeader = mod.createDiv("dashboard-module-header");
    const llmTitleWrap = llmHeader.createDiv("dashboard-module-title-wrap");
    llmTitleWrap.createEl("span", { text: "\u26A1", cls: "dashboard-module-icon" });
    llmTitleWrap.createEl("span", { text: "LLM \u6307\u4EE4\u6267\u884C", cls: "dashboard-module-title" });
    const body = mod.createDiv("dashboard-module-body");
    const commandSelect = body.createEl("select", { cls: "dashboard-select" });
    for (const cmd of ["query", "ingest", "lint-wiki"]) {
      commandSelect.createEl("option", { value: cmd, text: cmd });
    }
    const placeholders = {
      query: "\u8BF7\u8F93\u5165\u67E5\u8BE2\u95EE\u9898...",
      ingest: "\u8BF7\u7C98\u8D34\u9700\u8981\u5904\u7406\u7684\u539F\u59CB\u5185\u5BB9...",
      "lint-wiki": "\u8BF7\u7C98\u8D34\u9700\u8981\u68C0\u67E5\u7684 wiki \u5185\u5BB9..."
    };
    const inputArea = body.createEl("textarea", { cls: "dashboard-cmd-input" });
    inputArea.placeholder = placeholders["query"];
    commandSelect.addEventListener("change", () => {
      var _a;
      inputArea.placeholder = (_a = placeholders[commandSelect.value]) != null ? _a : "\u8BF7\u8F93\u5165\u5185\u5BB9...";
    });
    const execBtn = body.createEl("button", { text: "\u25B6 \u6267\u884C", cls: "mod-cta dashboard-exec-btn" });
    const resultEl = body.createEl("pre", { cls: "dashboard-result-pre" });
    resultEl.textContent = "\uFF08\u6267\u884C\u7ED3\u679C\u5C06\u663E\u793A\u5728\u6B64\u5904\uFF09";
    const resultActions = body.createDiv("dashboard-result-actions");
    resultActions.style.display = "none";
    const exportBtn = resultActions.createEl("button", { text: "\u5BFC\u51FA\u5230 outputs", cls: "dashboard-link-btn" });
    const errorEl = body.createDiv("dashboard-exec-error");
    errorEl.style.display = "none";
    const resetButton = () => {
      execBtn.disabled = false;
      execBtn.textContent = "\u25B6 \u6267\u884C";
      execBtn.classList.remove("mod-warning");
      execBtn.classList.add("mod-cta");
    };
    execBtn.addEventListener("click", async () => {
      var _a;
      if (this.executing) {
        (_a = this.abortController) == null ? void 0 : _a.abort();
        return;
      }
      const input = inputArea.value.trim();
      if (!input) {
        new import_obsidian15.Notice("\u8BF7\u8F93\u5165\u5185\u5BB9");
        return;
      }
      if (!this.settings.apiKey) {
        new import_obsidian15.Notice("\u8BF7\u5148\u914D\u7F6E API Key");
        return;
      }
      this.executing = true;
      this.abortController = new AbortController();
      execBtn.classList.remove("mod-cta");
      execBtn.classList.add("mod-warning");
      execBtn.textContent = "\u23F9 \u4E2D\u6B62";
      errorEl.style.display = "none";
      resultEl.textContent = "";
      resultActions.style.display = "none";
      try {
        const cmd = commandSelect.value;
        const result = await this.llmService.executeCommand(
          cmd,
          input,
          (chunk) => {
            resultEl.textContent += chunk;
          },
          this.abortController.signal
        );
        resultEl.textContent = result;
        resultActions.style.display = "";
        const logType = cmd === "lint-wiki" ? "lint" : cmd;
        this.logService.writeLog(logType, input.slice(0, 80));
        exportBtn.onclick = async () => {
          const filename = `outputs/${cmd}-${Date.now()}.md`;
          try {
            if (!await this.app.vault.adapter.exists("outputs")) {
              await this.app.vault.adapter.mkdir("outputs");
            }
            await this.app.vault.create(filename, result);
            new import_obsidian15.Notice(`\u5DF2\u5BFC\u51FA\u5230 ${filename}`);
          } catch (err) {
            new import_obsidian15.Notice(`\u5BFC\u51FA\u5931\u8D25: ${err.message}`);
          }
        };
      } catch (e) {
        if ((e == null ? void 0 : e.name) === "AbortError") {
          errorEl.textContent = "\u5DF2\u4E2D\u6B62";
        } else {
          errorEl.textContent = `\u26A0 ${e.message}`;
        }
        errorEl.style.display = "";
      } finally {
        this.executing = false;
        this.abortController = null;
        resetButton();
        this.onTokenRefresh();
      }
    });
  }
  destroy() {
    var _a;
    (_a = this.abortController) == null ? void 0 : _a.abort();
    this.abortController = null;
    this.executing = false;
    this.modEl = null;
    super.destroy();
  }
};

// src/modules/operation-log/OperationLogComponent.ts
var LOG_TYPE_LABELS = {
  ingest: "\u5165\u5E93",
  query: "\u95EE\u7B54",
  lint: "\u5BA1\u9605",
  unknown: "\u5176\u4ED6"
};
var LOG_TYPE_CLS = {
  ingest: "ingest",
  query: "query",
  lint: "lint",
  unknown: "unknown"
};
var OperationLogComponent = class extends BaseComponent {
  constructor(app, settings, logService) {
    super(app, settings);
    this.logService = logService;
  }
  get id() {
    return "operation-log";
  }
  async render(container) {
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const titleWrap = header.createDiv("dashboard-module-title-wrap");
    titleWrap.createEl("span", { text: "\u{1F4CB}", cls: "dashboard-module-icon" });
    titleWrap.createEl("span", { text: "\u64CD\u4F5C\u65E5\u5FD7", cls: "dashboard-module-title" });
    const body = mod.createDiv("dashboard-module-body");
    const entries = await this.logService.getRecentLogs(8);
    if (entries.length === 0) {
      body.createDiv({ text: "\u6682\u65E0\u64CD\u4F5C\u8BB0\u5F55\uFF08\u6267\u884C LLM \u6307\u4EE4\u540E\u5C06\u81EA\u52A8\u5199\u5165 wiki/log\uFF09", cls: "dashboard-empty" });
      return;
    }
    const list = body.createDiv("dashboard-log-list");
    for (const entry of entries) {
      const row = list.createDiv("dashboard-log-row");
      row.createEl("span", {
        text: LOG_TYPE_LABELS[entry.type],
        cls: `dashboard-log-type dashboard-log-type-${LOG_TYPE_CLS[entry.type]}`
      });
      row.createEl("span", { text: entry.target, cls: "dashboard-log-target", title: entry.raw });
      row.createEl("span", { text: entry.time, cls: "dashboard-log-time" });
    }
  }
};

// src/modules/git-sync/GitSyncComponent.ts
var import_obsidian17 = require("obsidian");

// src/modules/git-sync/GitConfigModal.ts
var import_obsidian16 = require("obsidian");
var GitConfigModal = class extends import_obsidian16.Modal {
  constructor(app, settings, onSave) {
    super(app);
    this.onSave = onSave;
    this.settings = JSON.parse(JSON.stringify(settings));
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("dashboard-modal");
    contentEl.addClass("dashboard-git-config-modal");
    contentEl.createEl("h2", { text: "Git \u540C\u6B65\u914D\u7F6E" });
    this.createToggle(contentEl, "\u542F\u7528 Git \u540C\u6B65", this.settings.gitEnabled, (v) => {
      this.settings.gitEnabled = v;
    });
    this.createTextField(
      contentEl,
      "\u4ED3\u5E93\u5730\u5740",
      this.settings.gitRemoteURL,
      (v) => this.settings.gitRemoteURL = v.trim(),
      "https://github.com/username/repo.git"
    );
    const row1 = contentEl.createDiv("dashboard-git-config-row");
    this.createTextFieldInRow(
      row1,
      "\u8FDC\u7A0B\u540D\u79F0",
      this.settings.gitRemoteName,
      (v) => this.settings.gitRemoteName = v.trim() || "origin",
      "origin"
    );
    this.createTextFieldInRow(
      row1,
      "\u5206\u652F\u540D",
      this.settings.gitBranchName,
      (v) => this.settings.gitBranchName = v.trim() || "main",
      "main"
    );
    const row2 = contentEl.createDiv("dashboard-git-config-row");
    this.createTextFieldInRow(
      row2,
      "GitHub \u7528\u6237\u540D",
      this.settings.gitUsername,
      (v) => this.settings.gitUsername = v.trim(),
      "your-username"
    );
    this.createPasswordFieldInRow(
      row2,
      "GitHub Token",
      this.settings.gitPassword,
      (v) => this.settings.gitPassword = v.trim(),
      "your-token"
    );
    this.createToggle(contentEl, "\u81EA\u52A8 Push", this.settings.gitAutoPushEnabled, (v) => {
      this.settings.gitAutoPushEnabled = v;
    });
    if (this.settings.gitAutoPushEnabled) {
      this.createTextField(
        contentEl,
        "\u81EA\u52A8 Push \u95F4\u9694\uFF08\u5206\u949F\uFF09",
        String(this.settings.gitAutoPushInterval),
        (v) => {
          const n = parseInt(v);
          if (!isNaN(n) && n >= 0)
            this.settings.gitAutoPushInterval = n;
        },
        "0 = \u6BCF\u6B21\u53D8\u66F4\u540E\u63A8\u9001"
      );
    }
    this.createTextField(
      contentEl,
      "\u72B6\u6001\u5237\u65B0\u95F4\u9694\uFF08\u79D2\uFF09",
      String(this.settings.gitPollInterval),
      (v) => {
        const n = parseInt(v);
        if (!isNaN(n) && n >= 0)
          this.settings.gitPollInterval = n;
      },
      "30\uFF080 = \u5173\u95ED\u8F6E\u8BE2\uFF0C\u4EC5\u5728 vault \u53D8\u66F4\u65F6\u5237\u65B0\uFF09"
    );
    this.createTextField(
      contentEl,
      "Push/Pull \u8D85\u65F6\uFF08\u5206\u949F\uFF09",
      String(this.settings.gitPushTimeout),
      (v) => {
        const n = parseInt(v);
        if (!isNaN(n) && n >= 0)
          this.settings.gitPushTimeout = n;
      },
      "5\uFF080 = \u4E0D\u9650\u65F6\uFF1B\u5927\u4ED3\u5E93\u9996\u6B21\u63A8\u9001\u53EF\u8BBE 10 \u6216\u66F4\u5927\uFF09"
    );
    this.createTextFieldWithPreview(
      contentEl,
      "Commit \u6D88\u606F\u6A21\u677F",
      this.settings.gitCommitTemplate,
      (v) => this.settings.gitCommitTemplate = v.trim(),
      "auto: {{date}} {{time}}"
    );
    contentEl.createDiv({
      text: "Token \u83B7\u53D6\u5730\u5740: https://github.com/settings/tokens",
      cls: "dashboard-field-hint"
    });
    const actions = contentEl.createDiv("dashboard-modal-actions");
    actions.style.cssText = "justify-content:flex-end;";
    actions.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
    const saveBtn = actions.createEl("button", { text: "\u4FDD\u5B58", cls: "mod-cta" });
    saveBtn.addEventListener("click", async () => {
      await this.onSave(this.settings);
      this.close();
      new import_obsidian16.Notice("Git \u914D\u7F6E\u5DF2\u4FDD\u5B58");
    });
  }
  createToggle(parent, label, value, onChange) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: label });
    const toggle = row.createEl("label", { cls: "dashboard-toggle" });
    const cb = toggle.createEl("input");
    cb.type = "checkbox";
    cb.checked = value;
    cb.addEventListener("change", () => onChange(cb.checked));
    toggle.createEl("span", { cls: "dashboard-toggle-slider" });
  }
  createTextField(parent, label, value, onChange, placeholder, example) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: label });
    const wrap = row.createDiv("dashboard-input-wrap");
    const input = wrap.createEl("input");
    input.type = "text";
    input.placeholder = placeholder;
    input.value = value;
    input.addEventListener("input", () => onChange(input.value));
    this.addExampleHint(wrap, input, example != null ? example : placeholder);
  }
  createTextFieldInRow(parent, label, value, onChange, placeholder, example) {
    const field = parent.createDiv("dashboard-git-config-half");
    field.createEl("label", { text: label, cls: "dashboard-git-config-label" });
    const wrap = field.createDiv("dashboard-input-wrap");
    const input = wrap.createEl("input");
    input.type = "text";
    input.placeholder = placeholder;
    input.value = value;
    input.style.width = "100%";
    input.addEventListener("input", () => onChange(input.value));
    this.addExampleHint(wrap, input, example != null ? example : placeholder);
  }
  createPasswordFieldInRow(parent, label, value, onChange, placeholder) {
    const field = parent.createDiv("dashboard-git-config-half");
    field.createEl("label", { text: label, cls: "dashboard-git-config-label" });
    const input = field.createEl("input");
    input.type = "password";
    input.placeholder = placeholder;
    input.value = value;
    input.style.width = "100%";
    input.addEventListener("input", () => onChange(input.value));
  }
  createTextFieldWithPreview(parent, label, value, onChange, placeholder) {
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: label });
    const wrap = row.createDiv("dashboard-input-wrap");
    const input = wrap.createEl("input");
    input.type = "text";
    input.placeholder = placeholder;
    input.value = value;
    const preview = row.createDiv("dashboard-format-preview");
    const updatePreview = () => {
      const now = /* @__PURE__ */ new Date();
      const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      const time = now.toTimeString().slice(0, 8);
      const example = (input.value || placeholder).replace(/\{\{date\}\}/g, date).replace(/\{\{time\}\}/g, time);
      preview.textContent = `\u793A\u4F8B: ${example}`;
    };
    input.addEventListener("input", () => {
      onChange(input.value);
      updatePreview();
    });
    updatePreview();
    this.addExampleHint(wrap, input, placeholder);
  }
  addExampleHint(wrap, input, example) {
    if (!example || example === "sk-..." || example === "https://..." || example === "your-token")
      return;
    const hint = wrap.createEl("span", { cls: "dashboard-example-hint", text: "\u{1F4CB}", attr: { "data-tooltip": example } });
    hint.addEventListener("click", () => {
      input.value = example;
      input.dispatchEvent(new Event("input"));
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/modules/git-sync/GitSyncComponent.ts
var GitSyncComponent = class extends BaseComponent {
  constructor(app, settings, gitService, onSettingsChange, onAutoPushSetup) {
    super(app, settings);
    this.pollTimer = null;
    this.autoPushTimer = null;
    this.autoPushDebounceTimer = null;
    this.modEl = null;
    this.gitService = gitService;
    this.onSettingsChange = onSettingsChange;
    this.onAutoPushSetup = onAutoPushSetup;
  }
  get id() {
    return "git-sync";
  }
  updateSettings(settings) {
    const oldPoll = this.settings.gitPollInterval;
    super.updateSettings(settings);
    if (oldPoll !== settings.gitPollInterval && this.pollTimer !== null) {
      this.startPolling();
    }
  }
  async render(container) {
    const mod = container.createDiv("dashboard-module");
    mod.id = "dashboard-git-module";
    this.modEl = mod;
    this.buildHeader(mod);
    const body = mod.createDiv("dashboard-module-body");
    await this.buildBodyContent(body);
  }
  async update() {
    const mod = this.modEl;
    if (!mod || !mod.isConnected)
      return;
    const existingBody = mod.querySelector(".dashboard-module-body");
    if (existingBody)
      existingBody.remove();
    const body = mod.createDiv("dashboard-module-body");
    await this.buildBodyContent(body);
  }
  startPolling() {
    var _a;
    this.stopPolling();
    const seconds = Math.max(0, (_a = this.settings.gitPollInterval) != null ? _a : 30);
    if (seconds === 0)
      return;
    this.pollTimer = setInterval(() => this.update(), seconds * 1e3);
  }
  stopPolling() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }
  setupAutoPush() {
    if (this.autoPushTimer) {
      clearInterval(this.autoPushTimer);
      this.autoPushTimer = null;
    }
    if (!this.settings.gitEnabled || !this.settings.gitAutoPushEnabled)
      return;
    if (this.gitService.isMobile)
      return;
    if (!this.settings.gitRemoteURL)
      return;
    const interval = this.settings.gitAutoPushInterval;
    if (interval > 0) {
      this.autoPushTimer = setInterval(() => {
        this.doAutoPush();
      }, interval * 60 * 1e3);
    }
  }
  destroy() {
    this.stopPolling();
    if (this.autoPushTimer) {
      clearInterval(this.autoPushTimer);
      this.autoPushTimer = null;
    }
    if (this.autoPushDebounceTimer) {
      clearTimeout(this.autoPushDebounceTimer);
      this.autoPushDebounceTimer = null;
    }
    super.destroy();
  }
  // Called by external vault change handler for auto-push on change (interval === 0)
  triggerAutoPushDebounce() {
    if (this.settings.gitEnabled && this.settings.gitAutoPushEnabled && this.settings.gitAutoPushInterval === 0) {
      if (this.autoPushDebounceTimer)
        clearTimeout(this.autoPushDebounceTimer);
      this.autoPushDebounceTimer = setTimeout(() => {
        this.doAutoPush();
      }, 5e3);
    }
  }
  // ── Internal ──
  buildHeader(mod) {
    const header = mod.createDiv("dashboard-module-header");
    const titleWrap = header.createDiv("dashboard-module-title-wrap");
    titleWrap.createEl("span", { text: "\u{1F517}", cls: "dashboard-module-icon" });
    titleWrap.createEl("span", { text: "Git \u540C\u6B65", cls: "dashboard-module-title" });
    const gearBtn = header.createEl("button", { cls: "dashboard-heatmap-config-btn", title: "Git \u540C\u6B65\u914D\u7F6E" });
    gearBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    gearBtn.addEventListener("click", () => {
      new GitConfigModal(this.app, this.settings, async (s) => {
        await this.onSettingsChange(s);
        this.settings = s;
        this.setupAutoPush();
        await this.update();
      }).open();
    });
  }
  async buildBodyContent(body) {
    if (!this.settings.gitEnabled) {
      body.createDiv({
        text: "Git \u540C\u6B65\u672A\u542F\u7528\u3002\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E GitHub \u4ED3\u5E93\u4FE1\u606F\u5E76\u5F00\u542F\u540C\u6B65\u3002",
        cls: "dashboard-git-mobile-hint"
      });
      const settingsBtn = body.createEl("button", { text: "\u6253\u5F00\u8BBE\u7F6E", cls: "mod-cta" });
      settingsBtn.style.cssText = "width:100%;margin-top:8px;";
      settingsBtn.addEventListener("click", () => {
        const settingTabs = this.app.setting;
        if (settingTabs) {
          settingTabs.open();
          settingTabs.openTabById("yy-obsidian-dashboard");
        }
      });
      return;
    }
    const isRepo = await this.gitService.isGitRepo();
    if (!isRepo) {
      if (this.gitService.isMobile) {
        const statusRow2 = body.createDiv("dashboard-git-status");
        statusRow2.createDiv("dashboard-git-status-dot clean");
        statusRow2.createDiv("dashboard-git-status-text").createEl("span", { text: "Git \u540C\u6B65" });
      } else {
        body.createDiv({
          text: "\u5F53\u524D vault \u5C1A\u672A\u521D\u59CB\u5316 Git \u4ED3\u5E93",
          cls: "dashboard-git-notice"
        });
        const initBtn = body.createEl("button", { text: "\u521D\u59CB\u5316 Git \u4ED3\u5E93", cls: "mod-cta dashboard-git-init-btn" });
        initBtn.addEventListener("click", async () => {
          initBtn.disabled = true;
          initBtn.textContent = "\u521D\u59CB\u5316\u4E2D...";
          try {
            await this.gitService.initRepo();
            if (this.settings.gitRemoteURL) {
              await this.gitService.ensureRemote(this.settings.gitRemoteURL, this.settings.gitRemoteName);
            }
            new import_obsidian17.Notice("Git \u4ED3\u5E93\u521D\u59CB\u5316\u6210\u529F");
            await this.update();
          } catch (e) {
            new import_obsidian17.Notice(`\u521D\u59CB\u5316\u5931\u8D25: ${e.message}`);
            initBtn.disabled = false;
            initBtn.textContent = "\u521D\u59CB\u5316 Git \u4ED3\u5E93";
          }
        });
      }
      return;
    }
    let remoteOk = true;
    if (this.settings.gitRemoteURL) {
      try {
        await this.gitService.ensureRemote(this.settings.gitRemoteURL, this.settings.gitRemoteName);
      } catch (e) {
        remoteOk = false;
      }
    }
    let status = { clean: true, files: [], ahead: 0, behind: 0 };
    try {
      status = await this.gitService.getStatus(
        this.settings.gitRemoteName || void 0,
        this.settings.gitBranchName || void 0
      );
    } catch (e) {
    }
    const statusRow = body.createDiv("dashboard-git-status");
    const dot = statusRow.createDiv(`dashboard-git-status-dot ${status.clean ? "clean" : "dirty"}`);
    const statusText = statusRow.createDiv("dashboard-git-status-text");
    if (status.clean && status.ahead === 0 && status.behind === 0) {
      statusText.createEl("span", { text: "\u5DF2\u540C\u6B65\uFF0C\u5DE5\u4F5C\u533A\u5E72\u51C0" });
    } else {
      if (!status.clean) {
        const fileSpan = statusText.createEl("span", {
          text: `${status.files.length} \u4E2A\u6587\u4EF6\u5DF2\u53D8\u66F4`,
          cls: "dashboard-git-files-link"
        });
        this.attachFileListPopover(fileSpan, status.files);
      }
      if (status.ahead > 0) {
        if (!status.clean)
          statusText.createEl("span", { text: " | " });
        statusText.createEl("span", { text: `\u9886\u5148 ${status.ahead} \u4E2A\u63D0\u4EA4` });
      }
      if (status.behind > 0) {
        if (!status.clean || status.ahead > 0)
          statusText.createEl("span", { text: " | " });
        statusText.createEl("span", { text: `\u843D\u540E ${status.behind} \u4E2A\u63D0\u4EA4` });
      }
    }
    if (!remoteOk) {
      statusRow.createDiv({ text: "\u672A\u80FD\u914D\u7F6E\u8FDC\u7A0B\u4ED3\u5E93\uFF0C\u8BF7\u68C0\u67E5\u4ED3\u5E93\u5730\u5740", cls: "dashboard-git-warn" });
    }
    if (!this.gitService.isMobile) {
      const actions = body.createDiv("dashboard-git-actions");
      const pullBtn = actions.createEl("button", { text: "\u2B07 Pull", cls: "dashboard-git-btn", title: "\u4ECE\u8FDC\u7A0B\u62C9\u53D6\u6700\u65B0\u4EE3\u7801" });
      pullBtn.addEventListener("click", async () => {
        pullBtn.disabled = true;
        pullBtn.textContent = "\u62C9\u53D6\u4E2D...";
        try {
          const result = await this.gitService.pull(
            this.settings.gitRemoteName,
            this.settings.gitBranchName,
            this.settings.gitUsername || void 0,
            this.settings.gitPassword || void 0,
            this.settings.gitPushTimeout
          );
          new import_obsidian17.Notice(result);
          await this.update();
        } catch (e) {
          new import_obsidian17.Notice(`Pull \u5931\u8D25: ${e.message}`);
        } finally {
          pullBtn.disabled = false;
          pullBtn.textContent = "\u2B07 Pull";
        }
      });
      const pushBtn = actions.createEl("button", { text: "\u2B06 Push", cls: "mod-cta dashboard-git-btn", title: "\u63D0\u4EA4\u5E76\u63A8\u9001\u6240\u6709\u53D8\u66F4" });
      pushBtn.addEventListener("click", async () => {
        const files = await this.gitService.getStatusFiles();
        if (files.length === 0) {
          new import_obsidian17.Notice("\u6CA1\u6709\u9700\u8981\u63D0\u4EA4\u7684\u6587\u4EF6");
          return;
        }
        this.showPushConfirmModal(files);
      });
      const rollbackBtn = actions.createEl("button", { text: "\u21A9 Rollback", cls: "dashboard-git-btn", title: "\u56DE\u6EDA\u672A\u6682\u5B58\u7684\u53D8\u66F4" });
      rollbackBtn.addEventListener("click", async () => {
        const files = await this.gitService.getStatusFiles();
        if (files.length === 0) {
          new import_obsidian17.Notice("\u6CA1\u6709\u53EF\u4EE5\u56DE\u6EDA\u7684\u53D8\u66F4");
          return;
        }
        this.showRollbackConfirmModal(files);
      });
      const autoRow = body.createDiv("dashboard-git-auto-row");
      const autoLabel = autoRow.createEl("label", { cls: "dashboard-git-auto-label" });
      autoLabel.createEl("span", { text: "\u81EA\u52A8 Push" });
      const autoToggle = autoLabel.createEl("input");
      autoToggle.type = "checkbox";
      autoToggle.checked = this.settings.gitAutoPushEnabled;
      autoToggle.addEventListener("change", async () => {
        this.settings.gitAutoPushEnabled = autoToggle.checked;
        await this.onSettingsChange(this.settings);
        this.setupAutoPush();
      });
      autoRow.createEl("span", {
        text: this.settings.gitAutoPushInterval === 0 ? "\u6BCF\u6B21\u53D8\u66F4\u540E\u81EA\u52A8\u63A8\u9001" : `\u6BCF ${this.settings.gitAutoPushInterval} \u5206\u949F\u81EA\u52A8\u63A8\u9001`,
        cls: "dashboard-git-auto-hint"
      });
    }
    const commits = await this.gitService.getRecentCommits(5);
    if (commits.length > 0) {
      const commitSection = body.createDiv("dashboard-git-commits");
      commitSection.createEl("span", { text: "\u6700\u8FD1\u63D0\u4EA4", cls: "dashboard-git-commits-title" });
      for (const c of commits) {
        const row = commitSection.createDiv("dashboard-git-commit-row");
        const hashEl = row.createEl("span", { text: c.hash, cls: "dashboard-git-commit-hash" });
        hashEl.style.cursor = "pointer";
        this.attachCommitFilePopover(hashEl, c.hash);
        row.createEl("span", { text: c.author, cls: "dashboard-git-commit-author" });
        row.createEl("span", { text: c.message, cls: "dashboard-git-commit-msg" });
        row.createEl("span", { text: this.formatGitDate(c.date), cls: "dashboard-git-commit-date" });
      }
    }
  }
  // ── Auto push ──
  async doAutoPush() {
    if (this.gitService.isMobile)
      return;
    try {
      const isRepo = await this.gitService.isGitRepo();
      if (!isRepo)
        return;
      const msg = this.buildCommitMessage();
      await this.gitService.pushAll(
        this.settings.gitRemoteName,
        this.settings.gitBranchName,
        msg,
        this.settings.gitUsername || void 0,
        this.settings.gitPassword || void 0,
        this.settings.gitPushTimeout
      );
      new import_obsidian17.Notice("\u81EA\u52A8\u63A8\u9001\u6210\u529F");
    } catch (e) {
      new import_obsidian17.Notice(`\u81EA\u52A8\u63A8\u9001\u5931\u8D25: ${e.message}`);
    }
  }
  buildCommitMessage() {
    const now = /* @__PURE__ */ new Date();
    const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const time = now.toTimeString().slice(0, 8);
    return this.settings.gitCommitTemplate.replace(/\{\{date\}\}/g, date).replace(/\{\{time\}\}/g, time);
  }
  formatGitDate(dateStr) {
    try {
      const d = new Date(dateStr);
      const now = /* @__PURE__ */ new Date();
      const diff = Math.floor((now.getTime() - d.getTime()) / 6e4);
      if (diff < 1)
        return "\u521A\u521A";
      if (diff < 60)
        return `${diff} \u5206\u949F\u524D`;
      if (diff < 1440)
        return `${Math.floor(diff / 60)} \u5C0F\u65F6\u524D`;
      if (diff < 43200)
        return `${Math.floor(diff / 1440)} \u5929\u524D`;
      return dateStr.slice(0, 10);
    } catch (e) {
      return dateStr;
    }
  }
  // ── Popovers ──
  attachFileListPopover(trigger, files) {
    let popover = null;
    let hideTimer = null;
    const clearTimer = () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    };
    const remove = () => {
      clearTimer();
      if (popover) {
        popover.remove();
        popover = null;
      }
    };
    const show = () => {
      clearTimer();
      remove();
      popover = document.body.createDiv("dashboard-popover");
      popover.createDiv("dashboard-popover-title").textContent = `\u53D8\u66F4\u6587\u4EF6 (${files.length})`;
      for (const filePath of files) {
        popover.createDiv("dashboard-popover-item").textContent = filePath;
      }
      const rect = trigger.getBoundingClientRect();
      popover.style.top = `${rect.bottom + 6}px`;
      popover.style.left = `${Math.min(rect.left, window.innerWidth - 420)}px`;
      popover.addEventListener("mouseenter", clearTimer);
      popover.addEventListener("mouseleave", () => {
        hideTimer = setTimeout(remove, 200);
      });
    };
    trigger.addEventListener("mouseenter", show);
    trigger.addEventListener("mouseleave", () => {
      hideTimer = setTimeout(remove, 200);
    });
  }
  attachCommitFilePopover(trigger, commitHash) {
    let popover = null;
    let hideTimer = null;
    const clearTimer = () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    };
    const remove = () => {
      clearTimer();
      if (popover) {
        popover.remove();
        popover = null;
      }
    };
    const show = async () => {
      clearTimer();
      remove();
      popover = document.body.createDiv("dashboard-popover");
      popover.createDiv("dashboard-popover-title").textContent = "\u52A0\u8F7D\u4E2D...";
      const rect = trigger.getBoundingClientRect();
      popover.style.top = `${rect.bottom + 6}px`;
      popover.style.left = `${Math.min(rect.left, window.innerWidth - 420)}px`;
      popover.addEventListener("mouseenter", clearTimer);
      popover.addEventListener("mouseleave", () => {
        hideTimer = setTimeout(remove, 200);
      });
      const files = await this.gitService.getCommitFiles(commitHash);
      popover.empty();
      popover.createDiv("dashboard-popover-title").textContent = `\u63D0\u4EA4 ${commitHash} (${files.length} \u4E2A\u6587\u4EF6)`;
      if (files.length === 0) {
        popover.createDiv("dashboard-popover-item").textContent = "\u65E0\u6CD5\u83B7\u53D6\u6587\u4EF6\u5217\u8868";
      } else {
        for (const filePath of files) {
          const item = popover.createDiv("dashboard-popover-item");
          item.textContent = filePath;
          item.style.cursor = "pointer";
          item.addEventListener("mousedown", async (e) => {
            e.preventDefault();
            const f = this.app.vault.getAbstractFileByPath(filePath);
            if (f instanceof import_obsidian17.TFile)
              await this.app.workspace.getLeaf(false).openFile(f);
            remove();
          });
        }
      }
    };
    trigger.addEventListener("mouseenter", show);
    trigger.addEventListener("mouseleave", () => {
      hideTimer = setTimeout(remove, 200);
    });
  }
  // ── Push confirm modal ──
  showPushConfirmModal(files) {
    const gitService = this.gitService;
    const settings = this.settings;
    const view = this;
    const STATUS_LABELS = {
      " M": "\u5DF2\u4FEE\u6539",
      "??": "\u65B0\u589E",
      " A": "\u65B0\u589E(\u5DF2\u6682\u5B58)",
      "AM": "\u65B0\u589E(\u6709\u51B2\u7A81)",
      " D": "\u5DF2\u5220\u9664",
      "M ": "\u5DF2\u6682\u5B58",
      "A ": "\u5DF2\u6682\u5B58",
      "D ": "\u5DF2\u5220\u9664(\u5DF2\u6682\u5B58)",
      "MM": "\u6709\u51B2\u7A81",
      "R ": "\u5DF2\u91CD\u547D\u540D"
    };
    new class extends import_obsidian17.Modal {
      constructor() {
        super(...arguments);
        this.checkboxes = [];
      }
      onOpen() {
        var _a;
        const { contentEl } = this;
        contentEl.empty();
        contentEl.addClass("dashboard-push-confirm-modal");
        contentEl.createEl("h3", { text: "\u786E\u8BA4\u63A8\u9001" });
        contentEl.createEl("p", { text: `\u5171 ${files.length} \u4E2A\u6587\u4EF6\u53D8\u66F4\uFF0C\u52FE\u9009\u9700\u8981\u63D0\u4EA4\u7684\u6587\u4EF6\uFF1A`, cls: "dashboard-push-confirm-hint" });
        const commitMsg = contentEl.createDiv("dashboard-push-commit-row");
        commitMsg.createEl("label", { text: "Commit \u6D88\u606F\uFF1A" });
        const msgInput = commitMsg.createEl("input", { cls: "dashboard-push-commit-input" });
        msgInput.value = view.buildCommitMessage();
        const list = contentEl.createDiv("dashboard-push-file-list");
        const selectAllRow = list.createDiv("dashboard-push-select-all");
        const selectAllLabel = selectAllRow.createEl("label", { cls: "dashboard-push-check-label" });
        this.allCb = selectAllLabel.createEl("input");
        this.allCb.type = "checkbox";
        this.allCb.checked = true;
        selectAllLabel.createEl("span", { text: "\u5168\u9009 / \u53D6\u6D88\u5168\u9009" });
        this.allCb.addEventListener("change", () => {
          for (const { cb } of this.checkboxes)
            cb.checked = this.allCb.checked;
        });
        for (const f of files) {
          const row = list.createDiv("dashboard-push-file-row");
          const checkLabel = row.createEl("label", { cls: "dashboard-push-check-label" });
          const cb = checkLabel.createEl("input");
          cb.type = "checkbox";
          cb.checked = true;
          this.checkboxes.push({ file: f, cb });
          cb.addEventListener("change", () => {
            const allChecked = this.checkboxes.every((c) => c.cb.checked);
            this.allCb.checked = allChecked;
          });
          row.createEl("span", {
            text: (_a = STATUS_LABELS[f.status]) != null ? _a : f.status,
            cls: `dashboard-push-status dashboard-push-status-${f.staged ? "staged" : "unstaged"}`
          });
          row.createEl("span", { text: f.path, cls: "dashboard-push-file-path" });
        }
        const actions = contentEl.createDiv("dashboard-modal-actions");
        actions.style.cssText = "justify-content:space-between;";
        const cancelBtn = actions.createEl("button", { text: "\u53D6\u6D88" });
        cancelBtn.addEventListener("click", () => this.close());
        const rightBtns = actions.createDiv();
        rightBtns.style.cssText = "display:flex;gap:8px;";
        const commitOnlyBtn = rightBtns.createEl("button", { text: "\u4EC5 Commit" });
        commitOnlyBtn.addEventListener("click", async () => {
          const selected = this.checkboxes.filter((c) => c.cb.checked).map((c) => c.file.path);
          if (selected.length === 0) {
            new import_obsidian17.Notice("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6");
            return;
          }
          const message = msgInput.value.trim() || view.buildCommitMessage();
          this.close();
          setTimeout(async () => {
            try {
              const staged = await gitService.stageFiles(selected);
              const committed = await gitService.commit(message);
              if (committed) {
                const stagedInfo = staged.length === selected.length ? `\u5DF2\u6682\u5B58 ${staged.length} \u4E2A\u6587\u4EF6` : `\u5DF2\u6682\u5B58 ${staged.length} \u4E2A\u6587\u4EF6\uFF08${selected.length - staged.length} \u4E2A\u5931\u8D25\uFF09`;
                new import_obsidian17.Notice(`${stagedInfo}\uFF0C\u63D0\u4EA4\u6210\u529F`);
              } else {
                new import_obsidian17.Notice("\u6CA1\u6709\u9700\u8981\u63D0\u4EA4\u7684\u53D8\u66F4");
              }
              await view.update();
            } catch (e) {
              new import_obsidian17.Notice(`Commit \u5931\u8D25: ${e.message}`);
            }
          }, 0);
        });
        const pushBtn = rightBtns.createEl("button", { text: "Commit & Push", cls: "mod-cta" });
        pushBtn.addEventListener("click", async () => {
          const selected = this.checkboxes.filter((c) => c.cb.checked).map((c) => c.file.path);
          if (selected.length === 0) {
            new import_obsidian17.Notice("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6");
            return;
          }
          const message = msgInput.value.trim() || view.buildCommitMessage();
          const timeoutMinutes = settings.gitPushTimeout;
          this.close();
          const loadingNotice = new import_obsidian17.Notice(`\u6B63\u5728\u63D0\u4EA4\u5E76\u63A8\u9001...\uFF08\u8D85\u65F6\uFF1A${timeoutMinutes > 0 ? timeoutMinutes + "\u5206\u949F" : "\u65E0\u9650\u5236"}\uFF09`, 0);
          setTimeout(async () => {
            let staged = [];
            let committed = false;
            try {
              staged = await gitService.stageFiles(selected);
              committed = await gitService.commit(message);
              let pushResult;
              if (committed) {
                pushResult = await gitService.push(
                  settings.gitRemoteName,
                  settings.gitBranchName,
                  settings.gitUsername || void 0,
                  settings.gitPassword || void 0,
                  timeoutMinutes
                );
              } else {
                pushResult = "\u6CA1\u6709\u65B0\u7684\u53D8\u66F4\u9700\u8981\u63A8\u9001";
              }
              loadingNotice.hide();
              const stagedInfo = staged.length === selected.length ? `\u5DF2\u6682\u5B58 ${staged.length} \u4E2A\u6587\u4EF6` : `\u5DF2\u6682\u5B58 ${staged.length} \u4E2A\u6587\u4EF6\uFF08${selected.length - staged.length} \u4E2A\u5931\u8D25\uFF09`;
              new import_obsidian17.Notice(`${stagedInfo}\uFF0C${pushResult}`, 5e3);
              await view.update();
            } catch (e) {
              loadingNotice.hide();
              const isTimeout = (e == null ? void 0 : e.code) === "TIMEOUT";
              if (committed && isTimeout) {
                new import_obsidian17.Notice(`\u63A8\u9001\u8D85\u65F6\uFF08${timeoutMinutes}\u5206\u949F\uFF09\uFF0C\u4F46\u5DF2\u672C\u5730\u63D0\u4EA4 ${staged.length} \u4E2A\u6587\u4EF6\uFF1B\u8BF7\u5230\u8FDC\u7A0B\u4ED3\u5E93\u786E\u8BA4`, 8e3);
              } else if (committed) {
                new import_obsidian17.Notice(`\u5DF2\u672C\u5730\u63D0\u4EA4 ${staged.length} \u4E2A\u6587\u4EF6\uFF0C\u4F46\u63A8\u9001\u5931\u8D25: ${e.message}`, 8e3);
              } else if (staged.length > 0) {
                new import_obsidian17.Notice(`\u5DF2\u6682\u5B58 ${staged.length} \u4E2A\u6587\u4EF6\uFF0C\u4F46\u63D0\u4EA4\u5931\u8D25: ${e.message}`, 8e3);
              } else {
                new import_obsidian17.Notice(`\u64CD\u4F5C\u5931\u8D25: ${e.message}`, 8e3);
              }
              await view.update();
            }
          }, 0);
        });
      }
      onClose() {
        this.contentEl.empty();
      }
    }(this.app).open();
  }
  // ── Rollback confirm modal ──
  showRollbackConfirmModal(files) {
    const gitService = this.gitService;
    const view = this;
    const STATUS_LABELS = {
      " M": "\u5DF2\u4FEE\u6539",
      "??": "\u65B0\u589E",
      " D": "\u5DF2\u5220\u9664"
    };
    new class extends import_obsidian17.Modal {
      constructor() {
        super(...arguments);
        this.checkboxes = [];
      }
      onOpen() {
        var _a;
        const { contentEl } = this;
        contentEl.empty();
        contentEl.addClass("dashboard-push-confirm-modal");
        contentEl.createEl("h3", { text: "\u786E\u8BA4\u56DE\u6EDA" });
        contentEl.createEl("p", { text: `\u5171 ${files.length} \u4E2A\u6587\u4EF6\u6709\u53D8\u66F4\uFF0C\u52FE\u9009\u9700\u8981\u56DE\u6EDA\u7684\u6587\u4EF6\uFF1A`, cls: "dashboard-push-confirm-hint" });
        const warn = contentEl.createEl("p", { text: "\u26A0 \u56DE\u6EDA\u5C06\u4E22\u5F03\u6240\u6709\u672A\u63D0\u4EA4\u7684\u53D8\u66F4\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF01", cls: "dashboard-push-confirm-hint" });
        warn.style.cssText = "color:var(--text-error);font-weight:600;";
        const list = contentEl.createDiv("dashboard-push-file-list");
        const selectAllRow = list.createDiv("dashboard-push-select-all");
        const selectAllLabel = selectAllRow.createEl("label", { cls: "dashboard-push-check-label" });
        this.allCb = selectAllLabel.createEl("input");
        this.allCb.type = "checkbox";
        this.allCb.checked = true;
        selectAllLabel.createEl("span", { text: "\u5168\u9009 / \u53D6\u6D88\u5168\u9009" });
        this.allCb.addEventListener("change", () => {
          for (const { cb } of this.checkboxes)
            cb.checked = this.allCb.checked;
        });
        for (const f of files) {
          const row = list.createDiv("dashboard-push-file-row");
          const checkLabel = row.createEl("label", { cls: "dashboard-push-check-label" });
          const cb = checkLabel.createEl("input");
          cb.type = "checkbox";
          cb.checked = true;
          this.checkboxes.push({ file: f, cb });
          cb.addEventListener("change", () => {
            const allChecked = this.checkboxes.every((c) => c.cb.checked);
            this.allCb.checked = allChecked;
          });
          row.createEl("span", { text: (_a = STATUS_LABELS[f.status]) != null ? _a : f.status, cls: "dashboard-push-status dashboard-push-status-unstaged" });
          row.createEl("span", { text: f.path, cls: "dashboard-push-file-path" });
        }
        const actions = contentEl.createDiv("dashboard-modal-actions");
        actions.style.cssText = "justify-content:flex-end;";
        actions.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
        const confirmBtn = actions.createEl("button", { text: "\u786E\u8BA4\u56DE\u6EDA", cls: "mod-cta" });
        confirmBtn.style.cssText = "background-color:var(--text-error);";
        confirmBtn.addEventListener("click", async () => {
          const selected = this.checkboxes.filter((c) => c.cb.checked).map((c) => c.file.path);
          if (selected.length === 0) {
            new import_obsidian17.Notice("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6");
            return;
          }
          confirmBtn.disabled = true;
          confirmBtn.textContent = "\u56DE\u6EDA\u4E2D...";
          try {
            const restored = await gitService.restoreFiles(selected);
            new import_obsidian17.Notice(`\u5DF2\u56DE\u6EDA ${restored.length} \u4E2A\u6587\u4EF6`);
            this.close();
            await view.update();
          } catch (e) {
            new import_obsidian17.Notice(`\u56DE\u6EDA\u5931\u8D25: ${e.message}`);
            confirmBtn.disabled = false;
            confirmBtn.textContent = "\u786E\u8BA4\u56DE\u6EDA";
          }
        });
      }
      onClose() {
        this.contentEl.empty();
      }
    }(this.app).open();
  }
};

// src/modules/remotely-save/RemotelySaveComponent.ts
var import_obsidian18 = require("obsidian");
var RemotelySaveComponent = class extends BaseComponent {
  constructor(app, settings) {
    super(app, settings);
    this.remotelySaveService = new RemotelySaveService();
    this.fileService = new FileService(app);
  }
  get id() {
    return "remotely-save";
  }
  isRemotelySaveEnabled() {
    var _a, _b, _c;
    const plugins = this.app.plugins;
    if (!plugins)
      return false;
    const manifests = (_a = plugins.manifests) != null ? _a : {};
    if (!manifests["remotely-save"])
      return false;
    if ((_b = plugins.plugins) == null ? void 0 : _b["remotely-save"])
      return true;
    const enabledSet = (_c = plugins.enabledPlugins) != null ? _c : {};
    if (enabledSet instanceof Set)
      return enabledSet.has("remotely-save");
    return !!enabledSet["remotely-save"];
  }
  async render(container) {
    if (!this.isRemotelySaveEnabled())
      return;
    const mod = container.createDiv("dashboard-module");
    mod.id = "dashboard-remotely-save-module";
    const header = mod.createDiv("dashboard-module-header");
    const rsTitleWrap = header.createDiv("dashboard-module-title-wrap");
    rsTitleWrap.createEl("span", { text: "\u2601\uFE0F", cls: "dashboard-module-icon" });
    rsTitleWrap.createEl("span", { text: "\u4E91\u540C\u6B65\u8BB0\u5F55", cls: "dashboard-module-title" });
    const body = mod.createDiv("dashboard-module-body dashboard-sync-body");
    const days = 7;
    const [sessions, totalCount] = await Promise.all([
      this.remotelySaveService.getSyncHistory(days),
      this.remotelySaveService.getTotalSyncCount()
    ]);
    if (sessions.length === 0) {
      body.createDiv({ text: "\u6682\u65E0\u540C\u6B65\u8BB0\u5F55\uFF08\u4F9D\u8D56 Remotely Save \u63D2\u4EF6\uFF09", cls: "dashboard-git-mobile-hint" });
      return;
    }
    const remoteLabel = formatRemoteType(sessions[0].remoteType);
    if (remoteLabel && remoteLabel !== "\u672A\u77E5") {
      header.createEl("span", { text: remoteLabel, cls: "dashboard-module-badge" });
    }
    header.createEl("span", { text: `\u5171 ${totalCount} \u6B21\u540C\u6B65`, cls: "dashboard-module-badge" });
    const sessionList = body.createDiv("dashboard-sync-session-list");
    for (const session of sessions) {
      const sessionBlock = sessionList.createDiv("dashboard-sync-session");
      const sessionHeader = sessionBlock.createDiv("dashboard-sync-session-header");
      const date = new Date(session.ts);
      const dateStr = date.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
      sessionHeader.createEl("span", { text: dateStr, cls: "dashboard-sync-time" });
      const badges = sessionHeader.createDiv("dashboard-sync-badges");
      if (session.uploads.length > 0)
        badges.createEl("span", { text: `\u2191 ${session.uploads.length}`, cls: "dashboard-sync-badge dashboard-sync-badge-upload" });
      if (session.downloads.length > 0)
        badges.createEl("span", { text: `\u2193 ${session.downloads.length}`, cls: "dashboard-sync-badge dashboard-sync-badge-download" });
      if (session.deletions.length > 0)
        badges.createEl("span", { text: `\u2715 ${session.deletions.length}`, cls: "dashboard-sync-badge dashboard-sync-badge-delete" });
      if (session.totalCount === 0)
        badges.createEl("span", { text: "\u65E0\u53D8\u66F4", cls: "dashboard-sync-badge dashboard-sync-badge-none" });
      const toggleBtn = sessionHeader.createEl("button", { cls: "dashboard-sync-toggle" });
      toggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
      const fileList = sessionBlock.createDiv("dashboard-sync-files");
      fileList.style.display = "none";
      const doToggle = () => {
        const isHidden = fileList.style.display === "none";
        fileList.style.display = isHidden ? "block" : "none";
        toggleBtn.classList.toggle("expanded", isHidden);
      };
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        doToggle();
      });
      sessionHeader.addEventListener("click", doToggle);
      this.renderSyncFileGroup(fileList, "\u5DF2\u4E0A\u4F20", session.uploads, "upload");
      this.renderSyncFileGroup(fileList, "\u5DF2\u4E0B\u8F7D", session.downloads, "download");
      this.renderSyncFileGroup(fileList, "\u5DF2\u5220\u9664", session.deletions, "delete");
    }
  }
  renderSyncFileGroup(parent, label, files, cls) {
    if (files.length === 0)
      return;
    const group = parent.createDiv("dashboard-sync-file-group");
    group.createEl("span", { text: label, cls: `dashboard-sync-file-label dashboard-sync-file-${cls}` });
    for (const f of files) {
      const item = group.createEl("div", { text: f, cls: "dashboard-sync-file-item" });
      item.addEventListener("click", () => {
        const cleanPath = f.replace(/^\/+|\/+$/g, "");
        const abstract = this.app.vault.getAbstractFileByPath(cleanPath);
        if (abstract instanceof import_obsidian18.TFile) {
          this.app.workspace.getLeaf(false).openFile(abstract);
        } else if (abstract instanceof import_obsidian18.TFolder) {
          this.fileService.toggleFolderInExplorer(cleanPath);
        } else {
          const lastSlash = cleanPath.lastIndexOf("/");
          if (lastSlash > 0)
            this.fileService.toggleFolderInExplorer(cleanPath.slice(0, lastSlash));
        }
      });
    }
  }
};

// src/modules/task-quickadd/TaskQuickAddComponent.ts
var import_obsidian20 = require("obsidian");

// src/modules/task-quickadd/TaskDefaultsModal.ts
var import_obsidian19 = require("obsidian");
var TaskDefaultsModal = class extends import_obsidian19.Modal {
  constructor(app, taskDefaults, onSave) {
    super(app);
    this.taskDefaults = { ...taskDefaults };
    this.onSave = onSave;
  }
  onOpen() {
    const { contentEl } = this;
    const td = this.taskDefaults;
    contentEl.addClass("dashboard-task-defaults-modal");
    contentEl.createEl("h3", { text: "\u5FEB\u901F\u4EFB\u52A1\u9ED8\u8BA4\u503C" });
    const addRow = (label, value, placeholder, onChange) => {
      const row = contentEl.createDiv("dashboard-task-modal-row");
      row.createEl("label", { text: label, cls: "dashboard-task-modal-label" });
      const input = row.createEl("input", { cls: "dashboard-task-modal-input", placeholder });
      input.value = value;
      input.addEventListener("input", () => onChange(input.value));
    };
    addRow("\u{1F534} \u7D27\u6025", td.urgent, "\u9ED8\u8BA4\u7D27\u6025\u4EFB\u52A1\u5185\u5BB9...", (v) => {
      td.urgent = v;
    });
    addRow("\u{1F7E1} \u4E00\u822C", td.normal, "\u9ED8\u8BA4\u4E00\u822C\u4EFB\u52A1\u5185\u5BB9...", (v) => {
      td.normal = v;
    });
    addRow("\u{1F7E2} \u4F4E\u4F18\u5148\u7EA7", td.low, "\u9ED8\u8BA4\u4F4E\u4F18\u5148\u7EA7\u4EFB\u52A1\u5185\u5BB9...", (v) => {
      td.low = v;
    });
    addRow("\u{1F504} \u6301\u7EED\u4EFB\u52A1", td.ongoing, "\u9ED8\u8BA4\u6301\u7EED\u4EFB\u52A1\u540D\u79F0...", (v) => {
      td.ongoing = v;
    });
    addRow("\u{1F4CA} \u6301\u7EED\u4EFB\u52A1\u8FDB\u5EA6 %", td.ongoingPercent, "\u9ED8\u8BA4\u8FDB\u5EA6\u767E\u5206\u6BD4...", (v) => {
      td.ongoingPercent = v;
    });
    const btns = contentEl.createDiv("dashboard-task-modal-btns");
    btns.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
    btns.createEl("button", { text: "\u4FDD\u5B58", cls: "mod-cta" }).addEventListener("click", async () => {
      this.onSave();
      this.close();
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/modules/task-quickadd/TaskQuickAddComponent.ts
var TASK_SECTIONS = [
  { key: "urgent", label: "\u{1F534} \u7D27\u6025", section: "### \u{1F534} \u7D27\u6025/\u91CD\u8981", placeholder: "\u7D27\u6025\u4EFB\u52A1..." },
  { key: "normal", label: "\u{1F7E1} \u4E00\u822C", section: "### \u{1F7E1} \u4E00\u822C", placeholder: "\u4E00\u822C\u4EFB\u52A1..." },
  { key: "low", label: "\u{1F7E2} \u4F4E\u4F18\u5148\u7EA7", section: "### \u{1F7E2} \u4F4E\u4F18\u5148\u7EA7", placeholder: "\u4F4E\u4F18\u5148\u7EA7\u4EFB\u52A1..." }
];
var TaskQuickAddComponent = class _TaskQuickAddComponent extends BaseComponent {
  constructor(app, settings, onSettingsChange) {
    super(app, settings);
    this.onSettingsChange = onSettingsChange;
  }
  get id() {
    return "task-quickadd";
  }
  async render(container) {
    const td = this.settings.taskDefaults;
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const tqTitleWrap = header.createDiv("dashboard-module-title-wrap");
    tqTitleWrap.createEl("span", { text: "\u{1F4DD}", cls: "dashboard-module-icon" });
    tqTitleWrap.createEl("span", { text: "\u5FEB\u901F\u6DFB\u52A0\u4EFB\u52A1", cls: "dashboard-module-title" });
    const gearBtn = header.createEl("button", { cls: "dashboard-heatmap-config-btn", title: "\u914D\u7F6E\u9ED8\u8BA4\u5185\u5BB9" });
    gearBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    gearBtn.addEventListener("click", () => this.openTaskDefaultsModal());
    const body = mod.createDiv("dashboard-module-body");
    body.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    for (const cfg of TASK_SECTIONS) {
      const row = body.createDiv("dashboard-task-row");
      row.createEl("span", { text: cfg.label, cls: "dashboard-task-label" });
      const input = row.createEl("input", { cls: "dashboard-task-input", placeholder: cfg.placeholder });
      input.value = td[cfg.key] || "";
      const addBtn = row.createEl("button", { text: "+", cls: "dashboard-task-add-btn", title: "\u6DFB\u52A0\u5230\u65E5\u62A5" });
      const doAdd = async () => {
        const val = input.value.trim();
        if (!val)
          return;
        addBtn.disabled = true;
        addBtn.textContent = "...";
        try {
          await this.appendBulletToReport(cfg.section, val);
          input.value = td[cfg.key] || "";
        } catch (e) {
          new import_obsidian20.Notice(`\u6DFB\u52A0\u5931\u8D25: ${e.message}`);
        } finally {
          addBtn.disabled = false;
          addBtn.textContent = "+";
        }
      };
      addBtn.addEventListener("click", doAdd);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter")
          doAdd();
      });
    }
    const ongoingRow = body.createDiv("dashboard-task-row");
    ongoingRow.createEl("span", { text: "\u{1F504} \u6301\u7EED\u4EFB\u52A1", cls: "dashboard-task-label" });
    const ongoingInput = ongoingRow.createEl("input", { cls: "dashboard-task-input", placeholder: "\u6301\u7EED\u4EFB\u52A1..." });
    ongoingInput.value = td.ongoing || "";
    const pctInput = ongoingRow.createEl("input", { cls: "dashboard-task-pct-input", placeholder: "%" });
    pctInput.value = td.ongoingPercent || "";
    pctInput.style.cssText = "width:48px;flex-shrink:0;";
    const ongoingBtn = ongoingRow.createEl("button", { text: "+", cls: "dashboard-task-add-btn", title: "\u6DFB\u52A0\u5230\u65E5\u62A5" });
    const doAddOngoing = async () => {
      const val = ongoingInput.value.trim();
      if (!val)
        return;
      const pct = pctInput.value.trim();
      const text = pct ? `${val} (${pct}%)` : val;
      ongoingBtn.disabled = true;
      ongoingBtn.textContent = "...";
      try {
        await this.appendBulletToReport("### \u{1F504} \u6301\u7EED\u4EFB\u52A1", text);
        ongoingInput.value = td.ongoing || "";
        pctInput.value = td.ongoingPercent || "";
      } catch (e) {
        new import_obsidian20.Notice(`\u6DFB\u52A0\u5931\u8D25: ${e.message}`);
      } finally {
        ongoingBtn.disabled = false;
        ongoingBtn.textContent = "+";
      }
    };
    ongoingBtn.addEventListener("click", doAddOngoing);
    ongoingInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter")
        doAddOngoing();
    });
    pctInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter")
        doAddOngoing();
    });
  }
  openTaskDefaultsModal() {
    new TaskDefaultsModal(
      this.app,
      this.settings.taskDefaults,
      async () => await this.onSettingsChange(this.settings)
    ).open();
  }
  async appendBulletToReport(sectionMarker, text) {
    const cfg = this.settings.reportConfigs.daily;
    const date = /* @__PURE__ */ new Date();
    const relPath = this.formatDatePath(date, cfg.filenameFormat);
    const dir = cfg.directory.replace(/^\/+|\/+$/g, "");
    const path = dir ? `${dir}/${relPath}.md` : `${relPath}.md`;
    const file = this.app.vault.getAbstractFileByPath(path);
    let content = "";
    if (file instanceof import_obsidian20.TFile) {
      content = await this.app.vault.read(file);
    } else {
      content = _TaskQuickAddComponent.getDefaultReportTemplate();
      const segs = path.split("/");
      let acc = "";
      for (let i = 0; i < segs.length - 1; i++) {
        acc += (acc ? "/" : "") + segs[i];
        if (!this.app.vault.getAbstractFileByPath(acc)) {
          try {
            await this.app.vault.createFolder(acc);
          } catch (e) {
          }
        }
      }
    }
    const lines = content.split("\n");
    const bullet = `- ${text}`;
    let sectionIdx = -1, nextHeadingIdx = lines.length;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].trim() === sectionMarker) {
        sectionIdx = i;
        for (let j = i + 1; j < lines.length; j++) {
          if (lines[j].trim().startsWith("## ") || lines[j].trim().startsWith("### ")) {
            nextHeadingIdx = j;
            break;
          }
        }
        break;
      }
    }
    if (sectionIdx === -1) {
      if (lines.length > 0 && lines[lines.length - 1] !== "")
        lines.push("");
      lines.push(sectionMarker, "", bullet, "");
    } else {
      if (nextHeadingIdx > 0 && lines[nextHeadingIdx - 1] !== "")
        lines.splice(nextHeadingIdx, 0, "");
      let insertAt = sectionIdx + 1;
      while (insertAt < nextHeadingIdx && lines[insertAt].trim() === "")
        insertAt++;
      while (insertAt < nextHeadingIdx && lines[insertAt].trim() !== "")
        insertAt++;
      if (insertAt < lines.length && lines[insertAt] !== "")
        lines.splice(insertAt, 0, "");
      lines.splice(insertAt, 0, bullet);
    }
    const newContent = lines.join("\n");
    if (file instanceof import_obsidian20.TFile) {
      await this.app.vault.modify(file, newContent);
    } else {
      await this.app.vault.create(path, newContent);
    }
  }
  formatDatePath(date, format) {
    const y = String(date.getFullYear());
    const m = String(date.getMonth() + 1);
    const d = String(date.getDate());
    const temp = new Date(date.getTime());
    temp.setHours(0, 0, 0, 0);
    temp.setDate(temp.getDate() + 3 - (temp.getDay() + 6) % 7);
    const week1 = new Date(temp.getFullYear(), 0, 4);
    const w = String(1 + Math.round(((temp.getTime() - week1.getTime()) / 864e5 - 3 + (week1.getDay() + 6) % 7) / 7));
    const Q = String(Math.floor(date.getMonth() / 3) + 1);
    let result = format.replace(/\[([^\]]+)\]/g, "$1");
    result = result.replace(/YYYY/g, y).replace(/YY/g, y.slice(2)).replace(/MM/g, m.padStart(2, "0")).replace(/DD/g, d.padStart(2, "0")).replace(/ww/g, w.padStart(2, "0")).replace(/M/g, m).replace(/D/g, d).replace(/w/g, w).replace(/Q/g, Q);
    return result;
  }
  static getDefaultReportTemplate() {
    return `> **\u4F18\u5148\u7EA7\u56FE\u4F8B**\uFF1A<span style="color:#e53e3e">\u{1F534} \u7D27\u6025/\u91CD\u8981\u2014\u5FC5\u987B\u5F53\u5929\u5B8C\u6210</span> \uFF5C <span style="color:#d69e2e">\u{1F7E1} \u4E00\u822C\u2014\u5C3D\u91CF\u5B8C\u6210</span> \uFF5C <span style="color:#38a169">\u{1F7E2} \u4F4E\u4F18\u5148\u7EA7\u2014\u6709\u7A7A\u518D\u505A</span> \uFF5C <span style="color:#3182ce">\u{1F535} \u5907\u6CE8/\u4FE1\u606F</span>

## \u4ECA\u65E5\u4EFB\u52A1

### \u{1F534} \u7D27\u6025/\u91CD\u8981

-
-

### \u{1F7E1} \u4E00\u822C

-
-

### \u{1F7E2} \u4F4E\u4F18\u5148\u7EA7

-
-

## \u4ECA\u65E5\u5B8C\u6210

-

## \u9047\u5230\u7684\u95EE\u9898

-

## \u660E\u65E5\u8BA1\u5212

-

## \u5907\u6CE8

-
`;
  }
};

// src/modules/plugin-manage/PluginManageComponent.ts
var import_obsidian21 = require("obsidian");

// src/modules/plugin-manage/PluginManageService.ts
var ZH_DESCRIPTIONS = {
  "calendar": "\u5728\u4FA7\u8FB9\u680F\u663E\u793A\u65E5\u5386\u89C6\u56FE\uFF0C\u70B9\u51FB\u65E5\u671F\u5FEB\u901F\u8DF3\u8F6C\u5230\u5BF9\u5E94\u7684\u65E5\u8BB0\u6587\u4EF6",
  "editing-toolbar": "\u5728\u7F16\u8F91\u5668\u9876\u90E8\u6DFB\u52A0\u683C\u5F0F\u5316\u5DE5\u5177\u680F\uFF0C\u652F\u6301\u52A0\u7C97\u3001\u659C\u4F53\u3001\u6807\u9898\u7B49\u5E38\u7528\u6392\u7248\u64CD\u4F5C",
  "ishibashi-web-clipper": "\u4E00\u952E\u5C06\u7F51\u9875\u5185\u5BB9\u88C1\u526A\u4FDD\u5B58\u5230 Vault\uFF0C\u652F\u6301\u6B63\u6587\u63D0\u53D6\u548C Markdown \u8F6C\u6362",
  "karpathywiki": "\u57FA\u4E8E LLM \u7684\u77E5\u8BC6\u5E93\u7BA1\u7406\u5DE5\u5177\uFF0C\u652F\u6301 ingest / query / lint \u7B49 AI \u5DE5\u4F5C\u6D41",
  "notebook-navigator": "\u589E\u5F3A\u578B\u6587\u4EF6\u5939\u5BFC\u822A\u9762\u677F\uFF0C\u4EE5\u7B14\u8BB0\u672C\u5F62\u5F0F\u5C55\u793A Vault \u76EE\u5F55\u7ED3\u6784",
  "obsidian-excalidraw-plugin": "\u5728 Obsidian \u4E2D\u5D4C\u5165 Excalidraw \u767D\u677F\uFF0C\u652F\u6301\u624B\u7ED8\u56FE\u8868\u548C\u601D\u7EF4\u5BFC\u56FE",
  "periodic-notes": "\u7BA1\u7406\u65E5\u8BB0\u3001\u5468\u8BB0\u3001\u6708\u8BB0\u7B49\u5468\u671F\u6027\u7B14\u8BB0\uFF0C\u914D\u5408 Calendar \u63D2\u4EF6\u4F7F\u7528\u6548\u679C\u66F4\u4F73",
  "yy-obsidian-dashboard": "LLM Wiki \u5DE5\u4F5C\u6D41\u4EEA\u8868\u76D8\uFF0C\u96C6\u6210\u6587\u4EF6\u7EDF\u8BA1\u3001Token \u7528\u91CF\u3001\u6307\u4EE4\u6267\u884C\u7B49\u529F\u80FD"
};
var PluginManageService = class {
  constructor(app) {
    this.app = app;
  }
  getInstalledPlugins() {
    var _a, _b, _c;
    const plugins = this.app.plugins;
    if (!plugins)
      return [];
    const manifests = (_a = plugins.manifests) != null ? _a : {};
    const instances = (_b = plugins.plugins) != null ? _b : {};
    const enabledSet = (_c = plugins.enabledPlugins) != null ? _c : {};
    const isEnabled = (id) => {
      if (instances[id])
        return true;
      if (enabledSet instanceof Set)
        return enabledSet.has(id);
      return !!enabledSet[id];
    };
    return Object.entries(manifests).map(([id, manifest]) => {
      var _a2, _b2, _c2, _d;
      return {
        id,
        name: (_a2 = manifest.name) != null ? _a2 : id,
        version: (_b2 = manifest.version) != null ? _b2 : "?",
        enabled: isEnabled(id),
        hasSettings: true,
        description: (_d = (_c2 = ZH_DESCRIPTIONS[id]) != null ? _c2 : manifest.description) != null ? _d : ""
      };
    }).sort((a, b) => a.name.localeCompare(b.name));
  }
  async togglePlugin(pluginId, enable) {
    const plugins = this.app.plugins;
    if (!plugins)
      throw new Error("\u65E0\u6CD5\u8BBF\u95EE\u63D2\u4EF6\u7BA1\u7406\u5668");
    if (enable) {
      await plugins.enablePluginAndSave(pluginId);
    } else {
      await plugins.disablePluginAndSave(pluginId);
    }
  }
  openPluginSettings() {
    var _a, _b, _c, _d;
    (_b = (_a = this.app.setting) == null ? void 0 : _a.open) == null ? void 0 : _b.call(_a);
    (_d = (_c = this.app.setting) == null ? void 0 : _c.openTabById) == null ? void 0 : _d.call(_c, "community-plugins");
  }
  openSpecificPluginSettings(pluginId) {
    const setting = this.app.setting;
    if (!setting)
      return;
    setting.open();
    setTimeout(() => {
      var _a, _b;
      if (typeof setting.openTabById === "function") {
        setting.openTabById(pluginId);
      }
      const tab = (_a = setting.settingTabs) == null ? void 0 : _a.find(
        (t) => {
          var _a2, _b2;
          return t.id === pluginId || ((_b2 = (_a2 = t.plugin) == null ? void 0 : _a2.manifest) == null ? void 0 : _b2.id) === pluginId;
        }
      );
      (_b = tab == null ? void 0 : tab.navEl) == null ? void 0 : _b.click();
    }, 150);
  }
};

// src/modules/plugin-manage/PluginManageComponent.ts
var PluginManageComponent = class extends BaseComponent {
  constructor(app, settings) {
    super(app, settings);
    this.pluginService = new PluginManageService(app);
  }
  get id() {
    return "plugin-manage";
  }
  async render(container) {
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const pmTitleWrap = header.createDiv("dashboard-module-title-wrap");
    pmTitleWrap.createEl("span", { text: "\u{1F50C}", cls: "dashboard-module-icon" });
    pmTitleWrap.createEl("span", { text: "\u63D2\u4EF6\u7BA1\u7406", cls: "dashboard-module-title" });
    const gearBtn = header.createEl("button", { cls: "dashboard-heatmap-config-btn", title: "Obsidian \u63D2\u4EF6\u8BBE\u7F6E" });
    gearBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    gearBtn.addEventListener("click", () => this.pluginService.openPluginSettings());
    const body = mod.createDiv("dashboard-module-body");
    const plugins = this.pluginService.getInstalledPlugins();
    if (plugins.length === 0) {
      body.createDiv({ text: "\u672A\u68C0\u6D4B\u5230\u5DF2\u5B89\u88C5\u63D2\u4EF6", cls: "dashboard-empty" });
    } else {
      const tableWrap = body.createDiv("dashboard-plugin-table-wrap");
      const table = tableWrap.createEl("table", { cls: "dashboard-plugin-table" });
      const hr = table.createEl("thead").createEl("tr");
      for (const h of ["\u63D2\u4EF6\u540D\u79F0", "\u8BF4\u660E", "\u7248\u672C", "\u542F\u7528", "\u8BBE\u7F6E"])
        hr.createEl("th", { text: h });
      const tbody = table.createEl("tbody");
      for (const p of plugins) {
        const tr = tbody.createEl("tr");
        const nameTd = tr.createEl("td");
        if (p.hasSettings) {
          const link = nameTd.createEl("a", { text: p.name, cls: "dashboard-plugin-link" });
          link.addEventListener("click", () => this.pluginService.openSpecificPluginSettings(p.id));
        } else {
          nameTd.textContent = p.name;
        }
        const descTd = tr.createEl("td", { cls: "dashboard-plugin-desc" });
        descTd.textContent = p.description || "\u2014";
        tr.createEl("td", { text: p.version, cls: "dashboard-plugin-version" });
        const toggleTd = tr.createEl("td");
        const toggle = toggleTd.createEl("label", { cls: "dashboard-toggle" });
        const cb = toggle.createEl("input");
        cb.type = "checkbox";
        cb.checked = p.enabled;
        toggle.createEl("span", { cls: "dashboard-toggle-slider" });
        cb.addEventListener("change", async () => {
          cb.disabled = true;
          try {
            await this.pluginService.togglePlugin(p.id, cb.checked);
            new import_obsidian21.Notice(`${p.name} \u5DF2${cb.checked ? "\u542F\u7528" : "\u7981\u7528"}`);
          } catch (e) {
            new import_obsidian21.Notice(`\u64CD\u4F5C\u5931\u8D25: ${e.message}`);
            cb.checked = !cb.checked;
          } finally {
            cb.disabled = false;
          }
        });
        const settingsTd = tr.createEl("td");
        const settingsBtn = settingsTd.createEl("button", { cls: "dashboard-icon-btn", title: `${p.name} \u8BBE\u7F6E` });
        settingsBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
        settingsBtn.addEventListener("click", () => {
          this.pluginService.openSpecificPluginSettings(p.id);
        });
      }
    }
  }
};

// src/modules/voice-transcription/VoiceTranscriptionComponent.ts
var import_obsidian23 = require("obsidian");

// src/modules/voice-transcription/VoiceTranscriptionService.ts
var VoiceTranscriptionService = class {
  constructor() {
    this.mediaRecorder = null;
    this.chunks = [];
    this.stream = null;
  }
  async startRecording() {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.chunks = [];
    this.mediaRecorder = new MediaRecorder(this.stream, {
      mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "audio/webm"
    });
    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0)
        this.chunks.push(e.data);
    };
    this.mediaRecorder.start();
  }
  stopRecording() {
    return new Promise((resolve) => {
      if (!this.mediaRecorder) {
        resolve(new Blob());
        return;
      }
      this.mediaRecorder.onstop = () => {
        var _a;
        (_a = this.stream) == null ? void 0 : _a.getTracks().forEach((t) => t.stop());
        this.stream = null;
        const blob = new Blob(this.chunks, { type: "audio/webm" });
        resolve(blob);
      };
      this.mediaRecorder.stop();
    });
  }
  cancelRecording() {
    var _a;
    if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") {
      this.mediaRecorder.stop();
    }
    (_a = this.stream) == null ? void 0 : _a.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.chunks = [];
    this.mediaRecorder = null;
  }
  async transcribe(audioBlob, apiBaseUrl, apiKey, model) {
    var _a;
    const formData = new FormData();
    formData.append("file", audioBlob, "recording.webm");
    formData.append("model", model);
    const response = await fetch(`${apiBaseUrl}/audio/transcriptions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body: formData
    });
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(
          "\u5F53\u524D API \u670D\u52A1\u5546\u4E0D\u652F\u6301 Whisper \u8BED\u97F3\u8F6C\u5199\uFF08404\uFF09\u3002\n\u8BF7\u4F7F\u7528 OpenAI \u6216\u517C\u5BB9 Whisper \u7684 API \u5730\u5740"
        );
      }
      const err = await response.json().catch(() => ({
        error: { message: response.statusText }
      }));
      throw new Error(
        ((_a = err.error) == null ? void 0 : _a.message) || `Whisper API error: ${response.status}`
      );
    }
    const data = await response.json();
    return data.text || "";
  }
};

// src/modules/voice-transcription/VoiceConfigModal.ts
var import_obsidian22 = require("obsidian");
var DEFAULT_WHISPER_MODEL = "whisper-1";
var VoiceConfigModal = class extends import_obsidian22.Modal {
  constructor(app, settings, onSave) {
    super(app);
    this.onSave = onSave;
    this.settings = JSON.parse(JSON.stringify(settings));
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("dashboard-modal");
    contentEl.createEl("h2", { text: "\u8BED\u97F3\u8F6C\u6587\u5B57\u914D\u7F6E" });
    this.createTextField(
      contentEl,
      "Whisper API \u5730\u5740",
      "whisperApiBaseUrl",
      "text",
      "https://api.openai.com/v1"
    );
    this.createTextField(
      contentEl,
      "Whisper \u6A21\u578B\u540D\u79F0",
      "whisperModelName",
      "text",
      DEFAULT_WHISPER_MODEL
    );
    contentEl.createDiv({
      text: "\u7559\u7A7A\u5219\u4F7F\u7528 Dashboard \u8BBE\u7F6E\u7684 API Base URL\u3002\u5982\u679C\u670D\u52A1\u5546\u4E0D\u652F\u6301 Whisper\uFF08\u5982 DeepSeek\uFF09\uFF0C\u8BF7\u586B\u5165 OpenAI \u7684\u5730\u5740\u3002",
      cls: "dashboard-field-hint"
    });
    const actions = contentEl.createDiv("dashboard-modal-actions");
    actions.style.cssText = "justify-content:flex-end;";
    actions.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
    const saveBtn = actions.createEl("button", { text: "\u4FDD\u5B58", cls: "mod-cta" });
    saveBtn.addEventListener("click", async () => {
      await this.onSave(this.settings);
      this.close();
      new import_obsidian22.Notice("\u8BED\u97F3\u8F6C\u6587\u5B57\u914D\u7F6E\u5DF2\u4FDD\u5B58");
    });
  }
  createTextField(parent, label, key, type, placeholder) {
    var _a;
    const row = parent.createDiv("dashboard-field");
    row.createEl("label", { text: label });
    const inputWrap = row.createDiv("dashboard-input-wrap");
    const input = inputWrap.createEl("input");
    input.type = type;
    input.placeholder = placeholder;
    input.value = String((_a = this.settings[key]) != null ? _a : "");
    input.addEventListener("input", () => {
      this.settings[key] = input.value;
    });
    const hint = inputWrap.createEl("span", {
      cls: "dashboard-example-hint",
      text: "\u{1F4CB}",
      attr: { "data-tooltip": placeholder }
    });
    hint.addEventListener("click", () => {
      input.value = placeholder;
      input.dispatchEvent(new Event("input"));
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/modules/voice-transcription/VoiceTranscriptionComponent.ts
var VoiceTranscriptionComponent = class extends BaseComponent {
  constructor(app, settings, onSettingsChange) {
    super(app, settings);
    this.modEl = null;
    this.timerInterval = null;
    this.state = "idle";
    this.recordingSeconds = 0;
    this.errorText = "";
    this.resultText = "";
    this.service = new VoiceTranscriptionService();
    this.onSettingsChange = onSettingsChange;
  }
  get id() {
    return "voice-transcription";
  }
  async render(container) {
    const mod = container.createDiv("dashboard-module");
    mod.id = "dashboard-voice-module";
    this.modEl = mod;
    this.buildHeader(mod);
    const body = mod.createDiv("dashboard-module-body");
    body.addClass("dashboard-voice-body");
    await this.buildBodyContent(body);
  }
  async update() {
    const mod = this.modEl;
    if (!mod || !mod.isConnected)
      return;
    const existingBody = mod.querySelector(".dashboard-module-body");
    if (existingBody)
      existingBody.remove();
    const body = mod.createDiv("dashboard-module-body");
    body.addClass("dashboard-voice-body");
    await this.buildBodyContent(body);
  }
  destroy() {
    this.stopTimer();
    this.service.cancelRecording();
    super.destroy();
  }
  // ── Internal ──
  buildHeader(mod) {
    const header = mod.createDiv("dashboard-module-header");
    const titleWrap = header.createDiv("dashboard-module-title-wrap");
    titleWrap.createEl("span", { text: "\u{1F3A4}", cls: "dashboard-module-icon" });
    titleWrap.createEl("span", { text: "\u8BED\u97F3\u8F6C\u6587\u5B57", cls: "dashboard-module-title" });
    const gearBtn = header.createEl("button", {
      cls: "dashboard-heatmap-config-btn",
      title: "\u8BED\u97F3\u8F6C\u6587\u5B57\u914D\u7F6E"
    });
    gearBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    gearBtn.addEventListener("click", () => {
      new VoiceConfigModal(
        this.app,
        this.settings,
        async (s) => {
          await this.onSettingsChange(s);
          this.settings = s;
        }
      ).open();
    });
  }
  async buildBodyContent(body) {
    var _a;
    if (import_obsidian23.Platform.isMobile) {
      body.createDiv({
        text: "\u8BED\u97F3\u8F6C\u6587\u5B57\u4EC5\u5728\u684C\u9762\u7AEF\u53EF\u7528\uFF0C\u8BF7\u4F7F\u7528\u684C\u9762\u7AEF Obsidian\u3002",
        cls: "dashboard-voice-hint"
      });
      return;
    }
    if (!((_a = navigator.mediaDevices) == null ? void 0 : _a.getUserMedia)) {
      body.createDiv({
        text: "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u9EA6\u514B\u98CE\u5F55\u97F3\u3002\u8BF7\u5728\u684C\u9762\u7AEF Obsidian \u4E2D\u4F7F\u7528\u6B64\u529F\u80FD\u3002",
        cls: "dashboard-voice-hint"
      });
      return;
    }
    const content = body.createDiv("dashboard-voice-content");
    const btnWrap = content.createDiv("dashboard-voice-btn-wrap");
    const timerEl = content.createDiv("dashboard-voice-timer");
    const statusEl = content.createDiv("dashboard-voice-status");
    const resultWrap = content.createDiv("dashboard-voice-result-wrap");
    this.buildStateUI(btnWrap, timerEl, statusEl, resultWrap);
  }
  buildStateUI(btnWrap, timerEl, statusEl, resultWrap) {
    btnWrap.empty();
    const recordBtn = btnWrap.createEl("button", {
      cls: "dashboard-voice-record-btn"
    });
    timerEl.empty();
    statusEl.empty();
    resultWrap.empty();
    if (this.state === "idle") {
      recordBtn.textContent = "\u25CF \u5F00\u59CB\u5F55\u97F3";
      recordBtn.addEventListener("click", () => this.handleStart(btnWrap, timerEl, statusEl, resultWrap));
    } else if (this.state === "recording") {
      recordBtn.textContent = "\u25A0 \u505C\u6B62\u5F55\u97F3";
      recordBtn.addClass("recording");
      recordBtn.addEventListener("click", () => this.handleStop(btnWrap, timerEl, statusEl, resultWrap));
      timerEl.textContent = this.formatSeconds(this.recordingSeconds);
      this.startTimer(timerEl);
    } else if (this.state === "transcribing") {
      recordBtn.textContent = "\u25CF \u5F00\u59CB\u5F55\u97F3";
      recordBtn.disabled = true;
      statusEl.createDiv({ text: "\u8F6C\u5199\u4E2D...", cls: "dashboard-voice-transcribing" });
      const spinner = statusEl.createDiv("dashboard-voice-spinner");
      spinner.style.cssText = "width:24px;height:24px;border:3px solid var(--background-modifier-border);border-top-color:var(--interactive-accent);border-radius:50%;margin-top:8px;animation:dashboard-voice-spin 0.8s linear infinite;";
    } else if (this.state === "done") {
      recordBtn.textContent = "\u25CF \u5F00\u59CB\u5F55\u97F3";
      recordBtn.addEventListener("click", () => this.handleStart(btnWrap, timerEl, statusEl, resultWrap));
      if (this.resultText) {
        const textarea = resultWrap.createEl("textarea", {
          cls: "dashboard-voice-result",
          attr: { readonly: "true" }
        });
        textarea.value = this.resultText;
        const actions = resultWrap.createDiv("dashboard-voice-actions");
        const insertBtn = actions.createEl("button", {
          text: "\u63D2\u5165\u5230\u7F16\u8F91\u5668",
          cls: "mod-cta"
        });
        insertBtn.addEventListener("click", () => this.insertToEditor());
        const copyBtn = actions.createEl("button", {
          text: "\u590D\u5236"
        });
        copyBtn.addEventListener("click", () => this.copyToClipboard());
      }
    }
    if (this.errorText) {
      statusEl.createDiv({ text: this.errorText, cls: "dashboard-voice-error" });
    }
  }
  // ── Handlers ──
  async handleStart(btnWrap, timerEl, statusEl, resultWrap) {
    this.errorText = "";
    this.resultText = "";
    this.recordingSeconds = 0;
    try {
      await this.service.startRecording();
      this.state = "recording";
      this.buildStateUI(btnWrap, timerEl, statusEl, resultWrap);
    } catch (e) {
      if (e.name === "NotAllowedError" || e.name === "PermissionDeniedError") {
        this.errorText = "\u9EA6\u514B\u98CE\u6743\u9650\u88AB\u62D2\u7EDD\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8 Obsidian \u8BBF\u95EE\u9EA6\u514B\u98CE\u3002";
      } else {
        this.errorText = `\u65E0\u6CD5\u5F00\u59CB\u5F55\u97F3: ${e.message}`;
      }
      this.state = "idle";
      this.buildStateUI(btnWrap, timerEl, statusEl, resultWrap);
    }
  }
  async handleStop(btnWrap, timerEl, statusEl, resultWrap) {
    this.stopTimer();
    this.state = "transcribing";
    this.buildStateUI(btnWrap, timerEl, statusEl, resultWrap);
    try {
      const blob = await this.service.stopRecording();
      const model = this.settings.whisperModelName || "whisper-1";
      const apiUrl = this.settings.whisperApiBaseUrl || this.settings.apiBaseUrl;
      const text = await this.service.transcribe(
        blob,
        apiUrl,
        this.settings.apiKey,
        model
      );
      this.resultText = text;
      this.state = "done";
    } catch (e) {
      this.errorText = `\u8F6C\u5199\u5931\u8D25: ${e.message}`;
      this.state = "idle";
    }
    this.buildStateUI(btnWrap, timerEl, statusEl, resultWrap);
  }
  insertToEditor() {
    var _a;
    const editor = (_a = this.app.workspace.activeEditor) == null ? void 0 : _a.editor;
    if (editor) {
      editor.replaceSelection(this.resultText);
      new import_obsidian23.Notice("\u5DF2\u63D2\u5165\u5230\u7F16\u8F91\u5668");
    } else {
      new import_obsidian23.Notice("\u6CA1\u6709\u6253\u5F00\u7684\u7F16\u8F91\u5668");
    }
  }
  async copyToClipboard() {
    try {
      await navigator.clipboard.writeText(this.resultText);
      new import_obsidian23.Notice("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F");
    } catch (e) {
      new import_obsidian23.Notice("\u590D\u5236\u5931\u8D25");
    }
  }
  // ── Timer ──
  startTimer(displayEl) {
    this.stopTimer();
    this.timerInterval = setInterval(() => {
      this.recordingSeconds++;
      displayEl.textContent = this.formatSeconds(this.recordingSeconds);
    }, 1e3);
  }
  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }
  formatSeconds(total) {
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
};

// src/modules/large-files/LargeFilesComponent.ts
var import_obsidian25 = require("obsidian");

// src/modules/large-files/LargeFilesConfigModal.ts
var import_obsidian24 = require("obsidian");
var LargeFilesConfigModal = class extends import_obsidian24.Modal {
  constructor(app, settings, onSave) {
    super(app);
    this.settings = { ...settings };
    this.onSave = onSave;
    this.minSizeKB = settings.largeFilesMinSizeKB;
    this.maxCount = settings.largeFilesMaxCount;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("dashboard-modal");
    contentEl.createEl("h2", { text: "\u5927\u6587\u4EF6\u914D\u7F6E" });
    const field1 = contentEl.createDiv("dashboard-field");
    field1.createEl("label", { text: "\u6700\u5C0F\u6587\u4EF6\u5927\u5C0F\uFF08KB\uFF09\uFF0C\u4F4E\u4E8E\u6B64\u5927\u5C0F\u7684\u6587\u4EF6\u4E0D\u663E\u793A" });
    const input1 = field1.createEl("input", {
      type: "number",
      value: String(this.minSizeKB),
      attr: { min: "0", step: "1" }
    });
    input1.addEventListener("change", () => {
      this.minSizeKB = Math.max(0, parseInt(input1.value) || 0);
    });
    const field2 = contentEl.createDiv("dashboard-field");
    field2.createEl("label", { text: "\u6700\u591A\u663E\u793A\u6761\u6570" });
    const input2 = field2.createEl("input", {
      type: "number",
      value: String(this.maxCount),
      attr: { min: "1", max: "100", step: "1" }
    });
    input2.addEventListener("change", () => {
      this.maxCount = Math.max(1, Math.min(100, parseInt(input2.value) || 20));
    });
    const actions = contentEl.createDiv("dashboard-modal-actions");
    actions.style.cssText = "justify-content:flex-end;";
    actions.createEl("button", { text: "\u53D6\u6D88" }).addEventListener("click", () => this.close());
    const saveBtn = actions.createEl("button", { text: "\u4FDD\u5B58", cls: "mod-cta" });
    saveBtn.addEventListener("click", () => {
      this.settings.largeFilesMinSizeKB = this.minSizeKB;
      this.settings.largeFilesMaxCount = this.maxCount;
      this.onSave(this.settings);
      this.close();
      new import_obsidian24.Notice("\u5927\u6587\u4EF6\u914D\u7F6E\u5DF2\u4FDD\u5B58");
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/modules/large-files/LargeFilesComponent.ts
function formatSize2(bytes) {
  if (bytes >= 1e9)
    return `${(bytes / 1e9).toFixed(1)} GB`;
  if (bytes >= 1e6)
    return `${(bytes / 1e6).toFixed(1)} MB`;
  if (bytes >= 1e3)
    return `${(bytes / 1e3).toFixed(1)} KB`;
  return `${bytes} B`;
}
var LargeFilesComponent = class extends BaseComponent {
  constructor(app, settings, onSettingsChange) {
    super(app, settings);
    this.onSettingsChange = onSettingsChange;
  }
  get id() {
    return "large-files";
  }
  async render(container) {
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const titleWrap = header.createDiv("dashboard-module-title-wrap");
    titleWrap.createEl("span", { text: "\u{1F4E6}", cls: "dashboard-module-icon" });
    titleWrap.createEl("span", { text: "\u5927\u6587\u4EF6", cls: "dashboard-module-title" });
    const gearBtn = header.createEl("button", {
      cls: "dashboard-icon-btn",
      title: "\u5927\u6587\u4EF6\u914D\u7F6E"
    });
    gearBtn.style.marginLeft = "auto";
    gearBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    gearBtn.addEventListener("click", () => {
      new LargeFilesConfigModal(this.app, this.settings, async (s) => {
        await this.onSettingsChange(s);
      }).open();
    });
    const body = mod.createDiv("dashboard-module-body");
    const minSizeBytes = this.settings.largeFilesMinSizeKB * 1e3;
    const maxCount = this.settings.largeFilesMaxCount;
    const allFiles = this.app.vault.getFiles();
    const filtered = allFiles.filter((f) => f.stat.size >= minSizeBytes).sort((a, b) => b.stat.size - a.stat.size).slice(0, maxCount).map((f) => ({ path: f.path, size: f.stat.size }));
    if (filtered.length === 0) {
      body.createDiv({ text: "\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u5927\u6587\u4EF6", cls: "dashboard-empty" });
      return;
    }
    const list = body.createDiv("dashboard-large-file-list");
    for (const item of filtered) {
      const row = list.createDiv("dashboard-large-file-row");
      const nameEl = row.createEl("span", {
        text: item.path,
        cls: "dashboard-large-file-path",
        title: item.path
      });
      nameEl.addEventListener("click", () => {
        const f = this.app.vault.getAbstractFileByPath(item.path);
        if (f instanceof import_obsidian25.TFile)
          this.app.workspace.getLeaf(false).openFile(f);
      });
      row.createEl("span", {
        text: formatSize2(item.size),
        cls: "dashboard-large-file-size"
      });
    }
  }
};

// src/modules/folder-templates/FolderTemplatesComponent.ts
var import_obsidian26 = require("obsidian");

// src/modules/folder-templates/rules.ts
function normalizeVaultPath(path) {
  return path.trim().replace(/^\/+|\/+$/g, "");
}
function findFolderTemplateRule(folder, rules) {
  const target = normalizeVaultPath(folder);
  let best;
  let bestLength = -1;
  for (const rule of rules) {
    const ruleFolder = normalizeVaultPath(rule.folder);
    if (!ruleFolder)
      continue;
    const matches = target === ruleFolder || target.startsWith(`${ruleFolder}/`);
    if (matches && ruleFolder.length >= bestLength) {
      best = rule;
      bestLength = ruleFolder.length;
    }
  }
  return best;
}
function isReportDirectoryPath(path, directories) {
  const target = normalizeVaultPath(path);
  return directories.some((directory) => {
    const reportDir = normalizeVaultPath(directory);
    return !!reportDir && (target === reportDir || target.startsWith(`${reportDir}/`));
  });
}
function renderFolderTemplate(content, title, date = /* @__PURE__ */ new Date()) {
  return content.replace(/\{\{title\}\}/g, title).replace(
    /\{\{date(?::([^}]+))?\}\}/g,
    (_match, format) => formatMomentDate(date, format || "YYYY-MM-DD")
  );
}
function matchPathSuggestions(values, query) {
  const normalized = normalizeVaultPath(query).toLowerCase();
  return [...values].filter((value) => !normalized || value.toLowerCase().includes(normalized)).sort((a, b) => {
    const aStarts = a.toLowerCase().startsWith(normalized) ? 0 : 1;
    const bStarts = b.toLowerCase().startsWith(normalized) ? 0 : 1;
    return aStarts - bStarts || a.localeCompare(b);
  });
}
function replaceFrontmatterTitle(content, expectedTitle, nextTitle) {
  let result = content;
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (frontmatter) {
    const titleLine = frontmatter[1].match(/^title:\s*(.*?)\s*$/m);
    if (titleLine) {
      const raw = titleLine[1].trim();
      let current = raw;
      if (raw.startsWith('"') && raw.endsWith('"')) {
        try {
          current = JSON.parse(raw);
        } catch (e) {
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
        result = result.replace(frontmatter[0], `---
${fields}
---`);
      }
    }
  }
  const escapedOldTitle = expectedTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return result.replace(
    new RegExp(`^#\\s+${escapedOldTitle}\\s*$`, "gm"),
    `# ${nextTitle}`
  );
}
function updateFrontmatterUpdated(content, date = /* @__PURE__ */ new Date()) {
  if (content.includes("{{date") || content.includes("{{title}}"))
    return content;
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter)
    return content;
  const updatedLine = /^updated:[^\r\n]*(?:\r?\n[ \t]+[^\r\n]*)*/m;
  if (!updatedLine.test(frontmatter[1]))
    return content;
  const fields = frontmatter[1].replace(
    updatedLine,
    `updated: ${formatMomentDate(date, "YYYY-MM-DD")}`
  );
  return content.replace(frontmatter[0], `---
${fields}
---`);
}

// src/modules/folder-templates/FolderTemplatesComponent.ts
var FolderTemplatesComponent = class extends BaseComponent {
  constructor(app, settings, onSettingsChange) {
    super(app, settings);
    this.onSettingsChange = onSettingsChange;
    this.folderCache = /* @__PURE__ */ new Set();
    this.templateCache = /* @__PURE__ */ new Set();
    this.folderCacheDirty = true;
    this.templateCacheDirty = true;
    this.folderCacheUpdatedAt = 0;
    this.templateCacheUpdatedAt = 0;
    this.cacheRefreshes = /* @__PURE__ */ new Map();
    this.vaultEventRefs = [];
    this.cacheTtl = 3e4;
    this.missRefreshInterval = 1500;
    this.vaultEventRefs = [
      app.vault.on("create", () => this.markCachesDirty()),
      app.vault.on("delete", (file) => {
        this.removeCachedPath(file.path);
        this.markCachesDirty();
      }),
      app.vault.on("rename", (file, oldPath) => {
        this.removeCachedPath(oldPath);
        this.removeCachedPath(file.path);
        this.markCachesDirty();
      })
    ];
  }
  get id() {
    return "folder-templates";
  }
  async render(container) {
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const titleWrap = header.createDiv("dashboard-module-title-wrap");
    titleWrap.createEl("span", { text: "\u{1F5C2}\uFE0F", cls: "dashboard-module-icon" });
    titleWrap.createEl("span", { text: "\u6587\u4EF6\u5939\u6A21\u677F", cls: "dashboard-module-title" });
    titleWrap.createEl("span", {
      text: this.settings.folderTemplatesEnabled ? "\u5DF2\u542F\u7528" : "\u672A\u542F\u7528",
      cls: "dashboard-module-badge"
    });
    this.renderEditor(mod.createDiv("dashboard-module-body"));
  }
  renderEditor(body) {
    var _a;
    body.empty();
    body.classList.add("dashboard-folder-template-editor");
    const draft = {
      enabled: this.settings.folderTemplatesEnabled,
      defaultPath: this.settings.folderTemplateDefaultPath,
      rules: ((_a = this.settings.folderTemplateRules) != null ? _a : []).map((rule) => ({ ...rule }))
    };
    const enabledRow = body.createDiv("dashboard-folder-template-toggle-row");
    const enabledId = `dashboard-folder-template-enabled-${Math.random().toString(36).slice(2)}`;
    const enabled = enabledRow.createEl("input", {
      type: "checkbox",
      cls: "dashboard-folder-template-checkbox"
    });
    enabled.id = enabledId;
    enabled.checked = draft.enabled;
    enabled.addEventListener("change", () => {
      draft.enabled = enabled.checked;
      void this.saveDraft(draft);
    });
    const enabledLabel = enabledRow.createEl("label", { text: "\u542F\u7528\u6587\u4EF6\u5939\u6A21\u677F" });
    enabledLabel.htmlFor = enabledId;
    const defaultField = body.createDiv("dashboard-field");
    defaultField.createEl("label", { text: "\u5168\u5C40\u9ED8\u8BA4\u6A21\u677F" });
    this.createPathInput(
      defaultField,
      "templates",
      draft.defaultPath,
      "\u8F93\u5165\u6A21\u677F\u8DEF\u5F84\uFF0C\u5982 raw/templates/\u65B0\u5EFA\u6587\u4EF6\u6A21\u7248",
      (value) => {
        draft.defaultPath = value;
      }
    );
    defaultField.createDiv({
      text: "\u8F93\u5165\u65F6\u663E\u793A\u5339\u914D\u7684 Vault \u6A21\u677F\uFF1B.md \u540E\u7F00\u53EF\u7701\u7565\u3002",
      cls: "dashboard-field-hint"
    });
    body.createEl("h3", { text: "\u6587\u4EF6\u5939\u89C4\u5219" });
    const rulesEl = body.createDiv("dashboard-folder-template-rules");
    const renderRules = () => {
      rulesEl.empty();
      if (draft.rules.length === 0) {
        rulesEl.createDiv({
          text: "\u6682\u65E0\u6587\u4EF6\u5939\u89C4\u5219\uFF0C\u672A\u5339\u914D\u76EE\u5F55\u5C06\u4F7F\u7528\u5168\u5C40\u9ED8\u8BA4\u6A21\u677F\u3002",
          cls: "dashboard-empty"
        });
        return;
      }
      draft.rules.forEach((rule, index) => {
        const row = rulesEl.createDiv("dashboard-folder-template-rule-row");
        const folderField = row.createDiv("dashboard-folder-template-rule-field");
        if (index === 0)
          folderField.createEl("label", { text: "\u76EE\u6807\u6587\u4EF6\u5939" });
        this.createPathInput(folderField, "folders", rule.folder, "\u8F93\u5165\u6587\u4EF6\u5939", (value) => {
          rule.folder = value;
        });
        row.createEl("span", { text: "\u2192", cls: "dashboard-folder-template-arrow" });
        const templateField = row.createDiv("dashboard-folder-template-rule-field");
        if (index === 0)
          templateField.createEl("label", { text: "\u6A21\u677F\u6587\u4EF6" });
        this.createPathInput(
          templateField,
          "templates",
          rule.templatePath,
          "\u8F93\u5165\u6A21\u677F\u8DEF\u5F84\uFF0C\u7559\u7A7A\u5219\u4E0D\u5957\u6A21\u677F",
          (value) => {
            rule.templatePath = value;
          }
        );
        const removeBtn = row.createEl("button", {
          text: "\xD7",
          cls: "dashboard-folder-template-remove",
          attr: { "aria-label": "\u5220\u9664\u89C4\u5219", title: "\u5220\u9664\u89C4\u5219" }
        });
        removeBtn.addEventListener("click", () => {
          draft.rules.splice(index, 1);
          renderRules();
          void this.saveDraft(draft);
        });
      });
    };
    renderRules();
    const addBtn = body.createEl("button", {
      text: "+ \u6DFB\u52A0\u6587\u4EF6\u5939\u89C4\u5219",
      cls: "dashboard-folder-template-add"
    });
    addBtn.addEventListener("click", () => {
      draft.rules.push({ folder: "", templatePath: "" });
      renderRules();
    });
    body.createDiv({
      text: "\u53EA\u5904\u7406\u65B0\u521B\u5EFA\u7684\u7A7A Markdown \u6587\u4EF6\uFF1B\u62A5\u8868\u76EE\u5F55\u81EA\u52A8\u8DF3\u8FC7\u3002",
      cls: "dashboard-field-hint"
    });
    body.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!body.isConnected || body.contains(document.activeElement))
          return;
        void this.saveDraft(draft);
      }, 0);
    });
  }
  createPathInput(parent, kind, value, placeholder, onChange) {
    const wrap = parent.createDiv("dashboard-folder-template-path-field");
    const input = wrap.createEl("input", {
      type: "text",
      value,
      placeholder,
      cls: "dashboard-folder-template-path-input",
      attr: { autocomplete: "off" }
    });
    input.value = value;
    input.addEventListener("input", () => onChange(input.value));
    const suggest = new PathInputSuggest(
      this.app,
      input,
      () => kind === "folders" ? this.folderCache : this.templateCache,
      (force) => this.refreshPathCache(kind, force)
    );
    suggest.onSelect((item) => {
      input.value = item;
      onChange(item);
    });
    const openWithRefresh = () => {
      suggest.open();
      void this.refreshPathCache(kind).then((refreshed) => {
        if (refreshed && input.isConnected && document.activeElement === input) {
          suggest.open();
        }
      });
    };
    input.addEventListener("focus", openWithRefresh);
    input.addEventListener("click", openWithRefresh);
    return input;
  }
  destroy() {
    for (const ref of this.vaultEventRefs)
      this.app.vault.offref(ref);
    this.vaultEventRefs = [];
    this.cacheRefreshes.clear();
    super.destroy();
  }
  markCachesDirty() {
    this.folderCacheDirty = true;
    this.templateCacheDirty = true;
  }
  removeCachedPath(path) {
    const normalized = normalizeVaultPath(path);
    this.folderCache.delete(normalized);
    this.templateCache.delete(normalized.replace(/\.md$/i, ""));
    for (const folder of [...this.folderCache]) {
      if (folder.startsWith(`${normalized}/`))
        this.folderCache.delete(folder);
    }
    for (const template of [...this.templateCache]) {
      if (template.startsWith(`${normalized}/`))
        this.templateCache.delete(template);
    }
  }
  refreshPathCache(kind, force = false) {
    const dirty = kind === "folders" ? this.folderCacheDirty : this.templateCacheDirty;
    const updatedAt = kind === "folders" ? this.folderCacheUpdatedAt : this.templateCacheUpdatedAt;
    const age = Date.now() - updatedAt;
    if (!force && !dirty && age < this.cacheTtl)
      return Promise.resolve(false);
    if (force && !dirty && age < this.missRefreshInterval)
      return Promise.resolve(false);
    const existing = this.cacheRefreshes.get(kind);
    if (existing)
      return existing;
    const refresh = Promise.resolve().then(() => {
      if (kind === "folders") {
        this.folderCache = new Set(
          this.app.vault.getAllLoadedFiles().filter((file) => file instanceof import_obsidian26.TFolder && !!file.path).map((folder) => folder.path)
        );
        this.folderCacheDirty = false;
        this.folderCacheUpdatedAt = Date.now();
      } else {
        this.templateCache = new Set(
          this.app.vault.getMarkdownFiles().map((file) => file.path.replace(/\.md$/i, ""))
        );
        this.templateCacheDirty = false;
        this.templateCacheUpdatedAt = Date.now();
      }
      return true;
    }).finally(() => {
      this.cacheRefreshes.delete(kind);
    });
    this.cacheRefreshes.set(kind, refresh);
    return refresh;
  }
  async saveDraft(draft) {
    const rulesByFolder = /* @__PURE__ */ new Map();
    for (const rule of draft.rules) {
      const folder = normalizeVaultPath(rule.folder);
      if (folder)
        rulesByFolder.set(folder, normalizeVaultPath(rule.templatePath));
    }
    const rules = [...rulesByFolder].map(([folder, templatePath]) => ({ folder, templatePath }));
    const defaultPath = normalizeVaultPath(draft.defaultPath);
    if (draft.enabled && !defaultPath && !rules.some((rule) => rule.templatePath)) {
      new import_obsidian26.Notice("\u8BF7\u586B\u5199\u5168\u5C40\u9ED8\u8BA4\u6A21\u677F\uFF0C\u6216\u81F3\u5C11\u914D\u7F6E\u4E00\u6761\u6A21\u677F\u89C4\u5219");
      return;
    }
    try {
      await this.onSettingsChange({
        ...this.settings,
        folderTemplatesEnabled: draft.enabled,
        folderTemplateDefaultPath: defaultPath,
        folderTemplateRules: rules
      });
    } catch (error) {
      new import_obsidian26.Notice(`\u4FDD\u5B58\u5931\u8D25: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
};
var PathInputSuggest = class extends import_obsidian26.AbstractInputSuggest {
  constructor(app, inputEl, getValues, refreshCache) {
    super(app, inputEl);
    this.inputEl = inputEl;
    this.getValues = getValues;
    this.refreshCache = refreshCache;
    this.limit = 20;
  }
  getSuggestions(query) {
    const matches = matchPathSuggestions(this.getValues(), query);
    if (query.trim() && matches.length === 0) {
      void this.refreshCache(true).then((refreshed) => {
        if (refreshed && this.inputEl.isConnected && this.inputEl.value === query) {
          this.open();
        }
      });
    }
    return matches;
  }
  renderSuggestion(value, el) {
    el.setText(value);
  }
};

// src/modules/folder-sort/FolderSortComponent.ts
var import_obsidian27 = require("obsidian");

// src/modules/folder-sort/rules.ts
function normalizeFolderPath(path) {
  const normalized = path.trim().replace(/^\/+|\/+$/g, "");
  return normalized === "/" ? "" : normalized;
}
function findFolderSortRule(folder, rules) {
  const target = normalizeFolderPath(folder);
  let best;
  let bestLength = -1;
  for (const rule of rules) {
    const ruleFolder = normalizeFolderPath(rule.folder);
    if (!ruleFolder || !rule.property.trim())
      continue;
    const matches = target === ruleFolder || target.startsWith(`${ruleFolder}/`);
    if (matches && ruleFolder.length >= bestLength) {
      best = rule;
      bestLength = ruleFolder.length;
    }
  }
  return best;
}
function sortByFileName(entries) {
  return [...entries].sort(
    (a, b) => a.name.localeCompare(b.name, "zh-CN", { numeric: true, sensitivity: "base" })
  );
}
function sortByProperty(entries, direction) {
  const kind = inferValueKind(entries.map((entry) => entry.value));
  return [...entries].sort((a, b) => {
    const aValue = parseValue(a.value, kind);
    const bValue = parseValue(b.value, kind);
    if (aValue === null && bValue === null)
      return compareNames(a.name, b.name);
    if (aValue === null)
      return 1;
    if (bValue === null)
      return -1;
    const compared = typeof aValue === "number" && typeof bValue === "number" ? aValue - bValue : String(aValue).localeCompare(String(bValue), "zh-CN", { numeric: true, sensitivity: "base" });
    if (compared !== 0)
      return direction === "desc" ? -compared : compared;
    return compareNames(a.name, b.name);
  });
}
function compareNames(a, b) {
  return a.localeCompare(b, "zh-CN", { numeric: true, sensitivity: "base" });
}
function isMissing(value) {
  return value == null || typeof value === "string" && value.trim() === "";
}
function toNumber(value) {
  if (isMissing(value))
    return null;
  const parsed = typeof value === "number" ? value : Number(String(value).trim());
  return Number.isFinite(parsed) ? parsed : null;
}
function toDate(value) {
  if (isMissing(value))
    return null;
  if (value instanceof Date)
    return Number.isFinite(value.getTime()) ? value.getTime() : null;
  const text = String(value).trim();
  const parsed = Date.parse(text);
  return Number.isFinite(parsed) ? parsed : null;
}
function toText(value) {
  if (isMissing(value))
    return null;
  if (Array.isArray(value))
    return value.join("\u3001");
  if (typeof value === "object")
    return JSON.stringify(value);
  return String(value);
}
function inferValueKind(values) {
  const present = values.filter((value) => !isMissing(value));
  if (present.length > 0 && present.every((value) => toNumber(value) !== null))
    return "number";
  if (present.length > 0 && present.every((value) => toDate(value) !== null))
    return "date";
  return "text";
}
function parseValue(value, kind) {
  if (kind === "number")
    return toNumber(value);
  if (kind === "date")
    return toDate(value);
  return toText(value);
}

// src/modules/folder-sort/FolderSortComponent.ts
var FolderSortComponent = class extends BaseComponent {
  constructor(app, settings, onSettingsChange) {
    super(app, settings);
    this.onSettingsChange = onSettingsChange;
  }
  get id() {
    return "folder-sort";
  }
  async render(container) {
    var _a, _b, _c;
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const titleWrap = header.createDiv("dashboard-module-title-wrap");
    titleWrap.createEl("span", { text: "\u{1F4D1}", cls: "dashboard-module-icon" });
    titleWrap.createEl("span", { text: "\u6587\u4EF6\u5939\u6392\u5E8F", cls: "dashboard-module-title" });
    const ruleCount = (_b = (_a = this.settings.folderSortRules) == null ? void 0 : _a.length) != null ? _b : 0;
    titleWrap.createEl("span", {
      text: ruleCount > 0 ? `${ruleCount} \u6761\u89C4\u5219` : "\u6309\u6587\u4EF6\u540D",
      cls: "dashboard-module-badge"
    });
    const body = mod.createDiv("dashboard-module-body dashboard-folder-sort-editor");
    body.createEl("h3", { text: "\u5DE6\u4FA7\u6587\u4EF6\u5217\u8868\u6392\u5E8F\u89C4\u5219" });
    body.createDiv({
      text: "\u672A\u914D\u7F6E\u89C4\u5219\u7684\u6587\u4EF6\u5939\u6309\u6587\u4EF6\u540D\u6392\u5E8F\uFF1B\u65B0\u589E\u89C4\u5219\u9ED8\u8BA4\u5012\u5E8F\u3002",
      cls: "dashboard-field-hint"
    });
    const propertyNames = this.getPropertyNames();
    const draftRules = ((_c = this.settings.folderSortRules) != null ? _c : []).map((rule) => ({ ...rule }));
    const rulesEl = body.createDiv("dashboard-folder-sort-rules");
    const renderRules = () => {
      rulesEl.empty();
      if (draftRules.length === 0) {
        rulesEl.createDiv({
          text: "\u6682\u65E0\u89C4\u5219\uFF0C\u6240\u6709\u6587\u4EF6\u5939\u6309\u6587\u4EF6\u540D\u5347\u5E8F\u6392\u5217\u3002",
          cls: "dashboard-empty"
        });
        return;
      }
      draftRules.forEach((rule, index) => {
        const row = rulesEl.createDiv("dashboard-folder-sort-rule-row");
        const folderField = row.createDiv("dashboard-folder-sort-rule-field");
        if (index === 0)
          folderField.createEl("label", { text: "\u6587\u4EF6\u5939\u540D" });
        this.createPathInput(
          folderField,
          rule.folder,
          "\u8F93\u5165\u6587\u4EF6\u5939",
          (value) => {
            rule.folder = value;
          }
        );
        row.createEl("span", { text: "\u2192", cls: "dashboard-folder-sort-arrow" });
        const propertyField = row.createDiv("dashboard-folder-sort-rule-field");
        if (index === 0)
          propertyField.createEl("label", { text: "\u7B14\u8BB0\u5C5E\u6027" });
        const propertySelect = propertyField.createEl("select", {
          cls: "dashboard-folder-sort-property-select"
        });
        propertySelect.createEl("option", { value: "", text: "\u9009\u62E9\u5C5E\u6027" });
        for (const property of propertyNames) {
          propertySelect.createEl("option", { value: property, text: property });
        }
        if (rule.property && !propertyNames.includes(rule.property)) {
          propertySelect.createEl("option", {
            value: rule.property,
            text: `${rule.property}\uFF08\u5F53\u524D\u65E0\u5339\u914D\uFF09`
          });
        }
        propertySelect.value = rule.property;
        propertySelect.addEventListener("change", () => {
          rule.property = propertySelect.value;
          if (normalizeFolderPath(rule.folder) && rule.property) {
            void this.saveRules(draftRules);
          }
        });
        const directionBtn = row.createEl("button", {
          text: rule.direction === "desc" ? "\u5012\u5E8F" : "\u6B63\u5E8F",
          cls: "dashboard-folder-sort-direction",
          attr: { title: "\u5207\u6362\u6392\u5E8F\u65B9\u5411" }
        });
        directionBtn.addEventListener("click", async () => {
          rule.direction = rule.direction === "desc" ? "asc" : "desc";
          directionBtn.textContent = rule.direction === "desc" ? "\u5012\u5E8F" : "\u6B63\u5E8F";
          await this.saveRules(draftRules);
        });
        const removeBtn = row.createEl("button", {
          text: "\xD7",
          cls: "dashboard-folder-sort-remove",
          attr: { "aria-label": "\u5220\u9664\u89C4\u5219", title: "\u5220\u9664\u89C4\u5219" }
        });
        removeBtn.addEventListener("click", async () => {
          draftRules.splice(index, 1);
          renderRules();
          await this.saveRules(draftRules);
        });
      });
    };
    renderRules();
    const addBtn = body.createEl("button", {
      text: "+ \u6DFB\u52A0\u6392\u5E8F\u89C4\u5219",
      cls: "dashboard-folder-sort-add"
    });
    addBtn.addEventListener("click", () => {
      draftRules.push({ folder: "", property: "", direction: "desc" });
      renderRules();
    });
    body.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!body.isConnected || body.contains(document.activeElement))
          return;
        void this.saveRules(draftRules);
      }, 0);
    });
  }
  createPathInput(parent, value, placeholder, onChange) {
    const wrap = parent.createDiv("dashboard-folder-sort-path-field");
    const input = wrap.createEl("input", {
      type: "text",
      value,
      placeholder,
      cls: "dashboard-folder-sort-path-input",
      attr: { autocomplete: "off" }
    });
    input.value = value;
    input.addEventListener("input", () => onChange(input.value));
    const suggest = new FolderSortPathSuggest(this.app, input, () => this.getFolderPaths());
    suggest.onSelect((item) => {
      input.value = item;
      onChange(item);
    });
    input.addEventListener("focus", () => suggest.open());
    input.addEventListener("click", () => suggest.open());
    return input;
  }
  getFolderPaths() {
    return this.app.vault.getAllLoadedFiles().filter((file) => file instanceof import_obsidian27.TFolder && !!file.path).map((folder) => folder.path).sort((a, b) => a.localeCompare(b));
  }
  getPropertyNames() {
    var _a;
    const properties = /* @__PURE__ */ new Set();
    for (const file of this.app.vault.getMarkdownFiles()) {
      const frontmatter = (_a = this.app.metadataCache.getFileCache(file)) == null ? void 0 : _a.frontmatter;
      if (!frontmatter)
        continue;
      for (const key of Object.keys(frontmatter)) {
        if (key !== "position")
          properties.add(key);
      }
    }
    return [...properties].sort((a, b) => a.localeCompare(b));
  }
  async saveRules(rules) {
    var _a;
    const unique = /* @__PURE__ */ new Map();
    for (const rule of rules) {
      const folder = normalizeFolderPath(rule.folder);
      const property = rule.property.trim();
      if (!folder || !property)
        continue;
      unique.set(folder, {
        folder,
        property,
        direction: rule.direction === "asc" ? "asc" : "desc"
      });
    }
    const next = [...unique.values()];
    if (JSON.stringify(next) === JSON.stringify((_a = this.settings.folderSortRules) != null ? _a : []))
      return;
    try {
      await this.onSettingsChange({ ...this.settings, folderSortRules: next });
    } catch (error) {
      new import_obsidian27.Notice(`\u4FDD\u5B58\u6392\u5E8F\u89C4\u5219\u5931\u8D25: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
};
var FolderSortPathSuggest = class extends import_obsidian27.AbstractInputSuggest {
  constructor(app, inputEl, getValues) {
    super(app, inputEl);
    this.getValues = getValues;
    this.limit = 20;
  }
  getSuggestions(query) {
    const normalized = normalizeFolderPath(query).toLowerCase();
    return this.getValues().filter((value) => !normalized || value.toLowerCase().includes(normalized)).sort((a, b) => {
      const aStarts = a.toLowerCase().startsWith(normalized) ? 0 : 1;
      const bStarts = b.toLowerCase().startsWith(normalized) ? 0 : 1;
      return aStarts - bStarts || a.localeCompare(b);
    });
  }
  renderSuggestion(value, el) {
    el.setText(value);
  }
};

// src/ui/DashboardView.ts
var DASHBOARD_VIEW_TYPE = "yy-obsidian-dashboard";
var DashboardView = class extends import_obsidian28.ItemView {
  constructor(leaf, settings, onSettingsChange) {
    super(leaf);
    // Component map by ID (for moduleOrder lookup)
    this.components = {};
    // State
    this.rendering = false;
    this.needsRerender = false;
    this.lastRenderTime = 0;
    this.autoRefreshTimer = null;
    this.visibilityTimer = null;
    this.gitRefreshTimer = null;
    this.AUTO_REFRESH_COOLDOWN = 5 * 60 * 1e3;
    this.VISIBILITY_CHECK_INTERVAL = 30 * 60 * 1e3;
    this.settings = settings;
    this.onSettingsChange = onSettingsChange;
    this.fileService = new FileService(this.app);
    this.logService = new LogService(this.app);
    this.llmService = new LLMService(this.app, settings, settings.tokenUsageDataPath);
    this.heatmapService = new HeatmapService(this.app, settings.heatmapDataPath);
    this.gitService = new GitService(this.app);
    this.remotelySaveService = new RemotelySaveService();
    this.reportService = new ReportService(this.app, settings);
    this.headerComponent = new HeaderComponent(
      this.app,
      settings,
      this.llmService,
      async (s) => {
        await this.onSettingsChange(s);
      },
      () => this.render()
    );
    this.searchComponent = new SearchComponent(this.app, settings);
    this.workspaceBarComponent = new WorkspaceBarComponent(this.app, settings, this.fileService, this.reportService);
    this.fileStatsComponent = new FileStatsComponent(
      this.app,
      settings,
      async (s) => {
        await this.onSettingsChange(s);
      }
    );
    this.heatmapComponent = new HeatmapComponent(
      this.app,
      settings,
      this.heatmapService,
      async (s) => {
        await this.onSettingsChange(s);
      }
    );
    this.llmCommandComponent = new LLMCommandComponent(
      this.app,
      settings,
      this.llmService,
      () => this.headerComponent.refreshTokenBar()
    );
    this.operationLogComponent = new OperationLogComponent(this.app, settings, this.logService);
    this.gitSyncComponent = new GitSyncComponent(
      this.app,
      settings,
      this.gitService,
      async (s) => {
        await this.onSettingsChange(s);
      },
      () => this.gitSyncComponent.setupAutoPush()
    );
    this.remotelySaveComponent = new RemotelySaveComponent(this.app, settings);
    this.taskQuickAddComponent = new TaskQuickAddComponent(
      this.app,
      settings,
      async (s) => {
        await this.onSettingsChange(s);
      }
    );
    this.pluginManageComponent = new PluginManageComponent(this.app, settings);
    this.voiceTranscriptionComponent = new VoiceTranscriptionComponent(
      this.app,
      settings,
      async (s) => {
        await this.onSettingsChange(s);
      }
    );
    this.largeFilesComponent = new LargeFilesComponent(
      this.app,
      settings,
      async (s) => {
        await this.onSettingsChange(s);
      }
    );
    this.folderTemplatesComponent = new FolderTemplatesComponent(
      this.app,
      settings,
      async (s) => {
        await this.onSettingsChange(s);
      }
    );
    this.folderSortComponent = new FolderSortComponent(
      this.app,
      settings,
      async (s) => {
        await this.onSettingsChange(s);
      }
    );
    this.components = {
      "header": this.headerComponent,
      "search": this.searchComponent,
      "workspace-bar": this.workspaceBarComponent,
      "file-stats": this.fileStatsComponent,
      "heatmap": this.heatmapComponent,
      "llm-command": this.llmCommandComponent,
      "operation-log": this.operationLogComponent,
      "git-sync": this.gitSyncComponent,
      "remotely-save": this.remotelySaveComponent,
      "task-quickadd": this.taskQuickAddComponent,
      "plugin-manage": this.pluginManageComponent,
      "voice-transcription": this.voiceTranscriptionComponent,
      "large-files": this.largeFilesComponent,
      "folder-templates": this.folderTemplatesComponent,
      "folder-sort": this.folderSortComponent
    };
  }
  getViewType() {
    return DASHBOARD_VIEW_TYPE;
  }
  getDisplayText() {
    return this.settings.dashboardTitle || "Dashboard";
  }
  getIcon() {
    return "layout-dashboard";
  }
  updateSettings(settings) {
    this.settings = settings;
    this.llmService.updateSettings(settings);
    this.reportService.updateSettings(settings);
    for (const comp of Object.values(this.components)) {
      comp.updateSettings(settings);
    }
    this.updateTabTitle();
    this.render();
  }
  updateTabTitle() {
    var _a;
    const title = this.settings.dashboardTitle || "Dashboard";
    const viewHeaderTitle = this.containerEl.querySelector(".view-header-title");
    if (viewHeaderTitle)
      viewHeaderTitle.textContent = title;
    const leafAny = this.leaf;
    const tabTitleEl = (_a = leafAny.tabHeaderEl) == null ? void 0 : _a.querySelector(".workspace-tab-header-inner-title");
    if (tabTitleEl) {
      tabTitleEl.textContent = title;
      return;
    }
    const leafContent = this.containerEl.closest(".workspace-leaf");
    if (!leafContent)
      return;
    const workspaceTabs = leafContent.closest(".workspace-tabs");
    if (!workspaceTabs)
      return;
    const tabContainer = workspaceTabs.querySelector(":scope > .workspace-tab-container");
    const leaves = tabContainer ? Array.from(tabContainer.querySelectorAll(":scope > .workspace-leaf")) : [];
    const leafIndex = leaves.indexOf(leafContent);
    if (leafIndex < 0)
      return;
    const headerInner = workspaceTabs.querySelector(
      ":scope > .workspace-tab-header-container > .workspace-tab-header-container-inner"
    );
    const tabHeaders = headerInner ? Array.from(headerInner.querySelectorAll(":scope > .workspace-tab-header")) : [];
    const targetHeader = tabHeaders[leafIndex];
    if (targetHeader) {
      const innerTitle = targetHeader.querySelector(".workspace-tab-header-inner-title");
      if (innerTitle)
        innerTitle.textContent = title;
    }
  }
  async onOpen() {
    this.heatmapService.startTracking();
    this.onVaultChange = () => {
      if (this.autoRefreshTimer)
        clearTimeout(this.autoRefreshTimer);
      this.autoRefreshTimer = setTimeout(() => {
        this.fileStatsComponent.refreshExternal();
      }, 800);
      if (this.settings.gitEnabled) {
        if (this.gitRefreshTimer)
          clearTimeout(this.gitRefreshTimer);
        this.gitRefreshTimer = setTimeout(() => {
          this.gitSyncComponent.update();
        }, 3e3);
      }
      this.gitSyncComponent.triggerAutoPushDebounce();
    };
    this.app.vault.on("modify", this.onVaultChange);
    this.app.vault.on("create", this.onVaultChange);
    this.app.vault.on("delete", this.onVaultChange);
    this.app.vault.on("rename", this.onVaultChange);
    this.gitSyncComponent.setupAutoPush();
    this.gitSyncComponent.startPolling();
    this.onActiveLeafChange = (leaf) => {
      if (leaf.view === this) {
        this.gitSyncComponent.startPolling();
        const elapsed = Date.now() - this.lastRenderTime;
        if (elapsed > this.AUTO_REFRESH_COOLDOWN) {
          this.render();
        }
      } else {
        this.gitSyncComponent.stopPolling();
      }
    };
    this.app.workspace.on("active-leaf-change", this.onActiveLeafChange);
    this.visibilityTimer = setInterval(() => {
      var _a;
      if (((_a = this.app.workspace.activeLeaf) == null ? void 0 : _a.view) === this) {
        const elapsed = Date.now() - this.lastRenderTime;
        if (elapsed > this.VISIBILITY_CHECK_INTERVAL) {
          this.render();
        }
      }
    }, this.VISIBILITY_CHECK_INTERVAL);
    await this.render();
  }
  async onClose() {
    this.heatmapService.stopTracking();
    if (this.onVaultChange) {
      this.app.vault.off("modify", this.onVaultChange);
      this.app.vault.off("create", this.onVaultChange);
      this.app.vault.off("delete", this.onVaultChange);
      this.app.vault.off("rename", this.onVaultChange);
    }
    if (this.onActiveLeafChange) {
      this.app.workspace.off("active-leaf-change", this.onActiveLeafChange);
    }
    if (this.autoRefreshTimer)
      clearTimeout(this.autoRefreshTimer);
    if (this.gitRefreshTimer)
      clearTimeout(this.gitRefreshTimer);
    if (this.visibilityTimer)
      clearInterval(this.visibilityTimer);
    document.body.querySelectorAll(".dashboard-heatmap-tip, .dashboard-popover").forEach((el) => el.remove());
    for (const comp of Object.values(this.components)) {
      comp.destroy();
    }
  }
  async render() {
    var _a;
    if (this.rendering) {
      this.needsRerender = true;
      return;
    }
    this.rendering = true;
    this.needsRerender = false;
    try {
      document.body.querySelectorAll(".dashboard-heatmap-tip, .dashboard-popover").forEach((el) => el.remove());
      this.lastRenderTime = Date.now();
      const container = this.containerEl.children[1];
      const oldScroll = container.querySelector(".dashboard-scroll");
      const scrollTop = (_a = oldScroll == null ? void 0 : oldScroll.scrollTop) != null ? _a : 0;
      const containerScrollTop = container.scrollTop;
      const offscreen = document.createElement("div");
      offscreen.addClass("dashboard-root");
      const order = this.settings.moduleOrder || [];
      const visibility = this.settings.moduleVisibility || {};
      const deviceVisibility = this.settings.moduleDeviceVisibility || {};
      const isPhone = import_obsidian28.Platform.isPhone;
      const visibleOrder = [];
      const moduleWraps = [];
      for (const moduleId of order) {
        if (visibility[moduleId] === false)
          continue;
        const device = deviceVisibility[moduleId] || "both";
        if (device === "desktop" && isPhone)
          continue;
        if (device === "mobile" && !isPhone)
          continue;
        const comp = this.components[moduleId];
        if (!comp)
          continue;
        visibleOrder.push(moduleId);
        moduleWraps.push({ id: moduleId, wrap: document.createElement("div"), comp });
      }
      const headerWrap = document.createElement("div");
      const searchWrap = document.createElement("div");
      const workspaceWrap = document.createElement("div");
      await Promise.all([
        this.headerComponent.render(headerWrap),
        this.searchComponent.render(searchWrap),
        this.workspaceBarComponent.render(workspaceWrap),
        ...moduleWraps.map(({ wrap, comp }) => comp.render(wrap))
      ]);
      offscreen.appendChild(headerWrap.firstElementChild);
      offscreen.appendChild(searchWrap.firstElementChild);
      offscreen.appendChild(workspaceWrap.firstElementChild);
      const scroll = offscreen.createDiv("dashboard-scroll");
      moduleWraps.forEach(({ wrap }) => {
        scroll.appendChild(wrap.firstElementChild);
      });
      const moduleEls = scroll.querySelectorAll(".dashboard-module");
      moduleEls.forEach((modEl, index) => {
        const moduleId = visibleOrder[index];
        if (!moduleId)
          return;
        modEl.setAttribute("data-module-id", moduleId);
        const header = modEl.querySelector(".dashboard-module-header");
        if (!header)
          return;
        if (isModuleCollapsed(moduleId)) {
          modEl.classList.add("dashboard-module-collapsed");
        }
        const toggle = document.createElement("span");
        toggle.className = "dashboard-module-collapse-toggle";
        toggle.innerHTML = "\u25BE";
        toggle.setAttribute("title", "\u6298\u53E0/\u5C55\u5F00");
        const handle = document.createElement("span");
        handle.className = "dashboard-module-drag-handle";
        handle.innerHTML = "\u22EE\u22EE";
        handle.setAttribute("draggable", "true");
        handle.setAttribute("title", "\u62D6\u62FD\u6392\u5E8F");
        header.prepend(toggle);
        header.prepend(handle);
      });
      scroll.addEventListener("click", (e) => {
        const toggle = e.target.closest(".dashboard-module-collapse-toggle");
        const handle = e.target.closest(".dashboard-module-drag-handle");
        const header = e.target.closest(".dashboard-module-header");
        if (!header)
          return;
        const modEl = header.closest(".dashboard-module");
        const moduleId = modEl == null ? void 0 : modEl.getAttribute("data-module-id");
        if (!moduleId)
          return;
        if (handle)
          return;
        if (toggle) {
          e.stopPropagation();
          const collapsed2 = modEl.classList.toggle("dashboard-module-collapsed");
          setModuleCollapsed(moduleId, collapsed2);
          return;
        }
        const target = e.target;
        if (target.closest("button") || target.closest("a") || target.closest("input") || target.closest("select")) {
          return;
        }
        const collapsed = modEl.classList.toggle("dashboard-module-collapsed");
        setModuleCollapsed(moduleId, collapsed);
      });
      scroll.addEventListener("dragstart", (e) => {
        const handle = e.target.closest(".dashboard-module-drag-handle");
        if (!handle)
          return;
        const modEl = handle.closest(".dashboard-module");
        const moduleId = modEl == null ? void 0 : modEl.getAttribute("data-module-id");
        if (!moduleId)
          return;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", moduleId);
        modEl.classList.add("dragging");
      });
      scroll.addEventListener("dragend", () => {
        scroll.querySelectorAll(".dashboard-module.dragging").forEach((el) => el.classList.remove("dragging"));
        scroll.querySelectorAll(".dashboard-module.drag-over").forEach((el) => el.classList.remove("drag-over"));
      });
      scroll.addEventListener("dragover", (e) => {
        const modEl = e.target.closest(".dashboard-module");
        if (!modEl)
          return;
        const dragging = scroll.querySelector(".dashboard-module.dragging");
        if (!dragging || dragging === modEl)
          return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        modEl.classList.add("drag-over");
      });
      scroll.addEventListener("dragleave", (e) => {
        const modEl = e.target.closest(".dashboard-module");
        if (!modEl)
          return;
        if (!modEl.contains(e.relatedTarget)) {
          modEl.classList.remove("drag-over");
        }
      });
      scroll.addEventListener("drop", async (e) => {
        const modEl = e.target.closest(".dashboard-module");
        if (!modEl)
          return;
        const moduleId = modEl.getAttribute("data-module-id");
        const fromId = e.dataTransfer.getData("text/plain");
        if (!fromId || !moduleId || fromId === moduleId)
          return;
        e.preventDefault();
        modEl.classList.remove("drag-over");
        const newOrder = [...this.settings.moduleOrder];
        const fromIdx = newOrder.indexOf(fromId);
        const toIdx = newOrder.indexOf(moduleId);
        if (fromIdx === -1 || toIdx === -1)
          return;
        newOrder.splice(fromIdx, 1);
        newOrder.splice(toIdx, 0, fromId);
        this.settings.moduleOrder = newOrder;
        await this.onSettingsChange(this.settings);
      });
      container.replaceChildren(offscreen);
      container.scrollTop = containerScrollTop;
      scroll.scrollTop = scrollTop;
    } finally {
      this.rendering = false;
      if (this.needsRerender) {
        this.needsRerender = false;
        await this.render();
      }
    }
  }
};

// src/modules/llm-command/settings.ts
var import_obsidian29 = require("obsidian");
function addExampleHint(setting, example) {
  const input = setting.controlEl.querySelector("input");
  if (!input)
    return;
  const hint = createSpan({ cls: "dashboard-example-hint", text: "\u{1F4CB}", attr: { "data-tooltip": example } });
  hint.addEventListener("click", () => {
    input.value = example;
    input.dispatchEvent(new Event("input"));
  });
  setting.controlEl.appendChild(hint);
}
function renderLLMSettings(containerEl, ctx) {
  containerEl.createEl("h3", { text: "\u6A21\u578B\u914D\u7F6E" });
  const s1 = new import_obsidian29.Setting(containerEl).setName("API Base URL").setDesc("OpenAI Compatible \u63A5\u53E3\u5730\u5740").addText(
    (text) => text.setPlaceholder("https://api.openai.com/v1").setValue(ctx.settings.apiBaseUrl).onChange(async (value) => {
      ctx.settings.apiBaseUrl = value;
      await ctx.saveSettings();
    })
  );
  addExampleHint(s1, "https://api.openai.com/v1");
  new import_obsidian29.Setting(containerEl).setName("API Key").setDesc("\u4F60\u7684 API \u5BC6\u94A5\u3002\u26A0 \u660E\u6587\u4FDD\u5B58\u5728 data.json\uFF0C\u82E5\u542F\u7528 Git \u540C\u6B65\u8BF7\u786E\u8BA4\u5DF2\u5FFD\u7565\u8BE5\u6587\u4EF6").addText((text) => {
    text.setPlaceholder("sk-...").setValue(ctx.settings.apiKey).onChange(async (value) => {
      ctx.settings.apiKey = value;
      await ctx.saveSettings();
    });
    text.inputEl.type = "password";
  });
  const s2 = new import_obsidian29.Setting(containerEl).setName("\u6A21\u578B\u540D\u79F0").addText(
    (text) => text.setPlaceholder("gpt-4o").setValue(ctx.settings.modelName).onChange(async (value) => {
      ctx.settings.modelName = value;
      await ctx.saveSettings();
    })
  );
  addExampleHint(s2, "gpt-4o");
  new import_obsidian29.Setting(containerEl).setName("Temperature").addSlider(
    (slider) => slider.setLimits(0, 2, 0.1).setValue(ctx.settings.temperature).setDynamicTooltip().onChange(async (value) => {
      ctx.settings.temperature = value;
      await ctx.saveSettings();
    })
  );
  new import_obsidian29.Setting(containerEl).setName("Max Tokens").addText(
    (text) => text.setValue(String(ctx.settings.maxTokens)).onChange(async (value) => {
      const n = parseInt(value);
      if (!isNaN(n)) {
        ctx.settings.maxTokens = n;
        await ctx.saveSettings();
      }
    })
  );
  new import_obsidian29.Setting(containerEl).setName("\u7528\u91CF\u63A5\u53E3\u5730\u5740").setDesc("\u9009\u586B\u3002\u586B\u5199\u540E\u4F18\u5148\u4F7F\u7528\u63A5\u53E3\u6570\u636E\uFF0C\u5426\u5219\u7528\u672C\u5730\u7EDF\u8BA1").addText(
    (text) => text.setPlaceholder("https://...").setValue(ctx.settings.tokenUsageApiUrl).onChange(async (value) => {
      ctx.settings.tokenUsageApiUrl = value;
      await ctx.saveSettings();
    })
  );
  const s3 = new import_obsidian29.Setting(containerEl).setName("\u4F59\u989D\u63A5\u53E3\u5730\u5740").setDesc("\u9009\u586B\u3002\u5982 DeepSeek: https://api.deepseek.com/user/balance").addText(
    (text) => text.setPlaceholder("https://...").setValue(ctx.settings.tokenBalanceApiUrl).onChange(async (value) => {
      ctx.settings.tokenBalanceApiUrl = value;
      await ctx.saveSettings();
    })
  );
  addExampleHint(s3, "https://api.deepseek.com/user/balance");
}

// src/modules/file-stats/settings.ts
var import_obsidian30 = require("obsidian");
function renderFileStatsSettings(containerEl, ctx) {
  containerEl.createEl("h3", { text: "\u6587\u4EF6\u7EDF\u8BA1" });
  new import_obsidian30.Setting(containerEl).setName("\u7EDF\u8BA1\u6587\u4EF6\u5939").setDesc("\u9017\u53F7\u5206\u9694\u7684\u6587\u4EF6\u5939\u8DEF\u5F84\u5217\u8868\uFF0C\u5982 raw, wiki, raw/\u5B50\u76EE\u5F55").addText(
    (text) => text.setValue(ctx.settings.trackedFolders.join(", ")).onChange(async (value) => {
      ctx.settings.trackedFolders = value.split(",").map((s) => s.trim()).filter(Boolean);
      await ctx.saveSettings();
    })
  );
}

// src/modules/heatmap/settings.ts
var import_obsidian31 = require("obsidian");
var reportLabels = {
  daily: "\u65E5\u62A5",
  weekly: "\u5468\u62A5",
  monthly: "\u6708\u62A5",
  quarterly: "\u5B63\u62A5",
  yearly: "\u5E74\u62A5"
};
function renderReportSettings(containerEl, ctx) {
  containerEl.createEl("h3", { text: "\u62A5\u8868\u914D\u7F6E" });
  for (const type of Object.keys(reportLabels)) {
    const cfg = ctx.settings.reportConfigs[type];
    containerEl.createEl("h4", { text: reportLabels[type] });
    new import_obsidian31.Setting(containerEl).setName("\u542F\u7528").addToggle(
      (toggle) => toggle.setValue(cfg.enabled).onChange(async (value) => {
        cfg.enabled = value;
        await ctx.saveSettings();
      })
    );
    new import_obsidian31.Setting(containerEl).setName("\u65B0\u5EFA\u65F6\u5F39\u7A97\u786E\u8BA4").setDesc("\u70B9\u51FB\u6CA1\u6709\u5BF9\u5E94\u62A5\u544A\u7684\u65E5\u671F\u65F6\uFF0C\u662F\u5426\u5148\u5F39\u7A97\u786E\u8BA4\u518D\u65B0\u5EFA").addToggle(
      (toggle) => toggle.setValue(cfg.confirmBeforeCreate).onChange(async (value) => {
        cfg.confirmBeforeCreate = value;
        await ctx.saveSettings();
      })
    );
    new import_obsidian31.Setting(containerEl).setName("\u5B58\u653E\u76EE\u5F55").setDesc("\u6587\u4EF6\u5B58\u50A8\u7684\u6839\u76EE\u5F55").addText(
      (text) => text.setValue(cfg.directory).onChange(async (value) => {
        cfg.directory = value.trim();
        await ctx.saveSettings();
      })
    );
    new import_obsidian31.Setting(containerEl).setName("\u6587\u4EF6\u8DEF\u5F84\u683C\u5F0F").setDesc("\u652F\u6301 YYYY/YY/MM/M/DD/D \u7B49 moment.js \u683C\u5F0F\u4EE4\u724C\u3002\u5982 YYYY/MM/YYYY-MM-DD").addText(
      (text) => text.setValue(cfg.filenameFormat).onChange(async (value) => {
        cfg.filenameFormat = value.trim();
        await ctx.saveSettings();
      })
    );
    new import_obsidian31.Setting(containerEl).setName("\u6A21\u677F\u8DEF\u5F84").setDesc("vault \u4E2D\u7684\u6A21\u677F\u6587\u4EF6\u8DEF\u5F84\uFF08\u4E0D\u542B .md \u540E\u7F00\uFF09\uFF0C\u7559\u7A7A\u5219\u4E0D\u4F7F\u7528\u6A21\u677F").addText(
      (text) => text.setValue(cfg.templatePath).onChange(async (value) => {
        cfg.templatePath = value.trim();
        await ctx.saveSettings();
      })
    );
  }
}

// src/modules/git-sync/settings.ts
var import_obsidian32 = require("obsidian");
function addExampleHint2(setting, example) {
  const input = setting.controlEl.querySelector("input");
  if (!input)
    return;
  const hint = createSpan({ cls: "dashboard-example-hint", text: "\u{1F4CB}", attr: { "data-tooltip": example } });
  hint.addEventListener("click", () => {
    input.value = example;
    input.dispatchEvent(new Event("input"));
  });
  setting.controlEl.appendChild(hint);
}
function addCommitPreview(setting) {
  const input = setting.controlEl.querySelector("input");
  if (!input)
    return;
  const preview = createSpan({ cls: "dashboard-format-preview" });
  const updatePreview = () => {
    const now = /* @__PURE__ */ new Date();
    const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const time = now.toTimeString().slice(0, 8);
    const val = input.value || input.placeholder;
    const example = val.replace(/\{\{date\}\}/g, date).replace(/\{\{time\}\}/g, time);
    preview.textContent = `\u793A\u4F8B: ${example}`;
  };
  updatePreview();
  input.addEventListener("input", updatePreview);
  setting.descEl.appendChild(preview);
}
function renderGitSettings(containerEl, ctx) {
  containerEl.createEl("h3", { text: "Git \u540C\u6B65 (GitHub)" });
  new import_obsidian32.Setting(containerEl).setName("\u542F\u7528 Git \u540C\u6B65").setDesc("\u5F00\u542F\u540E\u53EF\u5728 Dashboard \u4E2D\u8FDB\u884C Push/Pull \u64CD\u4F5C").addToggle(
    (toggle) => toggle.setValue(ctx.settings.gitEnabled).onChange(async (value) => {
      ctx.settings.gitEnabled = value;
      await ctx.saveSettings();
    })
  );
  const s1 = new import_obsidian32.Setting(containerEl).setName("\u4ED3\u5E93\u5730\u5740").setDesc("GitHub \u4ED3\u5E93 HTTPS \u5730\u5740\uFF0C\u5982 https://github.com/username/repo.git").addText(
    (text) => text.setPlaceholder("https://github.com/username/repo.git").setValue(ctx.settings.gitRemoteURL).onChange(async (value) => {
      ctx.settings.gitRemoteURL = value.trim();
      await ctx.saveSettings();
    })
  );
  addExampleHint2(s1, "https://github.com/username/repo.git");
  const s2 = new import_obsidian32.Setting(containerEl).setName("\u8FDC\u7A0B\u540D\u79F0").setDesc("Git remote \u540D\u79F0\uFF0C\u9ED8\u8BA4 origin").addText(
    (text) => text.setPlaceholder("origin").setValue(ctx.settings.gitRemoteName).onChange(async (value) => {
      ctx.settings.gitRemoteName = value.trim() || "origin";
      await ctx.saveSettings();
    })
  );
  addExampleHint2(s2, "origin");
  const s3 = new import_obsidian32.Setting(containerEl).setName("\u5206\u652F\u540D").setDesc("\u9ED8\u8BA4\u5206\u652F\u540D\uFF0C\u5982 main \u6216 master").addText(
    (text) => text.setPlaceholder("main").setValue(ctx.settings.gitBranchName).onChange(async (value) => {
      ctx.settings.gitBranchName = value.trim() || "main";
      await ctx.saveSettings();
    })
  );
  addExampleHint2(s3, "main");
  const s4 = new import_obsidian32.Setting(containerEl).setName("GitHub \u7528\u6237\u540D").setDesc("GitHub \u767B\u5F55\u7528\u6237\u540D\u6216\u90AE\u7BB1").addText(
    (text) => text.setPlaceholder("your-username").setValue(ctx.settings.gitUsername).onChange(async (value) => {
      ctx.settings.gitUsername = value.trim();
      await ctx.saveSettings();
    })
  );
  addExampleHint2(s4, "your-username");
  new import_obsidian32.Setting(containerEl).setName("GitHub Token").setDesc("GitHub \u79C1\u4EBA\u4EE4\u724C\uFF08https://github.com/settings/tokens\uFF09\u3002\u26A0 \u660E\u6587\u4FDD\u5B58\u5728 data.json\uFF0C\u8BF7\u52A1\u5FC5\u5C06\u8BE5\u6587\u4EF6\u52A0\u5165 .gitignore").addText((text) => {
    text.setPlaceholder("your-token").setValue(ctx.settings.gitPassword).onChange(async (value) => {
      ctx.settings.gitPassword = value.trim();
      await ctx.saveSettings();
    });
    text.inputEl.type = "password";
  });
  new import_obsidian32.Setting(containerEl).setName("\u81EA\u52A8 Push").setDesc("\u5F00\u542F\u540E\u6309\u8BBE\u5B9A\u7684\u65F6\u95F4\u95F4\u9694\u81EA\u52A8 push").addToggle(
    (toggle) => toggle.setValue(ctx.settings.gitAutoPushEnabled).onChange(async (value) => {
      ctx.settings.gitAutoPushEnabled = value;
      await ctx.saveSettings();
    })
  );
  const s5 = new import_obsidian32.Setting(containerEl).setName("\u81EA\u52A8 Push \u95F4\u9694\uFF08\u5206\u949F\uFF09").setDesc("\u8BBE\u4E3A 0 \u8868\u793A\u6BCF\u6B21 vault \u53D8\u66F4\u540E\u81EA\u52A8 push").addText(
    (text) => text.setPlaceholder("30").setValue(String(ctx.settings.gitAutoPushInterval)).onChange(async (value) => {
      const n = parseInt(value);
      if (!isNaN(n) && n >= 0) {
        ctx.settings.gitAutoPushInterval = n;
        await ctx.saveSettings();
      }
    })
  );
  addExampleHint2(s5, "30");
  const sPoll = new import_obsidian32.Setting(containerEl).setName("Git \u72B6\u6001\u5237\u65B0\u95F4\u9694\uFF08\u79D2\uFF09").setDesc("Dashboard \u4E2D Git \u6A21\u5757\u81EA\u52A8\u5237\u65B0 status \u7684\u95F4\u9694\u3002\u8BBE\u4E3A 0 \u8868\u793A\u4E0D\u8F6E\u8BE2\uFF08\u4ECD\u4F1A\u5728 vault \u53D8\u66F4\u65F6\u5237\u65B0\uFF09").addText(
    (text) => text.setPlaceholder("30").setValue(String(ctx.settings.gitPollInterval)).onChange(async (value) => {
      const n = parseInt(value);
      if (!isNaN(n) && n >= 0) {
        ctx.settings.gitPollInterval = n;
        await ctx.saveSettings();
      }
    })
  );
  addExampleHint2(sPoll, "30");
  const sTimeout = new import_obsidian32.Setting(containerEl).setName("Push/Pull \u8D85\u65F6\uFF08\u5206\u949F\uFF09").setDesc("\u7F51\u7EDC\u4F20\u8F93\u8D85\u65F6\u65F6\u95F4\u3002\u8BBE\u4E3A 0 \u8868\u793A\u4E0D\u9650\u65F6\uFF1B\u5927\u4ED3\u5E93\u9996\u6B21\u63A8\u9001\u5EFA\u8BAE\u8BBE 10 \u6216\u66F4\u5927").addText(
    (text) => text.setPlaceholder("5").setValue(String(ctx.settings.gitPushTimeout)).onChange(async (value) => {
      const n = parseInt(value);
      if (!isNaN(n) && n >= 0) {
        ctx.settings.gitPushTimeout = n;
        await ctx.saveSettings();
      }
    })
  );
  addExampleHint2(sTimeout, "5");
  const s6 = new import_obsidian32.Setting(containerEl).setName("Commit \u6D88\u606F\u6A21\u677F").setDesc("\u652F\u6301 {{date}} \u548C {{time}} \u5360\u4F4D\u7B26").addText(
    (text) => text.setPlaceholder("auto: {{date}} {{time}}").setValue(ctx.settings.gitCommitTemplate).onChange(async (value) => {
      ctx.settings.gitCommitTemplate = value.trim();
      await ctx.saveSettings();
    })
  );
  addExampleHint2(s6, "auto: {{date}} {{time}}");
  addCommitPreview(s6);
}

// src/modules/folder-templates/FolderTemplateService.ts
var import_obsidian33 = require("obsidian");
var FolderTemplateService = class {
  constructor(app, getSettings) {
    this.app = app;
    this.getSettings = getSettings;
    this.processing = /* @__PURE__ */ new Set();
  }
  async handleCreate(file) {
    var _a, _b, _c;
    const settings = this.getSettings();
    if (!settings.folderTemplatesEnabled || !(file instanceof import_obsidian33.TFile) || file.extension !== "md") {
      return;
    }
    const reportDirectories = Object.values(settings.reportConfigs).map((config) => config.directory);
    if (isReportDirectoryPath(file.path, reportDirectories) || this.processing.has(file.path)) {
      return;
    }
    const rule = findFolderTemplateRule((_b = (_a = file.parent) == null ? void 0 : _a.path) != null ? _b : "", (_c = settings.folderTemplateRules) != null ? _c : []);
    const configuredPath = rule ? rule.templatePath : settings.folderTemplateDefaultPath;
    if (!normalizeVaultPath(configuredPath))
      return;
    const templatePath = normalizeVaultPath(configuredPath).replace(/\.md$/i, "") + ".md";
    const template = this.app.vault.getAbstractFileByPath(templatePath);
    if (!(template instanceof import_obsidian33.TFile)) {
      new import_obsidian33.Notice(`\u6587\u4EF6\u5939\u6A21\u677F\u4E0D\u5B58\u5728: ${templatePath}`);
      return;
    }
    this.processing.add(file.path);
    try {
      const templateContent = await this.app.vault.read(template);
      const content = renderFolderTemplate(templateContent, file.basename);
      await this.app.vault.process(file, (current) => current.trim() ? current : content);
    } catch (error) {
      if (this.app.vault.getAbstractFileByPath(file.path) instanceof import_obsidian33.TFile) {
        new import_obsidian33.Notice(`\u5E94\u7528\u6587\u4EF6\u5939\u6A21\u677F\u5931\u8D25: ${error instanceof Error ? error.message : String(error)}`);
      }
    } finally {
      this.processing.delete(file.path);
    }
  }
  async handleRename(file, oldPath) {
    const settings = this.getSettings();
    if (!settings.folderTemplatesEnabled || !(file instanceof import_obsidian33.TFile) || file.extension !== "md") {
      return;
    }
    const reportDirectories = Object.values(settings.reportConfigs).map((config) => config.directory);
    if (isReportDirectoryPath(file.path, reportDirectories) || isReportDirectoryPath(oldPath, reportDirectories)) {
      return;
    }
    const oldTitle = oldPath.split("/").pop().replace(/\.md$/i, "");
    if (!oldTitle || oldTitle === file.basename)
      return;
    this.processing.add(file.path);
    try {
      await this.app.vault.process(
        file,
        (current) => replaceFrontmatterTitle(current, oldTitle, file.basename)
      );
    } catch (error) {
      if (this.app.vault.getAbstractFileByPath(file.path) instanceof import_obsidian33.TFile) {
        new import_obsidian33.Notice(`\u540C\u6B65\u91CD\u547D\u540D\u6807\u9898\u5931\u8D25: ${error instanceof Error ? error.message : String(error)}`);
      }
    } finally {
      this.processing.delete(file.path);
    }
  }
  async handleModify(file) {
    const settings = this.getSettings();
    if (!settings.folderTemplatesEnabled || !(file instanceof import_obsidian33.TFile) || file.extension !== "md") {
      return;
    }
    const reportDirectories = Object.values(settings.reportConfigs).map((config) => config.directory);
    if (isReportDirectoryPath(file.path, reportDirectories) || this.processing.has(file.path)) {
      return;
    }
    try {
      const current = await this.app.vault.read(file);
      const next = updateFrontmatterUpdated(current);
      if (next === current || !(this.app.vault.getAbstractFileByPath(file.path) instanceof import_obsidian33.TFile)) {
        return;
      }
      this.processing.add(file.path);
      try {
        await this.app.vault.process(file, (content) => updateFrontmatterUpdated(content));
      } finally {
        this.processing.delete(file.path);
      }
    } catch (error) {
      if (this.app.vault.getAbstractFileByPath(file.path) instanceof import_obsidian33.TFile) {
        new import_obsidian33.Notice(`\u66F4\u65B0\u4FEE\u6539\u65F6\u95F4\u5931\u8D25: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }
};

// src/modules/folder-sort/FileExplorerSortService.ts
var import_obsidian34 = require("obsidian");
var FileExplorerSortService = class {
  constructor(app, getSettings) {
    this.app = app;
    this.getSettings = getSettings;
    this.observer = null;
    this.sortTimer = null;
  }
  start() {
    if (this.observer || !document.body)
      return;
    this.observer = new MutationObserver((mutations) => {
      if (mutations.some((mutation) => this.touchesFileExplorer(mutation))) {
        this.scheduleSort();
      }
    });
    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "data-path"]
    });
    this.scheduleSort();
  }
  stop() {
    var _a;
    (_a = this.observer) == null ? void 0 : _a.disconnect();
    this.observer = null;
    if (this.sortTimer)
      clearTimeout(this.sortTimer);
    this.sortTimer = null;
  }
  scheduleSort() {
    if (this.sortTimer)
      clearTimeout(this.sortTimer);
    this.sortTimer = setTimeout(() => {
      this.sortTimer = null;
      this.sortFileExplorer();
    }, 60);
  }
  touchesFileExplorer(mutation) {
    const target = mutation.target instanceof Element ? mutation.target : null;
    if (target == null ? void 0 : target.closest(".nav-files-container"))
      return true;
    return Array.from(mutation.addedNodes).some(
      (node) => node instanceof Element && (node.matches(".nav-files-container") || !!node.querySelector(".nav-files-container"))
    );
  }
  sortFileExplorer() {
    var _a;
    const rules = (_a = this.getSettings().folderSortRules) != null ? _a : [];
    document.querySelectorAll(".nav-files-container").forEach((container) => {
      container.querySelectorAll(".nav-folder").forEach((folderEl) => {
        var _a2, _b, _c;
        const childrenEl = folderEl.querySelector(":scope > .nav-folder-children");
        if (!childrenEl)
          return;
        const folderPath = folderEl.classList.contains("mod-root") ? "" : normalizeFolderPath(
          (_b = (_a2 = folderEl.querySelector(":scope > .nav-folder-title")) == null ? void 0 : _a2.dataset.path) != null ? _b : ""
        );
        const rule = findFolderSortRule(folderPath, rules);
        const children = Array.from(childrenEl.children);
        const fileSlots = [];
        const entries = children.flatMap((child, index) => {
          var _a3, _b2, _c2, _d, _e;
          if (!child.classList.contains("nav-file"))
            return [];
          const path = (_a3 = child.querySelector(".nav-file-title")) == null ? void 0 : _a3.dataset.path;
          if (!path)
            return [];
          const file = this.app.vault.getAbstractFileByPath(path);
          const isNote = file instanceof import_obsidian34.TFile;
          fileSlots.push(index);
          return [{
            path,
            name: isNote && file.extension === "md" ? file.basename : (_c2 = (_b2 = file == null ? void 0 : file.name) != null ? _b2 : path.split("/").pop()) != null ? _c2 : path,
            value: isNote && rule ? (_e = (_d = this.app.metadataCache.getFileCache(file)) == null ? void 0 : _d.frontmatter) == null ? void 0 : _e[rule.property] : null
          }];
        });
        if (entries.length < 2)
          return;
        const sorted = rule ? sortByProperty(entries, rule.direction) : sortByFileName(entries);
        const desired = [...children];
        const nodesByPath = new Map(
          fileSlots.map((slot) => {
            var _a3;
            const node = children[slot];
            const path = (_a3 = node.querySelector(".nav-file-title")) == null ? void 0 : _a3.dataset.path;
            return [path != null ? path : "", node];
          })
        );
        fileSlots.forEach((slot, index) => {
          const entry = sorted[index];
          const node = nodesByPath.get(entry.path);
          if (node)
            desired[slot] = node;
        });
        if (desired.every((node, index) => node === children[index]))
          return;
        const scrollEl = childrenEl.closest(".nav-files-container");
        const scrollTop = (_c = scrollEl == null ? void 0 : scrollEl.scrollTop) != null ? _c : 0;
        desired.forEach((node) => childrenEl.appendChild(node));
        if (scrollEl)
          scrollEl.scrollTop = scrollTop;
      });
    });
  }
};

// src/main.ts
var LLMWikiDashboardPlugin = class extends import_obsidian35.Plugin {
  async onload() {
    await this.loadSettings();
    this.folderTemplateService = new FolderTemplateService(this.app, () => this.settings);
    this.fileExplorerSortService = new FileExplorerSortService(this.app, () => this.settings);
    this.registerView(
      DASHBOARD_VIEW_TYPE,
      (leaf) => new DashboardView(leaf, this.settings, this.saveSettings.bind(this))
    );
    this.addRibbonIcon("layout-dashboard", "\u6253\u5F00 Dashboard", () => {
      this.activateView();
    });
    this.addCommand({
      id: "open-dashboard",
      name: "\u6253\u5F00 Dashboard",
      callback: () => this.activateView()
    });
    this.addSettingTab(new DashboardSettingTab(this.app, this));
    this.app.workspace.onLayoutReady(() => {
      this.fileExplorerSortService.start();
      this.registerEvent(this.app.vault.on("create", (file) => {
        void this.folderTemplateService.handleCreate(file);
        this.fileExplorerSortService.scheduleSort();
      }));
      this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
        void this.folderTemplateService.handleRename(file, oldPath);
        this.fileExplorerSortService.scheduleSort();
      }));
      this.registerEvent(this.app.vault.on("modify", (file) => {
        void this.folderTemplateService.handleModify(file);
      }));
      this.registerEvent(this.app.vault.on("delete", () => {
        this.fileExplorerSortService.scheduleSort();
      }));
      this.registerEvent(this.app.metadataCache.on("changed", () => {
        this.fileExplorerSortService.scheduleSort();
      }));
      this.registerEvent(this.app.workspace.on("layout-change", () => {
        this.fileExplorerSortService.scheduleSort();
      }));
      if (this.settings.openOnStartup)
        this.activateView();
    });
  }
  async onunload() {
    this.fileExplorerSortService.stop();
    this.app.workspace.detachLeavesOfType(DASHBOARD_VIEW_TYPE);
  }
  async activateView() {
    const { workspace } = this.app;
    const existing = workspace.getLeavesOfType(DASHBOARD_VIEW_TYPE);
    if (existing.length > 0) {
      workspace.revealLeaf(existing[0]);
      return;
    }
    const leaf = workspace.getLeaf(true);
    await leaf.setViewState({ type: DASHBOARD_VIEW_TYPE, active: true });
    workspace.revealLeaf(leaf);
  }
  async loadSettings() {
    var _a, _b;
    const saved = await this.loadData();
    this.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
    if (saved == null ? void 0 : saved.reportConfigs) {
      this.settings.reportConfigs = JSON.parse(JSON.stringify(DEFAULT_SETTINGS.reportConfigs));
      for (const key of Object.keys(this.settings.reportConfigs)) {
        const savedConfig = saved.reportConfigs[key];
        if (savedConfig != null) {
          Object.assign(this.settings.reportConfigs[key], savedConfig);
        }
      }
    }
    if (saved == null ? void 0 : saved.taskDefaults) {
      this.settings.taskDefaults = Object.assign({}, DEFAULT_SETTINGS.taskDefaults, saved.taskDefaults);
    }
    if (!Array.isArray(this.settings.folderTemplateRules)) {
      this.settings.folderTemplateRules = [];
    }
    if (!Array.isArray(this.settings.folderSortRules)) {
      this.settings.folderSortRules = [];
    }
    const known = new Set(MODULE_IDS);
    this.settings.moduleOrder = this.settings.moduleOrder.filter((id) => known.has(id));
    const orderSet = new Set(this.settings.moduleOrder);
    for (const mid of MODULE_IDS) {
      if (!orderSet.has(mid))
        this.settings.moduleOrder.push(mid);
    }
    this.settings.moduleVisibility = Object.assign(
      defaultModuleVisibility(),
      (_a = this.settings.moduleVisibility) != null ? _a : {}
    );
    this.settings.moduleDeviceVisibility = Object.assign(
      {},
      DEFAULT_SETTINGS.moduleDeviceVisibility,
      (_b = this.settings.moduleDeviceVisibility) != null ? _b : {}
    );
  }
  async saveSettings(settings) {
    if (settings)
      this.settings = settings;
    await this.saveData(this.settings);
    this.fileExplorerSortService.scheduleSort();
    this.app.workspace.getLeavesOfType(DASHBOARD_VIEW_TYPE).forEach((leaf) => {
      const view = leaf.view;
      if (view instanceof DashboardView) {
        view.updateSettings(this.settings);
      }
    });
  }
};
var DashboardSettingTab = class extends import_obsidian35.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Dashboard \u8BBE\u7F6E" });
    const ctx = {
      settings: this.plugin.settings,
      saveSettings: () => this.plugin.saveSettings()
    };
    const s1 = new import_obsidian35.Setting(containerEl).setName("\u6807\u7B7E\u9875\u6807\u9898").setDesc("\u81EA\u5B9A\u4E49 Dashboard \u6807\u7B7E\u9875\u663E\u793A\u7684\u540D\u79F0\uFF0C\u53EF\u968F\u65F6\u4FEE\u6539").addText(
      (text) => text.setPlaceholder("Dashboard").setValue(this.plugin.settings.dashboardTitle).onChange(async (value) => {
        this.plugin.settings.dashboardTitle = value.trim() || "Dashboard";
        await this.plugin.saveSettings();
      })
    );
    this.addExampleHint(s1, "Dashboard");
    const s2 = new import_obsidian35.Setting(containerEl).setName("\u6807\u7B7E\u9875\u63CF\u8FF0").setDesc("\u663E\u793A\u5728\u6807\u7B7E\u9875\u6807\u9898\u4E0B\u65B9\u7684\u63CF\u8FF0\u6587\u5B57").addText(
      (text) => text.setPlaceholder("\u79B9\u601D\u5929\u4E0B\u6709\u6EBA\u8005\uFF0C\u7531\u5DF1\u6EBA\u4E4B\u4E5F").setValue(this.plugin.settings.dashboardDesc).onChange(async (value) => {
        this.plugin.settings.dashboardDesc = value.trim();
        await this.plugin.saveSettings();
      })
    );
    this.addExampleHint(s2, "\u79B9\u601D\u5929\u4E0B\u6709\u6EBA\u8005\uFF0C\u7531\u5DF1\u6EBA\u4E4B\u4E5F");
    new import_obsidian35.Setting(containerEl).setName("\u542F\u52A8\u65F6\u81EA\u52A8\u6253\u5F00 Dashboard").setDesc("Obsidian \u542F\u52A8\u3001\u5E03\u5C40\u5C31\u7EEA\u540E\u81EA\u52A8\u6253\u5F00 Dashboard \u9762\u677F").addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.openOnStartup).onChange(async (value) => {
        this.plugin.settings.openOnStartup = value;
        await this.plugin.saveSettings();
      })
    );
    containerEl.createEl("h3", { text: "\u6A21\u5757\u663E\u793A" });
    containerEl.createEl("p", {
      text: "\u5173\u95ED\u540E\u8BE5\u6A21\u5757\u4E0D\u5728 Dashboard \u4E2D\u663E\u793A\uFF1B\u53EF\u5728 Dashboard \u4E2D\u62D6\u62FD\u6392\u5E8F\u3001\u70B9\u51FB\u6807\u9898\u6298\u53E0\u3002",
      cls: "dashboard-field-hint"
    });
    for (const mid of MODULE_IDS) {
      new import_obsidian35.Setting(containerEl).setName(MODULE_LABELS[mid]).addToggle(
        (toggle) => {
          var _a;
          return toggle.setValue(((_a = this.plugin.settings.moduleVisibility) == null ? void 0 : _a[mid]) !== false).onChange(async (value) => {
            if (!this.plugin.settings.moduleVisibility) {
              this.plugin.settings.moduleVisibility = {};
            }
            this.plugin.settings.moduleVisibility[mid] = value;
            await this.plugin.saveSettings();
          });
        }
      );
    }
    renderLLMSettings(containerEl, ctx);
    renderFileStatsSettings(containerEl, ctx);
    renderReportSettings(containerEl, ctx);
    renderGitSettings(containerEl, ctx);
  }
  addExampleHint(setting, example) {
    const input = setting.controlEl.querySelector("input");
    if (!input)
      return;
    const hint = createSpan({ cls: "dashboard-example-hint", text: "\u{1F4CB}", attr: { "data-tooltip": example } });
    hint.addEventListener("click", () => {
      input.value = example;
      input.dispatchEvent(new Event("input"));
    });
    setting.controlEl.appendChild(hint);
  }
};
