/**
 * TypeScript Zero-to-Practice | 09C Interview Q&A: Advanced | Lesson A4: A4. Declaration merging
 *
 * ❓ Interview question: What is declaration merging?  ✅ Answer: When you
 * declare an interface (or namespace, or enum) several times with the same
 * name, TypeScript merges them into one. It is how you augment existing types
 * — for example adding fields to a library's interface or to Express's Request
 * — through module augmentation.
 *
 * Sample output (Node):
 *     { host: 'localhost', port: 8080 }
 *
 * Run:        npx tsx 09C_A4_declaration_merging.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Config { host: string }                       // first declaration of Config
interface Config { port: number }          // merged
interface Config { debug?: boolean }       // merged again

const cfg: Config = { host: "localhost", port: 8080 };  // the merged Config has host, port and an optional debug
console.log(cfg);                                       // print the object

// In real projects you augment a library type like this:
//   declare module "express" { interface Request { userId?: string } }

export {};  // makes this file a module so names do not clash with other lessons
