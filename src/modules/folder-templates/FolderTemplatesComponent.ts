import { AbstractInputSuggest, App, Notice, TFolder } from "obsidian";
import { BaseComponent } from "../../shared/BaseComponent";
import { DashboardSettings } from "../../types";
import type { FolderTemplateRule } from "./types";
import { normalizeVaultPath } from "./rules";

export class FolderTemplatesComponent extends BaseComponent {
  private folders: string[];
  private templates: string[];

  constructor(
    app: App,
    settings: DashboardSettings,
    private onSettingsChange: (settings: DashboardSettings) => Promise<void>
  ) {
    super(app, settings);
    this.folders = app.vault.getAllLoadedFiles()
      .filter((file): file is TFolder => file instanceof TFolder && !!file.path)
      .map((folder) => folder.path)
      .sort((a, b) => a.localeCompare(b));
    this.templates = app.vault.getMarkdownFiles()
      .map((file) => file.path.replace(/\.md$/i, ""))
      .sort((a, b) => a.localeCompare(b));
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
      this.templates,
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
        folderField.createEl("label", { text: "目标文件夹" });
        this.createPathInput(folderField, this.folders, rule.folder, "输入文件夹", (value) => {
          rule.folder = value;
        });
        row.createEl("span", { text: "→", cls: "dashboard-folder-template-arrow" });
        const templateField = row.createDiv("dashboard-folder-template-rule-field");
        templateField.createEl("label", { text: "模板文件" });
        this.createPathInput(
          templateField,
          this.templates,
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
    values: string[],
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
    const suggest = new PathInputSuggest(this.app, input, values);
    suggest.onSelect((item) => {
      input.value = item;
      onChange(item);
    });
    input.addEventListener("focus", () => suggest.open());
    input.addEventListener("click", () => suggest.open());
    return input;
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
    inputEl: HTMLInputElement,
    private values: string[]
  ) {
    super(app, inputEl);
    this.limit = 20;
  }

  protected getSuggestions(query: string): string[] {
    const normalized = normalizeVaultPath(query).toLowerCase();
    return this.values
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
