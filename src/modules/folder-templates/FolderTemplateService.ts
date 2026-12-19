import { App, Notice, TAbstractFile, TFile } from "obsidian";
import { DashboardSettings } from "../../types";
import {
  findFolderTemplateRule,
  isReportDirectoryPath,
  normalizeVaultPath,
  replaceFrontmatterTitle,
  renderFolderTemplate,
  updateFrontmatterUpdated,
} from "./rules";

export class FolderTemplateService {
  private processing = new Set<string>();

  constructor(
    private app: App,
    private getSettings: () => DashboardSettings
  ) {}

  async handleCreate(file: TAbstractFile): Promise<void> {
    const settings = this.getSettings();
    if (!settings.folderTemplatesEnabled || !(file instanceof TFile) || file.extension !== "md") {
      return;
    }

    const reportDirectories = Object.values(settings.reportConfigs).map((config) => config.directory);
    if (isReportDirectoryPath(file.path, reportDirectories) || this.processing.has(file.path)) {
      return;
    }

    const rule = findFolderTemplateRule(file.parent?.path ?? "", settings.folderTemplateRules ?? []);
    const configuredPath = rule ? rule.templatePath : settings.folderTemplateDefaultPath;
    if (!normalizeVaultPath(configuredPath)) return;

    const templatePath = normalizeVaultPath(configuredPath).replace(/\.md$/i, "") + ".md";
    const template = this.app.vault.getAbstractFileByPath(templatePath);
    if (!(template instanceof TFile)) {
      new Notice(`文件夹模板不存在: ${templatePath}`);
      return;
    }

    this.processing.add(file.path);
    try {
      const templateContent = await this.app.vault.read(template);
      const content = renderFolderTemplate(templateContent, file.basename);
      await this.app.vault.process(file, (current) => current.trim() ? current : content);
    } catch (error) {
      if (this.app.vault.getAbstractFileByPath(file.path) instanceof TFile) {
        new Notice(`应用文件夹模板失败: ${error instanceof Error ? error.message : String(error)}`);
      }
    } finally {
      this.processing.delete(file.path);
    }
  }

  async handleRename(file: TAbstractFile, oldPath: string): Promise<void> {
    const settings = this.getSettings();
    if (!settings.folderTemplatesEnabled || !(file instanceof TFile) || file.extension !== "md") {
      return;
    }

    const reportDirectories = Object.values(settings.reportConfigs).map((config) => config.directory);
    if (
      isReportDirectoryPath(file.path, reportDirectories) ||
      isReportDirectoryPath(oldPath, reportDirectories)
    ) {
      return;
    }

    const oldTitle = oldPath.split("/").pop()!.replace(/\.md$/i, "");
    if (!oldTitle || oldTitle === file.basename) return;

    this.processing.add(file.path);
    try {
      await this.app.vault.process(file, (current) =>
        replaceFrontmatterTitle(current, oldTitle, file.basename)
      );
    } catch (error) {
      if (this.app.vault.getAbstractFileByPath(file.path) instanceof TFile) {
        new Notice(`同步重命名标题失败: ${error instanceof Error ? error.message : String(error)}`);
      }
    } finally {
      this.processing.delete(file.path);
    }
  }

  async handleModify(file: TAbstractFile): Promise<void> {
    const settings = this.getSettings();
    if (!settings.folderTemplatesEnabled || !(file instanceof TFile) || file.extension !== "md") {
      return;
    }

    const reportDirectories = Object.values(settings.reportConfigs).map((config) => config.directory);
    if (isReportDirectoryPath(file.path, reportDirectories) || this.processing.has(file.path)) {
      return;
    }

    try {
      const current = await this.app.vault.read(file);
      const next = updateFrontmatterUpdated(current);
      if (next === current || !(this.app.vault.getAbstractFileByPath(file.path) instanceof TFile)) {
        return;
      }

      this.processing.add(file.path);
      try {
        await this.app.vault.process(file, (content) => updateFrontmatterUpdated(content));
      } finally {
        this.processing.delete(file.path);
      }
    } catch (error) {
      if (this.app.vault.getAbstractFileByPath(file.path) instanceof TFile) {
        new Notice(`更新修改时间失败: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }
}
