export type FilesystemEntry = {
  name: string;
  isDirectory: boolean;
};

export function isFilesystemEntry(obj: any): obj is FilesystemEntry {
  return (
    obj && typeof obj.name === "string" && typeof obj.isDirectory === "boolean"
  );
}
