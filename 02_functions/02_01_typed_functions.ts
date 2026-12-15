/**
 * TypeScript Zero-to-Practice | 02 Functions | Lesson 01: Typed functions
 *
 * Annotate each parameter and, ideally, the return type. The compiler then
 * checks every call: right number of arguments, right types, and that you
 * return what you promised.
 *
 * Sample output (Node):
 *     5
 *     20
 *     Maya is 16 years old
 *
 * Run:        npx tsx 02_01_typed_functions.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function add(a: number, b: number): number {  // typed parameters and return type
  return a + b;                               // must return a number
}
const multiply = (a: number, b: number): number => a * b;  // arrow function with the same kind of types

console.log(add(2, 3));                       // prints 5
console.log(multiply(4, 5));                  // prints 20

function describe(name: string, age: number): string {  // returns a string
  return name + " is " + age + " years old";  // the number is converted to text
}
console.log(describe("Maya", 16));            // call with a name and an age

export {};  // makes this file a module so names do not clash with other lessons
