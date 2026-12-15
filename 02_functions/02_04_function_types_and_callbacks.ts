/**
 * TypeScript Zero-to-Practice | 02 Functions | Lesson 04: Function types & callbacks
 *
 * You can describe the shape of a function: (a: number) => string. This lets
 * you type callbacks, higher-order functions and values that hold functions.
 *
 * Sample output (Node):
 *     [ 2, 4, 6 ]
 *     [ 1, 4, 9 ]
 *     callback got: finished
 *
 * Run:        npx tsx 02_04_function_types_and_callbacks.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Transform = (value: number) => number;      // a function from number to number

const double: Transform = (n) => n * 2;          // n is inferred as number
const square: Transform = (n) => n * n;          // same function type, different logic

function applyAll(values: number[], fn: Transform): number[] {  // takes a function as an argument
  return values.map(fn);                         // apply fn to every element
}
console.log(applyAll([1, 2, 3], double));        // prints [2, 4, 6]
console.log(applyAll([1, 2, 3], square));        // prints [1, 4, 9]

function onDone(callback: (result: string) => void) { callback("finished"); }  // callback receives a string, returns nothing
onDone((r) => console.log("callback got:", r));  // pass an arrow function as the callback

export {};  // makes this file a module so names do not clash with other lessons
