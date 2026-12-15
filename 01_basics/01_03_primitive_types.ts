/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 03: Primitive types
 *
 * The basic types are string, number, boolean, bigint, symbol, null and
 * undefined. TypeScript lowercase names refer to the primitive types — avoid
 * the wrapper types String, Number and Boolean.
 *
 * Sample output (Node):
 *     string number boolean bigint
 *     null undefined
 *
 * Run:        npx tsx 01_03_primitive_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const name: string = "Maya";            // text
const age: number = 16;                 // whole numbers are type number
const price: number = 19.99;            // decimals are type number too
const isStudent: boolean = true;        // true or false
const big: bigint = 9007199254740993n;  // the n suffix makes a bigint
const nothing: null = null;             // intentionally empty value
const notSet: undefined = undefined;    // no value assigned

console.log(typeof name, typeof age, typeof isStudent, typeof big);  // typeof reports the runtime type
console.log(nothing, notSet);           // prints null undefined

export {};  // makes this file a module so names do not clash with other lessons
