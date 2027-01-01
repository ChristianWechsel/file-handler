export type FilesystemEntry = {
  name: string;
  path: string;
};

export function isFilesystemEntry(obj: any): obj is FilesystemEntry {
  return obj && typeof obj.name === "string" && typeof obj.path === "string";
}
