/**
 * TypeScript Zero-to-Practice | 02 Functions | Lesson 06: Closures & typed factories
 *
 * A function can return another function that remembers variables from where
 * it was created (a closure). TypeScript infers and checks the types of both.
 *
 * Sample output (Node):
 *     11 12 13
 *     21
 *
 * Run:        npx tsx 02_06_closures_and_typed_factories.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function makeCounter(start: number = 0): () => number {  // returns a counter function
  let count = start;                   // private state kept by the closure
  return () => ++count;                // add 1, then return the new value
}
const next = makeCounter(10);          // the counter starts at 10
console.log(next(), next(), next());   // prints 11 12 13

function multiplier(factor: number) {  // factory for multiplier functions
  return (n: number) => n * factor;    // the inner function remembers factor
}
const triple = multiplier(3);          // factor is fixed at 3
console.log(triple(7));                // prints 21

export {};  // makes this file a module so names do not clash with other lessons
