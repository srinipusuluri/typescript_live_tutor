/**
 * TypeScript Zero-to-Practice | 05 Generics | Lesson 01: Generic functions
 *
 * Generics are type parameters — placeholders for a type chosen at the call
 * site. They let one function work with many types while keeping full type
 * safety (unlike any).
 *
 * Sample output (Node):
 *     HELLO 42.0
 *     10
 *     x
 *     undefined
 *
 * Run:        npx tsx 05_01_generic_functions.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function identity<T>(value: T): T { return value; }  // T is whatever type you pass in
const a = identity("hello");   // T inferred as string
const b = identity(42);        // T inferred as number
console.log(a.toUpperCase(), b.toFixed(1));  // each result keeps its own type

function first<T>(items: T[]): T | undefined { return items[0]; }  // returns an element, or undefined if empty
console.log(first([10, 20, 30]));            // prints 10
console.log(first(["x", "y"]));              // prints x
console.log(first([]));                      // prints undefined

export {};  // makes this file a module so names do not clash with other lessons
