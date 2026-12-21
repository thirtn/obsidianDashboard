import { AbstractInputSuggest, App, EventRef, Notice, TFolder } from "obsidian";
import { BaseComponent } from "../../shared/BaseComponent";
import { DashboardSettings } from "../../types";
import type { FolderTemplateRule } from "./types";
import { matchPathSuggestions, normalizeVaultPath } from "./rules";

type PathCacheKind = "folders" | "templates";

export class FolderTemplatesComponent extends BaseComponent {
  private folderCache = new Set<string>();
  private templateCache = new Set<string>();
  private folderCacheDirty = true;
  private templateCacheDirty = true;
  private folderCacheUpdatedAt = 0;
  private templateCacheUpdatedAt = 0;
  private cacheRefreshes = new Map<PathCacheKind, Promise<boolean>>();
  private vaultEventRefs: EventRef[] = [];
  private readonly cacheTtl = 30_000;
  private readonly missRefreshInterval = 1_500;

  constructor(
    app: App,
    settings: DashboardSettings,
    private onSettingsChange: (settings: DashboardSettings) => Promise<void>
  ) {
    super(app, settings);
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
      }),
    ];
  }

  get id(): string { return "folder-templates"; }

  async render(container: HTMLElement): Promise<void> {
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const titleWrap = header.createDiv("dashboard-module-title-wrap");
    titleWrap.createEl("span", { text: "🗂️", cls: "dashboard-module-icon" });
    titleWrap.createEl("span", { text: "文件夹模板", cls: "dashboard-module-title" });
    titleWrap.createEl("span", {
      text: this.settings.folderTemplatesEnabled ? "已启用" : "未启用",
      cls: "dashboard-module-badge",
    });

    this.renderEditor(mod.createDiv("dashboard-module-body"));
  }

  private renderEditor(body: HTMLElement): void {
    body.empty();
    body.classList.add("dashboard-folder-template-editor");
    const draft = {
      enabled: this.settings.folderTemplatesEnabled,
      defaultPath: this.settings.folderTemplateDefaultPath,
      rules: (this.settings.folderTemplateRules ?? []).map((rule) => ({ ...rule })),
    };

    const enabledRow = body.createDiv("dashboard-folder-template-toggle-row");
    const enabledId = `dashboard-folder-template-enabled-${Math.random().toString(36).slice(2)}`;
    const enabled = enabledRow.createEl("input", {
      type: "checkbox",
      cls: "dashboard-folder-template-checkbox",
    }) as HTMLInputElement;
    enabled.id = enabledId;
    enabled.checked = draft.enabled;
    enabled.addEventListener("change", () => {
      draft.enabled = enabled.checked;
      void this.saveDraft(draft);
    });
    const enabledLabel = enabledRow.createEl("label", { text: "启用文件夹模板" });
    enabledLabel.htmlFor = enabledId;

    const defaultField = body.createDiv("dashboard-field");
    defaultField.createEl("label", { text: "全局默认模板" });
    this.createPathInput(
      defaultField,
      "templates",
      draft.defaultPath,
      "输入模板路径，如 raw/templates/新建文件模版",
      (value) => {
        draft.defaultPath = value;
      }
    );
    defaultField.createDiv({
      text: "输入时显示匹配的 Vault 模板；.md 后缀可省略。",
      cls: "dashboard-field-hint",
    });

    body.createEl("h3", { text: "文件夹规则" });
    const rulesEl = body.createDiv("dashboard-folder-template-rules");
    const renderRules = () => {
      rulesEl.empty();
      if (draft.rules.length === 0) {
        rulesEl.createDiv({
          text: "暂无文件夹规则，未匹配目录将使用全局默认模板。",
          cls: "dashboard-empty",
        });
        return;
      }

      draft.rules.forEach((rule, index) => {
        const row = rulesEl.createDiv("dashboard-folder-template-rule-row");
        const folderField = row.createDiv("dashboard-folder-template-rule-field");
        if (index === 0) folderField.createEl("label", { text: "目标文件夹" });
        this.createPathInput(folderField, "folders", rule.folder, "输入文件夹", (value) => {
          rule.folder = value;
        });
        row.createEl("span", { text: "→", cls: "dashboard-folder-template-arrow" });
        const templateField = row.createDiv("dashboard-folder-template-rule-field");
        if (index === 0) templateField.createEl("label", { text: "模板文件" });
        this.createPathInput(
          templateField,
          "templates",
          rule.templatePath,
          "输入模板路径，留空则不套模板",
          (value) => {
            rule.templatePath = value;
          }
        );

        const removeBtn = row.createEl("button", {
          text: "×",
          cls: "dashboard-folder-template-remove",
          attr: { "aria-label": "删除规则", title: "删除规则" },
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
      text: "+ 添加文件夹规则",
      cls: "dashboard-folder-template-add",
    });
    addBtn.addEventListener("click", () => {
      draft.rules.push({ folder: "", templatePath: "" });
      renderRules();
    });

    body.createDiv({
      text: "只处理新创建的空 Markdown 文件；报表目录自动跳过。",
      cls: "dashboard-field-hint",
    });
    body.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!body.isConnected || body.contains(document.activeElement)) return;
        void this.saveDraft(draft);
      }, 0);
    });
  }

  private createPathInput(
    parent: HTMLElement,
    kind: PathCacheKind,
    value: string,
    placeholder: string,
    onChange: (value: string) => void
  ): HTMLInputElement {
    const wrap = parent.createDiv("dashboard-folder-template-path-field");
    const input = wrap.createEl("input", {
      type: "text",
      value,
      placeholder,
      cls: "dashboard-folder-template-path-input",
      attr: { autocomplete: "off" },
    }) as HTMLInputElement;
    input.value = value;

    input.addEventListener("input", () => onChange(input.value));
    const suggest = new PathInputSuggest(
      this.app,
      input,
      () => kind === "folders" ? this.folderCache : this.templateCache,
      (force) => this.refreshPathCache(kind, force)
    );
    let pickedSuggestion = false;
    suggest.onSelect((item) => {
      pickedSuggestion = true;
      input.value = item;
      onChange(item);
      suggest.close();
    });
    const openWithRefresh = () => {
      pickedSuggestion = false;
      suggest.open();
      void this.refreshPathCache(kind).then((refreshed) => {
        if (!pickedSuggestion && refreshed && input.isConnected && document.activeElement === input) {
          suggest.open();
        }
      });
    };
    input.addEventListener("focus", openWithRefresh);
    input.addEventListener("click", openWithRefresh);
    return input;
  }

  destroy(): void {
    for (const ref of this.vaultEventRefs) this.app.vault.offref(ref);
    this.vaultEventRefs = [];
    this.cacheRefreshes.clear();
    super.destroy();
  }

  private markCachesDirty(): void {
    this.folderCacheDirty = true;
    this.templateCacheDirty = true;
  }

  private removeCachedPath(path: string): void {
    const normalized = normalizeVaultPath(path);
    this.folderCache.delete(normalized);
    this.templateCache.delete(normalized.replace(/\.md$/i, ""));
    for (const folder of [...this.folderCache]) {
      if (folder.startsWith(`${normalized}/`)) this.folderCache.delete(folder);
    }
    for (const template of [...this.templateCache]) {
      if (template.startsWith(`${normalized}/`)) this.templateCache.delete(template);
    }
  }

  private refreshPathCache(kind: PathCacheKind, force = false): Promise<boolean> {
    const dirty = kind === "folders" ? this.folderCacheDirty : this.templateCacheDirty;
    const updatedAt = kind === "folders" ? this.folderCacheUpdatedAt : this.templateCacheUpdatedAt;
    const age = Date.now() - updatedAt;
    if (!force && !dirty && age < this.cacheTtl) return Promise.resolve(false);
    if (force && !dirty && age < this.missRefreshInterval) return Promise.resolve(false);

    const existing = this.cacheRefreshes.get(kind);
    if (existing) return existing;

    const refresh = Promise.resolve().then(() => {
      if (kind === "folders") {
        this.folderCache = new Set(
          this.app.vault.getAllLoadedFiles()
            .filter((file): file is TFolder => file instanceof TFolder && !!file.path)
            .map((folder) => folder.path)
        );
        this.folderCacheDirty = false;
        this.folderCacheUpdatedAt = Date.now();
      } else {
        this.templateCache = new Set(
          this.app.vault.getMarkdownFiles()
            .map((file) => file.path.replace(/\.md$/i, ""))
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

  private async saveDraft(draft: {
    enabled: boolean;
    defaultPath: string;
    rules: FolderTemplateRule[];
  }): Promise<void> {
    const rulesByFolder = new Map<string, string>();
    for (const rule of draft.rules) {
      const folder = normalizeVaultPath(rule.folder);
      if (folder) rulesByFolder.set(folder, normalizeVaultPath(rule.templatePath));
    }
    const rules = [...rulesByFolder].map(([folder, templatePath]) => ({ folder, templatePath }));
    const defaultPath = normalizeVaultPath(draft.defaultPath);

    if (draft.enabled && !defaultPath && !rules.some((rule) => rule.templatePath)) {
      new Notice("请填写全局默认模板，或至少配置一条模板规则");
      return;
    }

    try {
      await this.onSettingsChange({
        ...this.settings,
        folderTemplatesEnabled: draft.enabled,
        folderTemplateDefaultPath: defaultPath,
        folderTemplateRules: rules,
      });
    } catch (error) {
      new Notice(`保存失败: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

class PathInputSuggest extends AbstractInputSuggest<string> {
  constructor(
    app: App,
    private inputEl: HTMLInputElement,
    private getValues: () => Iterable<string>,
    private refreshCache: (force: boolean) => Promise<boolean>
  ) {
    super(app, inputEl);
    this.limit = 20;
  }

  protected getSuggestions(query: string): string[] {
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

  renderSuggestion(value: string, el: HTMLElement): void {
    el.setText(value);
  }
}
