import { App } from "obsidian";
import { BaseComponent } from "../../shared/BaseComponent";
import { DashboardSettings } from "../../types";
import { FolderTemplatesConfigModal } from "./FolderTemplatesConfigModal";

export class FolderTemplatesComponent extends BaseComponent {
  constructor(
    app: App,
    settings: DashboardSettings,
    private onSettingsChange: (settings: DashboardSettings) => Promise<void>
  ) {
    super(app, settings);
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

    const configBtn = header.createEl("button", {
      cls: "dashboard-icon-btn",
      title: "文件夹模板配置",
    });
    configBtn.style.marginLeft = "auto";
    configBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    configBtn.addEventListener("click", () => {
      new FolderTemplatesConfigModal(this.app, this.settings, async (settings) => {
        await this.onSettingsChange(settings);
      }).open();
    });

    const body = mod.createDiv("dashboard-module-body");
    const summary = body.createDiv("dashboard-folder-template-summary");
    summary.createEl("span", { text: "全局默认" });
    summary.createEl("strong", {
      text: this.settings.folderTemplateDefaultPath || "未设置",
    });

    const rules = this.settings.folderTemplateRules ?? [];
    if (rules.length === 0) {
      body.createDiv({ text: "暂无文件夹规则", cls: "dashboard-empty" });
    } else {
      const list = body.createDiv("dashboard-folder-template-rule-list");
      for (const rule of rules) {
        const row = list.createDiv("dashboard-folder-template-rule-summary");
        row.createEl("span", { text: rule.folder });
        row.createEl("span", {
          text: rule.templatePath ? `→ ${rule.templatePath}` : "→ 不套模板",
          cls: rule.templatePath ? "" : "dashboard-folder-template-skip",
        });
      }
    }

    body.createDiv({
      text: "只处理新创建的空 Markdown 文件；报表目录自动跳过。",
      cls: "dashboard-field-hint",
    });
  }
}
