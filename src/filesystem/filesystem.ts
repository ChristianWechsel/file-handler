import { readdirSync } from "fs";
import { join, relative } from "path";
import { Readable } from "stream";
import type { FilesystemEntry } from "./types.js";

export class ReadFilesystemStream extends Readable {
  private iteratorDirectory: Generator<FilesystemEntry | null, void, unknown>;

  constructor(private root: string) {
    super({ objectMode: true });
    this.iteratorDirectory = this.iterateDirectory(this.root);
  }

  _read(_size: number): void {
    for (let value of this.iteratorDirectory) {
      if (value) {
        this.push(value);
      } else {
        this.push(null); // Signal the end of the stream
      }
    }
  }

  private *iterateDirectory(
    directory: string,
    nestedLevel = 0,
  ): Generator<FilesystemEntry | null, void, unknown> {
    for (const entry of readdirSync(directory, {
      withFileTypes: true,
    })) {
      if (entry.isFile()) {
        const item: FilesystemEntry = {
          name: entry.name,
          path: relative(this.root, entry.parentPath),
        };
        yield item;
      } else if (entry.isDirectory()) {
        yield* this.iterateDirectory(
          join(directory, entry.name),
          nestedLevel + 1,
        );
      }
    }
    if (nestedLevel === 0) {
      yield null; // Signal the end of the generator
    }
  }
}
