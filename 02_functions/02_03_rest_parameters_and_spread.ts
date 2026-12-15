/**
 * TypeScript Zero-to-Practice | 02 Functions | Lesson 03: Rest parameters & spread
 *
 * A rest parameter (...nums) collects extra arguments into an array. The
 * spread operator does the reverse: it expands an array into separate
 * arguments or elements.
 *
 * Sample output (Node):
 *     10
 *     60
 *     [ 10, 20, 30, 40, 50 ]
 *
 * Run:        npx tsx 02_03_rest_parameters_and_spread.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function sum(...nums: number[]): number {  // ...nums gathers all arguments into an array
  return nums.reduce((total, n) => total + n, 0);  // add them up, starting at 0
}
console.log(sum(1, 2, 3, 4));              // prints 10

const parts = [10, 20, 30];                // a normal array
console.log(sum(...parts));                // ...parts spreads it into arguments

const merged = [...parts, 40, 50];         // copy the items and append two more
console.log(merged);                       // prints the merged array

export {};  // makes this file a module so names do not clash with other lessons
