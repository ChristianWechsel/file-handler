import { ReadFilesystemStream } from "../filesystem/filesystem.js";

describe("Filesystem", () => {
  let filesystem: ReadFilesystemStream;
  // const testFolder = join(process.cwd(), "test-files");

  beforeEach(() => {
    filesystem = new ReadFilesystemStream();
  });

  it("indication (n)", () => {
    return new Promise<void>((resolve, reject) => {
      filesystem.on("data", (chunk: Buffer) => {
        console.log(chunk.toString());
      });
      filesystem.on("end", () => {
        resolve();
      });
      filesystem.on("error", (err) => {
        reject(err);
      });
    });
  });
});
