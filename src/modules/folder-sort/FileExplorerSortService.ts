import { App, TAbstractFile, TFile, TFolder } from "obsidian";
import { DashboardSettings } from "../../types";
import { findFolderSortRule, sortByProperty } from "./rules";

interface FileExplorerItem {
  file: TAbstractFile;
}

interface FileExplorerView {
  getSortedFolderItems?: (folder: TFolder) => FileExplorerItem[];
  requestSort?: () => void;
  sort?: () => void;
}

interface ViewPatch {
  original: NonNullable<FileExplorerView["getSortedFolderItems"]>;
  wrapper: NonNullable<FileExplorerView["getSortedFolderItems"]>;
}

export class FileExplorerSortService {
  private sortTimer: ReturnType<typeof setTimeout> | null = null;
  private patches = new Map<FileExplorerView, ViewPatch>();

  constructor(
    private app: App,
    private getSettings: () => DashboardSettings
  ) {}

  start(): void {
    this.patchViews();
    this.scheduleSort();
  }

  stop(): void {
    if (this.sortTimer) clearTimeout(this.sortTimer);
    this.sortTimer = null;
    for (const [view, patch] of this.patches) {
      if (view.getSortedFolderItems === patch.wrapper) {
        view.getSortedFolderItems = patch.original;
      }
    }
    this.patches.clear();
  }

  patchViews(): boolean {
    let changed = false;
    this.app.workspace.getLeavesOfType("file-explorer").forEach((leaf) => {
      changed = this.patchView(leaf.view as unknown as FileExplorerView) || changed;
    });
    return changed;
  }

  scheduleSort(): void {
    if (this.sortTimer) clearTimeout(this.sortTimer);
    this.sortTimer = setTimeout(() => {
      this.sortTimer = null;
      this.sortFileExplorer();
    }, 60);
  }

  private patchView(view: FileExplorerView): boolean {
    if (this.patches.has(view) || typeof view.getSortedFolderItems !== "function") return false;
    const original: NonNullable<FileExplorerView["getSortedFolderItems"]> = view.getSortedFolderItems;
    const wrapper: NonNullable<FileExplorerView["getSortedFolderItems"]> = (folder) => {
      const items: FileExplorerItem[] = original.call(view, folder);
      const rule = findFolderSortRule(folder.path, this.getSettings().folderSortRules ?? []);
      if (!rule) return items;

      const entries = items.flatMap((item) => {
        if (!(item.file instanceof TFile)) return [];
        return [{
          path: item.file.path,
          name: item.file.basename,
          value: this.app.metadataCache.getFileCache(item.file)?.frontmatter?.[rule.property],
        }];
      });
      if (entries.length < 2) return items;

      const sorted = sortByProperty(entries, rule.direction);
      const filesByPath = new Map<string, FileExplorerItem>(
        items.flatMap((item) =>
          item.file instanceof TFile ? [[item.file.path, item] as const] : []
        )
      );
      let fileIndex = 0;
      return items.map((item) => {
        if (!(item.file instanceof TFile)) return item;
        const path = sorted[fileIndex++]?.path;
        return (path && filesByPath.get(path)) || item;
      });
    };
    this.patches.set(view, { original, wrapper });
    view.getSortedFolderItems = wrapper;
    return true;
  }

  private sortFileExplorer(): void {
    this.patchViews();
    this.patches.forEach((_, view) => {
      if (typeof view.requestSort === "function") {
        view.requestSort();
      } else {
        view.sort?.();
      }
    });
  }
}
