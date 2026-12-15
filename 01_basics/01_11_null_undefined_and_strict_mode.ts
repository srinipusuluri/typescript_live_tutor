/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 11: null, undefined and strict mode
 *
 * With strictNullChecks (part of strict mode), null and undefined are not
 * silently allowed in other types. You must say so with a union such as string
 * | null, then check before using.
 *
 * Sample output (Node):
 *     Hello, MAYA!
 *     Hello, guest!
 *     3000
 *     undefined
 *
 * Run:        npx tsx 01_11_null_undefined_and_strict_mode.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function greet(name: string | null): string {   // accepts a string or null
  if (name === null) return "Hello, guest!";    // handle null first
  return "Hello, " + name.toUpperCase() + "!";  // here name can only be a string
}
console.log(greet("maya"));                     // prints Hello, MAYA!
console.log(greet(null));                       // prints Hello, guest!

const config: { port?: number } = {};           // port is optional and not set
console.log(config.port ?? 3000);       // default if null/undefined
console.log(config.port?.toFixed(1));   // undefined, no crash

export {};  // makes this file a module so names do not clash with other lessons
