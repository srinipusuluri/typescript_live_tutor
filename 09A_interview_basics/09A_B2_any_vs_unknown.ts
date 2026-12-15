/**
 * TypeScript Zero-to-Practice | 09A Interview Q&A: Basics | Lesson B2: B2. any vs unknown
 *
 * ❓ Interview question: What is the difference between any and unknown?  ✅
 * Answer: any disables type checking — you can do anything with it and errors
 * slip through. unknown also accepts any value, but you must narrow it
 * (typeof, instanceof, a type guard) before you use it, so it stays type-safe.
 * Prefer unknown for data of uncertain type.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     ...but crashes at runtime
 *     5
 *
 * Run:        npx tsx 09A_B2_any_vs_unknown.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

let a: any = "hello";                                    // any switches type checking off
try { console.log(a.nothing.here); }   // compiles fine...
catch (e) { console.log("...but crashes at runtime"); }  // the runtime error is caught here

let u: unknown = "hello";                                // unknown: you must check the type before using it
// console.log(u.length);           // error: 'u' is of type unknown
if (typeof u === "string") console.log(u.length);   // OK after narrowing
const n: number = u;                // error: unknown is not assignable to number

export {};  // makes this file a module so names do not clash with other lessons
