import { join } from "path";
import { ReadFilesystemStream } from "../filesystem/filesystem.js";
import { isFilesystemEntry } from "../filesystem/types.js";

describe("Filesystem", () => {
  let filesystem: ReadFilesystemStream;
  const testFolder = join(process.cwd(), "test-files");

  beforeEach(() => {
    filesystem = new ReadFilesystemStream(testFolder);
  });

  it("list folder contents", () => {
    return new Promise<void>((resolve, reject) => {
      let chunks: Buffer[] = [];

      filesystem.on("data", (chunk: Buffer) => {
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
