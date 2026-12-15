/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 06: Arrays
 *
 * Arrays hold lists of values of one type. Write the type as number[] or
 * Array<number>. Methods like push, map and filter are all type-checked.
 *
 * Sample output (Node):
 *     [ 90, 82, 75, 100 ] 2 [ 1, 2, 3 ]
 *     first: 90 last: 100
 *
 * Run:        npx tsx 01_06_arrays.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const scores: number[] = [90, 82, 75];          // array of numbers
scores.push(100);                               // push adds to the end

const names: Array<string> = ["Maya", "Arun"];  // Array<string> means the same as string[]
const frozen: readonly number[] = [1, 2, 3];    // readonly: push and other changes are errors

console.log(scores, names.length, frozen);      // print arrays and a length
console.log("first:", scores[0], "last:", scores[scores.length - 1]);  // first and last elements

export {};  // makes this file a module so names do not clash with other lessons
