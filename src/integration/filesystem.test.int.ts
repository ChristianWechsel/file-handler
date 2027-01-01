import { ReadFilesystemStream } from "../filesystem/filesystem.js";
import { isFilesystemEntry } from "../filesystem/types.js";

type Dirent = {
  name: string;
  parentPath: string;
  isFile: () => boolean;
  isDirectory: () => boolean;
  isBlockDevice: () => boolean;
  isCharacterDevice: () => boolean;
  isSymbolicLink: () => boolean;
  isFIFO: () => boolean;
  isSocket: () => boolean;
};

const mockRootDirectory =
  "/home/christian/Programmierung/open-source/file-handler/test-files";

jest.mock("fs", () => ({
  readdirSync: jest.fn().mockImplementation((path) => {
    if (path === mockRootDirectory) {
      return [
        createDirent("FileRoot1.jpg", path, "file"),
        createDirent("FileRoot2.jpg", path, "file"),
        createDirent("folderA", path, "directory"),
        createDirent("folderC", path, "directory"),
      ];
    } else if (
      path ===
      "/home/christian/Programmierung/open-source/file-handler/test-files/folderA"
    ) {
      return [
        createDirent("FolderA1.jpg", path, "file"),
        createDirent("FolderA2.jpg", path, "file"),
        createDirent("folderB", path, "directory"),
      ];
    } else if (
      path ===
      "/home/christian/Programmierung/open-source/file-handler/test-files/folderA/folderB"
    ) {
      return [
        createDirent("FolderB1.jpg", path, "file"),
        createDirent("FolderB2.jpg", path, "file"),
      ];
    } else if (
      path ===
      "/home/christian/Programmierung/open-source/file-handler/test-files/folderC"
    ) {
      return [createDirent("folderD", path, "directory")];
    } else if (
      path ===
      "/home/christian/Programmierung/open-source/file-handler/test-files/folderC/folderD"
    ) {
      return [];
    } else return [];

    function createDirent(
      name: string,
      parentPath: string,
      entryType: "file" | "directory",
    ): Dirent {
      return {
        name,
        parentPath,
        isFile: () => entryType === "file",
        isDirectory: () => entryType === "directory",
        isBlockDevice: () => false,
        isCharacterDevice: () => false,
        isSymbolicLink: () => false,
        isFIFO: () => false,
        isSocket: () => false,
      };
    }
  }),
}));

describe("Filesystem", () => {
  let filesystem: ReadFilesystemStream;

  beforeEach(() => {
    filesystem = new ReadFilesystemStream(mockRootDirectory);
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it("list folder contents", () => {
    return new Promise<void>((resolve, reject) => {
      const chunks: unknown[] = [];

      filesystem.on("data", (chunk: unknown) => {
        chunks.push(chunk);
      });
      filesystem.on("end", () => {
        try {
          const total = chunks.filter((item) => isFilesystemEntry(item));
          expect(total).toHaveLength(6);
          expect(total).toEqual(
            expect.arrayContaining([
              {
                name: "FileRoot1.jpg",
                path: "",
              },
              {
                name: "FileRoot2.jpg",
                path: "",
              },
              {
                name: "FolderA1.jpg",
                path: "folderA",
              },
              {
                name: "FolderA2.jpg",
                path: "folderA",
              },
              {
                name: "FolderB1.jpg",
                path: "folderA/folderB",
              },
              {
                name: "FolderB2.jpg",
                path: "folderA/folderB",
              },
            ]),
          );

          resolve();
        } catch (error) {
          reject(error);
        }
      });
      filesystem.on("error", (err) => {
        reject(err);
      });
    });
  });
});
