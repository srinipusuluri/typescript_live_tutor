/**
 * TypeScript Zero-to-Practice | 09B Interview Q&A: Intermediate | Lesson I4: I4. Union vs intersection
 *
 * ❓ Interview question: Explain union (|) vs intersection (&) types.  ✅
 * Answer: A union is 'one of' — the value is A or B, so only members common to
 * both are usable until narrowed. An intersection is 'all of' — the value has
 * everything from A and B. Intersecting incompatible primitives gives never.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     { a: 1, b: 'x' } { a: 1 }
 *     1
 *
 * Run:        npx tsx 09B_I4_union_vs_intersection.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type A = { a: number };     // type A has a number
type B = { b: string };     // type B has a string

const both: A & B = { a: 1, b: "x" };          // must have both
const either: A | B = { a: 1 };                 // one of them is enough
console.log(both, either);  // print both objects

console.log(either.a);                          // error: 'a' is not on every member
type Impossible = string & number;              // never
const nope: Impossible = "x";                   // error

export {};  // makes this file a module so names do not clash with other lessons
