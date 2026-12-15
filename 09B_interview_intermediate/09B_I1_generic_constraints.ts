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

function logLength<T extends { length: number }>(x: T): T {
  console.log("length:", x.length);
  return x;
}
logLength("hello");
logLength([1, 2, 3]);
logLength(42);                       // error: number has no length

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((i) => i[key]);
}
console.log(pluck([{ id: 1 }, { id: 2 }], "id"));

export {};  // makes this file a module so names do not clash with other lessons
