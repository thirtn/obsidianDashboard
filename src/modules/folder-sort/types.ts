export type FolderSortDirection = "asc" | "desc";

export interface FolderSortRule {
  folder: string;
  property: string;
  direction: FolderSortDirection;
}

export const DEFAULT_FOLDER_SORT_RULES: FolderSortRule[] = [];
