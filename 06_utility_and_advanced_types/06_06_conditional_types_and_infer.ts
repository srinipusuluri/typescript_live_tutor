/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 06: Conditional types & infer
 *
 * A conditional type chooses between two types based on a check: T extends U ?
 * X : Y. The infer keyword captures part of a type so you can reuse it, e.g.
 * an array's element type.
 *
 * Sample output (Node):
 *     yes no 5 resolved
 *
 * Run:        npx tsx 06_06_conditional_types_and_infer.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type IsString<T> = T extends string ? "yes" : "no";  // choose a type with a condition
const a: IsString<string> = "yes";              // string matches, so "yes"
const b: IsString<number> = "no";               // number does not match, so "no"

type ElementOf<T> = T extends (infer U)[] ? U : never;  // infer U captures the element type
type N = ElementOf<number[]>;       // number
const x: N = 5;                                 // x is a number

type Unwrap<T> = T extends Promise<infer R> ? R : T;  // infer R captures the resolved type
const y: Unwrap<Promise<string>> = "resolved";  // y is a string
console.log(a, b, x, y);                        // print all four values

export {};  // makes this file a module so names do not clash with other lessons
