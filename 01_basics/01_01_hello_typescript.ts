/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 01: Hello, TypeScript
 *
 * TypeScript is JavaScript with a static type system. You write .ts code, the
 * compiler checks the types, then removes them and outputs plain JavaScript
 * that runs anywhere JavaScript runs.
 *
 * Sample output (Node):
 *     Hello, TypeScript!
 *     HELLO, TYPESCRIPT!
 *     length: 18
 *
 * Run:        npx tsx 01_01_hello_typescript.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const message: string = "Hello, TypeScript!";  // a variable annotated as a string
console.log(message);                          // print the value
console.log(message.toUpperCase());            // string method: convert to upper case
console.log("length:", message.length);        // length counts the characters

export {};  // makes this file a module so names do not clash with other lessons
