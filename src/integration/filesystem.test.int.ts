import { ReadFilesystemStream } from "../filesystem/filesystem.js";
import { isFilesystemEntry } from "../filesystem/types.js";

const mockRootDirectory =
  "/home/christian/Programmierung/open-source/file-handler/test-files";
const mockNestedDirectory =
  "/home/christian/Programmierung/open-source/file-handler/test-files/folderA";

jest.mock("fs", () => ({
  readdirSync: jest.fn().mockImplementation((path) => {
    if (path === mockRootDirectory) {
      return [
        createDirent("IMG-20221002-WA0001 (1).jpg", path, "file"),
        createDirent("IMG-20221002-WA0001.jpg", path, "file"),
        createDirent("folderA", path, "directory"),
      ];
    } else if (path === mockNestedDirectory) {
      return [
        createDirent("IMG-20221002-WA0000 (1).jpg", path, "file"),
        createDirent("IMG-20221002-WA0000.jpg", path, "file"),
      ];
    }
    return [];

    function createDirent(
      name: string,
      parentPath: string,
      entryType: "file" | "directory",
    ) {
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
          expect(total).toHaveLength(4);
          expect(total).toEqual(
            expect.arrayContaining([
              {
                name: "IMG-20221002-WA0000 (1).jpg",
                path: "folderA",
              },
              {
                name: "IMG-20221002-WA0000.jpg",
                path: "folderA",
              },
              {
                name: "IMG-20221002-WA0001 (1).jpg",
                path: "",
              },
              {
                name: "IMG-20221002-WA0001.jpg",
                path: "",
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
