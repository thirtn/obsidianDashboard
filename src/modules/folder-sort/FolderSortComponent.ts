import { AbstractInputSuggest, App, EventRef, Notice, TFile, TFolder } from "obsidian";
import { BaseComponent } from "../../shared/BaseComponent";
import { DashboardSettings } from "../../types";
import type { FolderSortRule } from "./types";
import {
  findFolderSortRule,
  formatSortValue,
  normalizeFolderPath,
  sortByFileName,
  sortByProperty,
} from "./rules";

export class FolderSortComponent extends BaseComponent {
  private selectedFolder: string;
  private listTitleEl: HTMLElement | null = null;
  private listEl: HTMLElement | null = null;
  private vaultRefs: EventRef[] = [];
  private metadataRef: EventRef | null = null;
  private refreshTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    app: App,
    settings: DashboardSettings,
    private onSettingsChange: (settings: DashboardSettings) => Promise<void>
  ) {
    super(app, settings);
    this.selectedFolder = normalizeFolderPath(settings.folderSortRules?.[0]?.folder ?? "");
    this.vaultRefs = [
      app.vault.on("create", () => this.scheduleRefresh()),
      app.vault.on("delete", () => this.scheduleRefresh()),
      app.vault.on("rename", () => this.scheduleRefresh()),
    ];
    this.metadataRef = app.metadataCache.on("changed", () => this.scheduleRefresh());
  }

  get id(): string { return "folder-sort"; }

  async render(container: HTMLElement): Promise<void> {
    const mod = container.createDiv("dashboard-module");
    const header = mod.createDiv("dashboard-module-header");
    const titleWrap = header.createDiv("dashboard-module-title-wrap");
    titleWrap.createEl("span", { text: "📑", cls: "dashboard-module-icon" });
    titleWrap.createEl("span", { text: "文件夹排序", cls: "dashboard-module-title" });
    const ruleCount = this.settings.folderSortRules?.length ?? 0;
    titleWrap.createEl("span", {
      text: ruleCount > 0 ? `${ruleCount} 条规则` : "按文件名",
      cls: "dashboard-module-badge",
    });

    const body = mod.createDiv("dashboard-module-body dashboard-folder-sort-editor");

    const viewerField = body.createDiv("dashboard-folder-sort-field");
    viewerField.createEl("label", { text: "查看文件夹" });
    this.createPathInput(
      viewerField,
      () => this.getFolderPaths(),
      this.selectedFolder,
      "输入文件夹，留空查看根目录",
      (value) => {
        this.selectedFolder = normalizeFolderPath(value);
        this.scheduleRefresh();
      }
    );

    body.createEl("h3", { text: "排序规则" });
    const propertyNames = this.getPropertyNames();
    const draftRules = (this.settings.folderSortRules ?? []).map((rule) => ({ ...rule }));
    const rulesEl = body.createDiv("dashboard-folder-sort-rules");

    const renderRules = () => {
      rulesEl.empty();
      if (draftRules.length === 0) {
        rulesEl.createDiv({
          text: "暂无规则，文件夹默认按文件名升序排列。",
          cls: "dashboard-empty",
        });
        return;
      }

      draftRules.forEach((rule, index) => {
        const row = rulesEl.createDiv("dashboard-folder-sort-rule-row");
        const folderField = row.createDiv("dashboard-folder-sort-rule-field");
        if (index === 0) folderField.createEl("label", { text: "文件夹名" });
        this.createPathInput(
          folderField,
          () => this.getFolderPaths(),
          rule.folder,
          "输入文件夹",
          (value) => {
            rule.folder = value;
            if (rule.property) {
              this.selectedFolder = normalizeFolderPath(value);
              this.scheduleRefresh();
            }
          }
        );

        row.createEl("span", { text: "→", cls: "dashboard-folder-sort-arrow" });
        const propertyField = row.createDiv("dashboard-folder-sort-rule-field");
        if (index === 0) propertyField.createEl("label", { text: "笔记属性" });
        const propertySelect = propertyField.createEl("select", {
          cls: "dashboard-folder-sort-property-select",
        }) as HTMLSelectElement;
        propertySelect.createEl("option", { value: "", text: "选择属性" });
        for (const property of propertyNames) {
          propertySelect.createEl("option", { value: property, text: property });
        }
        if (rule.property && !propertyNames.includes(rule.property)) {
          propertySelect.createEl("option", {
            value: rule.property,
            text: `${rule.property}（当前无匹配）`,
          });
        }
        propertySelect.value = rule.property;
        propertySelect.addEventListener("change", () => {
          rule.property = propertySelect.value;
          if (normalizeFolderPath(rule.folder) && rule.property) {
            this.selectedFolder = normalizeFolderPath(rule.folder);
            void this.saveRules(draftRules);
          }
        });

        const directionBtn = row.createEl("button", {
          text: rule.direction === "desc" ? "倒序" : "正序",
          cls: "dashboard-folder-sort-direction",
          attr: { title: "切换排序方向" },
        });
        directionBtn.addEventListener("click", async () => {
          rule.direction = rule.direction === "desc" ? "asc" : "desc";
          directionBtn.textContent = rule.direction === "desc" ? "倒序" : "正序";
          this.selectedFolder = normalizeFolderPath(rule.folder);
          await this.saveRules(draftRules);
        });

        const removeBtn = row.createEl("button", {
          text: "×",
          cls: "dashboard-folder-sort-remove",
          attr: { "aria-label": "删除规则", title: "删除规则" },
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
      text: "+ 添加排序规则",
      cls: "dashboard-folder-sort-add",
    });
    addBtn.addEventListener("click", () => {
      draftRules.push({ folder: "", property: "", direction: "desc" });
      renderRules();
    });

    const listTitle = body.createDiv({ cls: "dashboard-folder-sort-list-title" });
    const list = body.createDiv({ cls: "dashboard-folder-sort-list" });
    this.listTitleEl = listTitle;
    this.listEl = list;
    this.renderFileList();

    body.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!body.isConnected || body.contains(document.activeElement)) return;
        void this.saveRules(draftRules);
      }, 0);
    });
  }

  destroy(): void {
    for (const ref of this.vaultRefs) this.app.vault.offref(ref);
    if (this.metadataRef) this.app.metadataCache.offref(this.metadataRef);
    this.vaultRefs = [];
    this.metadataRef = null;
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    super.destroy();
  }

  private scheduleRefresh(): void {
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      if (this.listEl?.isConnected) this.renderFileList();
    }, 300);
  }

  private renderFileList(): void {
    if (!this.listEl || !this.listTitleEl) return;
    this.listEl.empty();

    const folder = normalizeFolderPath(this.selectedFolder);
    const files = this.app.vault.getMarkdownFiles().filter(
      (file) => normalizeFolderPath(file.parent?.path ?? "") === folder
    );
    const rule = findFolderSortRule(folder, this.settings.folderSortRules ?? []);
    const entries = files.map((file) => ({
      path: file.path,
      name: file.basename,
      value: rule
        ? this.app.metadataCache.getFileCache(file)?.frontmatter?.[rule.property]
        : null,
    }));
    const sorted = rule
      ? sortByProperty(entries, rule.direction)
      : sortByFileName(entries);

    const folderLabel = folder || "Vault 根目录";
    const modeLabel = rule
      ? `${rule.property} · ${rule.direction === "desc" ? "倒序" : "正序"}`
      : "文件名升序";
    this.listTitleEl.setText(`${folderLabel} · ${modeLabel} · ${sorted.length} 个文件`);

    if (sorted.length === 0) {
      this.listEl.createDiv({ text: "该文件夹暂无 Markdown 文件", cls: "dashboard-empty" });
      return;
    }

    for (const entry of sorted) {
      const row = this.listEl.createEl("button", {
        cls: "dashboard-folder-sort-file-row",
        attr: { type: "button", title: entry.path },
      });
      row.createEl("span", { text: entry.name, cls: "dashboard-folder-sort-file-name" });
      if (rule) {
        row.createEl("span", {
          text: formatSortValue(entry.value),
          cls: "dashboard-folder-sort-file-value",
        });
      }
      row.addEventListener("click", () => {
        const file = this.app.vault.getAbstractFileByPath(entry.path);
        if (file instanceof TFile) void this.app.workspace.getLeaf(false).openFile(file);
      });
    }
  }

  private createPathInput(
    parent: HTMLElement,
    getValues: () => string[],
    value: string,
    placeholder: string,
    onChange: (value: string) => void
  ): HTMLInputElement {
    const wrap = parent.createDiv("dashboard-folder-sort-path-field");
    const input = wrap.createEl("input", {
      type: "text",
      value,
      placeholder,
      cls: "dashboard-folder-sort-path-input",
      attr: { autocomplete: "off" },
    }) as HTMLInputElement;
    input.value = value;
    input.addEventListener("input", () => onChange(input.value));

    const suggest = new FolderSortPathSuggest(this.app, input, getValues);
    suggest.onSelect((item) => {
      input.value = item;
      onChange(item);
    });
    input.addEventListener("focus", () => suggest.open());
    input.addEventListener("click", () => suggest.open());
    return input;
  }

  private getFolderPaths(): string[] {
    return this.app.vault.getAllLoadedFiles()
      .filter((file): file is TFolder => file instanceof TFolder && !!file.path)
      .map((folder) => folder.path)
      .sort((a, b) => a.localeCompare(b));
  }

  private getPropertyNames(): string[] {
    const properties = new Set<string>();
    for (const file of this.app.vault.getMarkdownFiles()) {
      const frontmatter = this.app.metadataCache.getFileCache(file)?.frontmatter;
      if (!frontmatter) continue;
      for (const key of Object.keys(frontmatter)) {
        if (key !== "position") properties.add(key);
      }
    }
    return [...properties].sort((a, b) => a.localeCompare(b));
  }

  private async saveRules(rules: FolderSortRule[]): Promise<void> {
    const unique = new Map<string, FolderSortRule>();
    for (const rule of rules) {
      const folder = normalizeFolderPath(rule.folder);
      const property = rule.property.trim();
      if (!folder || !property) continue;
      unique.set(folder, {
        folder,
        property,
        direction: rule.direction === "asc" ? "asc" : "desc",
      });
    }
    const next = [...unique.values()];
    if (JSON.stringify(next) === JSON.stringify(this.settings.folderSortRules ?? [])) return;
    if (!this.selectedFolder && next.length > 0) {
      this.selectedFolder = next[0].folder;
    }

    try {
      await this.onSettingsChange({ ...this.settings, folderSortRules: next });
    } catch (error) {
      new Notice(`保存排序规则失败: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

class FolderSortPathSuggest extends AbstractInputSuggest<string> {
  constructor(
    app: App,
    inputEl: HTMLInputElement,
    private getValues: () => string[]
  ) {
    super(app, inputEl);
    this.limit = 20;
  }

  protected getSuggestions(query: string): string[] {
    const normalized = normalizeFolderPath(query).toLowerCase();
    return this.getValues()
      .filter((value) => !normalized || value.toLowerCase().includes(normalized))
      .sort((a, b) => {
        const aStarts = a.toLowerCase().startsWith(normalized) ? 0 : 1;
        const bStarts = b.toLowerCase().startsWith(normalized) ? 0 : 1;
        return aStarts - bStarts || a.localeCompare(b);
      });
  }

  renderSuggestion(value: string, el: HTMLElement): void {
    el.setText(value);
  }
}
