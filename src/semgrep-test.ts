// TEMPORÄRE TESTDATEI FÜR SEMGREP - nach dem Test wieder löschen!
import { exec } from "node:child_process";

export function triggerEvalWarning(input: string): unknown {
  return eval(input);
}

export function triggerCommandInjectionError(command: string): void {
  exec(command);
}
