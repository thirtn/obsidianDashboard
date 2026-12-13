import { App, Modal, Notice, Setting, TFile, TFolder } from "obsidian";
import { DashboardSettings } from "../../types";
import type { FolderTemplateRule } from "./types";
import { normalizeVaultPath } from "./rules";

export class FolderTemplatesConfigModal extends Modal {
  private settings: DashboardSettings;
  private draftEnabled: boolean;
  private draftDefaultPath: string;
  private draftRules: FolderTemplateRule[];
  private folders: string[];
  private templates: string[];
  private rulesEl: HTMLElement | null = null;

  constructor(
    app: App,
    settings: DashboardSettings,
    private onSave: (settings: DashboardSettings) => Promise<void> | void
  ) {
    super(app);
    this.settings = { ...settings };
    this.draftEnabled = settings.folderTemplatesEnabled;
    this.draftDefaultPath = settings.folderTemplateDefaultPath;
    this.draftRules = (settings.folderTemplateRules ?? []).map((rule) => ({ ...rule }));

    this.folders = app.vault.getAllLoadedFiles()
      .filter((file): file is TFolder => file instanceof TFolder && !!file.path)
      .map((folder) => folder.path)
      .sort((a, b) => a.localeCompare(b));
    this.templates = app.vault.getMarkdownFiles()
      .map((file) => file.path.replace(/\.md$/i, ""))
      .sort((a, b) => a.localeCompare(b));
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    this.modalEl.addClass("dashboard-folder-template-modal");
    contentEl.addClass("dashboard-modal");
    contentEl.createEl("h2", { text: "文件夹模板配置" });
    contentEl.createEl("p", {
      text: "仅对新建后内容为空的 Markdown 文件套用模板。文件夹规则优先于全局默认；规则模板留空表示跳过该目录。报表目录始终不处理。",
      cls: "dashboard-modal-desc",
    });

    const enabledRow = contentEl.createDiv("dashboard-folder-template-toggle-row");
    const enabled = enabledRow.createEl("input", { type: "checkbox" }) as HTMLInputElement;
    enabled.id = "dashboard-folder-template-enabled";
    enabled.checked = this.draftEnabled;
    enabled.addEventListener("change", () => {
      this.draftEnabled = enabled.checked;
    });
    const enabledLabel = enabledRow.createEl("label", { text: "启用文件夹模板" });
    enabledLabel.htmlFor = enabled.id;

    const defaultField = contentEl.createDiv("dashboard-field");
    defaultField.createEl("label", { text: "全局默认模板" });
    this.createPathInput(defaultField, this.templates, this.draftDefaultPath, "输入模板路径，如 templates/note", (value) => {
      this.draftDefaultPath = value;
    });
    defaultField.createDiv({
      text: "输入时显示匹配的 Vault 模板文件；.md 后缀可省略。",
      cls: "dashboard-field-hint",
    });

    contentEl.createEl("h3", { text: "文件夹规则" });
    this.rulesEl = contentEl.createDiv("dashboard-folder-template-rules");
    this.renderRules();

    const addBtn = contentEl.createEl("button", {
      text: "+ 添加文件夹规则",
      cls: "dashboard-folder-template-add",
    });
    addBtn.addEventListener("click", () => {
      this.draftRules.push({ folder: "", templatePath: "" });
      this.renderRules();
    });

    new Setting(contentEl)
      .setName("修改后确认")
      .setDesc("启用、关闭或修改规则后，点击确认修改才会保存生效。")
      .addButton((button) =>
        button.setButtonText("取消").onClick(() => this.close())
      )
      .addButton((button) =>
        button.setButtonText("确认修改").setCta().onClick(async () => {
          await this.save();
        })
      );
  }

  private renderRules(): void {
    if (!this.rulesEl) return;
    this.rulesEl.empty();
    if (this.draftRules.length === 0) {
      this.rulesEl.createDiv({
        text: "暂无文件夹规则，未匹配目录将使用全局默认模板。",
        cls: "dashboard-empty",
      });
      return;
    }

    this.draftRules.forEach((rule, index) => {
      const row = this.rulesEl!.createDiv("dashboard-folder-template-rule-row");
      this.createPathInput(row, this.folders, rule.folder, "输入文件夹", (value) => {
        this.draftRules[index].folder = value;
      });

      row.createEl("span", { text: "→", cls: "dashboard-folder-template-arrow" });
      this.createPathInput(
        row,
        this.templates,
        rule.templatePath,
        "输入模板路径，留空则不套模板",
        (value) => {
          this.draftRules[index].templatePath = value;
        }
      );

      const removeBtn = row.createEl("button", {
        text: "×",
        cls: "dashboard-folder-template-remove",
        attr: { "aria-label": "删除规则", title: "删除规则" },
      });
      removeBtn.addEventListener("click", () => {
        this.draftRules.splice(index, 1);
        this.renderRules();
      });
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
      attr: { autocomplete: "off", "aria-autocomplete": "list" },
    }) as HTMLInputElement;
    input.value = value;

    const showSuggestions = () => {
      wrap.querySelector(".dashboard-folder-template-suggestions")?.remove();
      const query = normalizeVaultPath(input.value).toLowerCase();
      const matches = values
        .filter((item) => !query || item.toLowerCase().includes(query))
        .sort((a, b) => {
          const aStarts = a.toLowerCase().startsWith(query) ? 0 : 1;
          const bStarts = b.toLowerCase().startsWith(query) ? 0 : 1;
          return aStarts - bStarts || a.localeCompare(b);
        })
        .slice(0, 10);
      if (matches.length === 0) return;

      const suggestions = wrap.createDiv("dashboard-folder-template-suggestions");
      suggestions.setAttribute("role", "listbox");
      for (const match of matches) {
        const option = suggestions.createEl("button", {
          type: "button",
          text: match,
          cls: "dashboard-folder-template-suggestion",
        });
        option.setAttribute("role", "option");
        option.addEventListener("mousedown", (event) => event.preventDefault());
        option.addEventListener("click", () => {
          input.value = match;
          onChange(match);
          suggestions.remove();
        });
      }
    };

    input.addEventListener("input", () => {
      onChange(input.value);
      showSuggestions();
    });
    input.addEventListener("focus", showSuggestions);
    input.addEventListener("blur", () => {
      setTimeout(() => wrap.querySelector(".dashboard-folder-template-suggestions")?.remove(), 120);
    });
    return input;
  }

  private async save(): Promise<void> {
    this.draftRules = this.draftRules
      .map((rule) => ({
        folder: normalizeVaultPath(rule.folder),
        templatePath: normalizeVaultPath(rule.templatePath),
      }))
      .filter((rule) => rule.folder);

    const unique = new Map<string, string>();
    for (const rule of this.draftRules) unique.set(rule.folder, rule.templatePath);
    this.draftRules = [...unique].map(([folder, templatePath]) => ({ folder, templatePath }));

    const defaultPath = normalizeVaultPath(this.draftDefaultPath);
    if (this.draftEnabled && !defaultPath && !this.draftRules.some((rule) => rule.templatePath)) {
      new Notice("请填写全局默认模板，或至少配置一条模板规则");
      return;
    }

    this.settings.folderTemplatesEnabled = this.draftEnabled;
    this.settings.folderTemplateDefaultPath = defaultPath;
    this.settings.folderTemplateRules = this.draftRules;
    await this.onSave(this.settings);
    this.close();
    new Notice("文件夹模板配置已保存");
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
