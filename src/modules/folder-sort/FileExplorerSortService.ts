import { App, TFile } from "obsidian";
import { DashboardSettings } from "../../types";
import {
  findFolderSortRule,
  normalizeFolderPath,
  sortByFileName,
  sortByProperty,
} from "./rules";

export class FileExplorerSortService {
  private observer: MutationObserver | null = null;
  private sortTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private app: App,
    private getSettings: () => DashboardSettings
  ) {}

  start(): void {
    if (this.observer || !document.body) return;
    this.observer = new MutationObserver((mutations) => {
      if (mutations.some((mutation) => this.touchesFileExplorer(mutation))) {
        this.scheduleSort();
      }
    });
    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "data-path"],
    });
    this.scheduleSort();
  }

  stop(): void {
    this.observer?.disconnect();
    this.observer = null;
    if (this.sortTimer) clearTimeout(this.sortTimer);
    this.sortTimer = null;
  }

  scheduleSort(): void {
    if (this.sortTimer) clearTimeout(this.sortTimer);
    this.sortTimer = setTimeout(() => {
      this.sortTimer = null;
      this.sortFileExplorer();
    }, 60);
  }

  private touchesFileExplorer(mutation: MutationRecord): boolean {
    const target = mutation.target instanceof Element ? mutation.target : null;
    if (target?.closest(".nav-files-container")) return true;
    return Array.from(mutation.addedNodes).some((node) =>
      node instanceof Element &&
      (node.matches(".nav-files-container") || !!node.querySelector(".nav-files-container"))
    );
  }

  private sortFileExplorer(): void {
    const rules = this.getSettings().folderSortRules ?? [];

    document.querySelectorAll<HTMLElement>(".nav-files-container").forEach((container) => {
      container.querySelectorAll<HTMLElement>(".nav-folder").forEach((folderEl) => {
        const childrenEl = folderEl.querySelector<HTMLElement>(":scope > .nav-folder-children");
        if (!childrenEl) return;

        const folderPath = folderEl.classList.contains("mod-root")
          ? ""
          : normalizeFolderPath(
              folderEl.querySelector<HTMLElement>(":scope > .nav-folder-title")?.dataset.path ?? ""
            );
        const rule = findFolderSortRule(folderPath, rules);

        const children = Array.from(childrenEl.children) as HTMLElement[];
        const fileSlots: number[] = [];
        const entries = children.flatMap((child, index) => {
          if (!child.classList.contains("nav-file")) return [];
          const path = child.querySelector<HTMLElement>(".nav-file-title")?.dataset.path;
          if (!path) return [];
          const file = this.app.vault.getAbstractFileByPath(path);
          const isNote = file instanceof TFile;
          fileSlots.push(index);
          return [{
            path,
            name: isNote && file.extension === "md"
              ? file.basename
              : file?.name ?? path.split("/").pop() ?? path,
            value: isNote && rule
              ? this.app.metadataCache.getFileCache(file)?.frontmatter?.[rule.property]
              : null,
          }];
        });
        if (entries.length < 2) return;

        const sorted = rule
          ? sortByProperty(entries, rule.direction)
          : sortByFileName(entries);
        const desired = [...children];
        const nodesByPath = new Map(
          fileSlots.map((slot) => {
            const node = children[slot];
            const path = node.querySelector<HTMLElement>(".nav-file-title")?.dataset.path;
            return [path ?? "", node] as const;
          })
        );
        fileSlots.forEach((slot, index) => {
          const entry = sorted[index];
          const node = nodesByPath.get(entry.path);
          if (node) desired[slot] = node;
        });
        if (desired.every((node, index) => node === children[index])) return;

        const scrollEl = childrenEl.closest<HTMLElement>(".nav-files-container");
        const scrollTop = scrollEl?.scrollTop ?? 0;
        desired.forEach((node) => childrenEl.appendChild(node));
        if (scrollEl) scrollEl.scrollTop = scrollTop;
      });
    });
  }
}
