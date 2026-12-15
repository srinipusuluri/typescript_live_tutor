/**
 * TypeScript Zero-to-Practice | 05 Generics | Lesson 06: Default type parameters
 *
 * A type parameter can have a default, used when none is given or inferred —
 * useful for flexible but convenient APIs.
 *
 * Sample output (Node):
 *     { value: 'ok' } { value: 42 } { error: 'bad' }
 *     { v: undefined } { v: 'hi' }
 *
 * Run:        npx tsx 05_06_default_type_parameters.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Result<T = string, E = Error> {  // both type parameters have defaults
  value?: T;                               // optional result
  error?: E;                               // optional error
}
const r1: Result = { value: "ok" };                 // string, Error
const r2: Result<number> = { value: 42 };           // number, Error
const r3: Result<number, string> = { error: "bad" };  // override both defaults

console.log(r1, r2, r3);                   // print all three

function wrap<T = number>(v?: T) { return { v }; }  // T falls back to number
console.log(wrap(), wrap("hi"));           // with and without an argument

export {};  // makes this file a module so names do not clash with other lessons
