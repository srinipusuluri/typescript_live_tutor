/**
 * TypeScript Zero-to-Practice | 04 Classes | Lesson 07: Implementing interfaces
 *
 * A class can promise to follow an interface with implements. The compiler
 * verifies that all members exist with the right types, enabling polymorphism
 * through the interface.
 *
 * Sample output (Node):
 *     [console] hello
 *     APP: hello
 *
 * Run:        npx tsx 04_07_implementing_interfaces.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Logger { log(message: string): void }  // contract: must have log
interface Closable { close(): void }             // contract: must have close

class ConsoleLogger implements Logger, Closable {  // satisfies both contracts
  log(message: string) { console.log("[console] " + message); }  // required by Logger
  close() { console.log("logger closed"); }      // required by Closable
}
class PrefixLogger implements Logger {           // satisfies Logger only
  constructor(private prefix: string) {}         // store the prefix
  log(message: string) { console.log(this.prefix + ": " + message); }  // log with the prefix in front
}

const loggers: Logger[] = [new ConsoleLogger(), new PrefixLogger("APP")];  // both classes fit the Logger type
loggers.forEach((l) => l.log("hello"));          // each logs in its own way

export {};  // makes this file a module so names do not clash with other lessons
