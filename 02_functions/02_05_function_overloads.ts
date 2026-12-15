/**
 * TypeScript Zero-to-Practice | 02 Functions | Lesson 05: Function overloads
 *
 * Overloads let one function accept different argument shapes and return
 * correspondingly different types. You write several signatures followed by
 * one implementation.
 *
 * Sample output (Node):
 *     hi
 *     3.14
 *     a, b, c
 *
 * Run:        npx tsx 02_05_function_overloads.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function format(value: string): string;    // overload 1: string in, string out
function format(value: number): string;    // overload 2: number in, string out
function format(value: string[]): string;  // overload 3: string array in, string out
function format(value: string | number | string[]): string {  // implementation, hidden from callers
  if (typeof value === "string") return value.trim();  // string: trim the spaces
  if (typeof value === "number") return value.toFixed(2);  // number: two decimal places
  return value.join(", ");                 // array: join into one string
}

console.log(format("  hi  "));             // prints hi
console.log(format(3.14159));              // prints 3.14
console.log(format(["a", "b", "c"]));      // prints a, b, c

export {};  // makes this file a module so names do not clash with other lessons
