import { Readable } from "node:stream";

export class ReadFilesystemStream extends Readable {
  private count = 0;

  constructor(private root: string) {
    super();
    console.log(`Root folder: ${this.root}`);
  }

  _read(_size: any): void {
    this.push(":-)");
    if (++this.count === 5) {
      this.push(null);
    }
  }
}
