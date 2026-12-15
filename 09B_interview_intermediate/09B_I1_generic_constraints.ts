/**
 * TypeScript Zero-to-Practice | 09B Interview Q&A: Intermediate | Lesson I1: I1. Generic constraints
 *
 * ❓ Interview question: How do generic constraints work, and why use them?  ✅
 * Answer: T extends X limits what a type parameter can be, so inside the
 * function you can safely use X's members. Without a constraint T is treated
 * as unknown-like and you can do almost nothing with it.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     length: 5
 *     length: 3
 *     length: undefined
 *     [ 1, 2 ]
 *
 * Run:        npx tsx 09B_I1_generic_constraints.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function logLength<T extends { length: number }>(x: T): T {  // T must have a numeric length property
  console.log("length:", x.length);                       // length is safe to read because of the constraint
  return x;                                               // return the same value with its original type
}
logLength("hello");                                       // strings have a length
logLength([1, 2, 3]);                                     // arrays have a length
logLength(42);                       // error: number has no length

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {  // K must be a key of T, so the result type is exact
  return items.map((i) => i[key]);                        // collect that property from every item
}
console.log(pluck([{ id: 1 }, { id: 2 }], "id"));         // prints [1, 2]

export {};  // makes this file a module so names do not clash with other lessons
