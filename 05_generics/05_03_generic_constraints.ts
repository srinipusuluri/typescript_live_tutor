/**
 * TypeScript Zero-to-Practice | 05 Generics | Lesson 03: Generic constraints
 *
 * Use extends to limit which types a type parameter accepts. The compiler then
 * lets you use the properties guaranteed by the constraint.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     apple
 *     [ 1, 2, 3 ]
 *     20
 *
 * Run:        npx tsx 05_03_generic_constraints.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function longest<T extends { length: number }>(a: T, b: T): T {  // T must have a length
  return a.length >= b.length ? a : b;    // return the longer one (a on a tie)
}
console.log(longest("apple", "fig"));     // strings have length: prints apple
console.log(longest([1, 2, 3], [4, 5]));  // arrays have length: prints the first one
console.log(longest(10, 20));    // error: number has no 'length'

export {};  // makes this file a module so names do not clash with other lessons
