/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 09: any, unknown, void and never
 *
 * any switches type checking off — avoid it. unknown is the safe alternative:
 * you must narrow it before use. void means a function returns nothing. never
 * means a value that cannot exist (a function that always throws).
 *
 * Sample output (Node):
 *     HELLO
 *     LOG: void returns nothing
 *     caught: boom
 *
 * Run:        npx tsx 01_09_any_unknown_void_and_never.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

let risky: any = "hello";        // any turns type checking off
risky = 42;                       // anything goes (unsafe)

let safe: unknown = "hello";     // unknown must be checked before use
if (typeof safe === "string") {  // narrow the type to string
  console.log(safe.toUpperCase()); // allowed after narrowing
}

function log(msg: string): void { console.log("LOG:", msg); }  // void: returns no value
function fail(msg: string): never { throw new Error(msg); }  // never: always throws, never returns

log("void returns nothing");     // call the void function
try { fail("boom"); } catch (e) { console.log("caught:", (e as Error).message); }  // catch the error thrown by fail

export {};  // makes this file a module so names do not clash with other lessons
