import { join } from "path";
import { ReadFilesystemStream } from "../filesystem/filesystem.js";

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
          const total = Buffer.concat(chunks).toString();
          expect(total).toBe("");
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
