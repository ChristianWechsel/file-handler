import { Readable } from "node:stream";

export class ReadFilesystemStream extends Readable {
  private count = 0;

  _read(_size: any): void {
    this.push(":-)");
    if (++this.count === 5) {
      this.push(null);
    }
  }
}
