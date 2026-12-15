/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 05: Type errors: safety before running
 *
 * The big benefit: mistakes are caught while you type, not when users hit
 * them. Run this example — the compiler reports the problems in the red Type
 * checker box, but the JavaScript still runs.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     undefined
 *     10
 *
 * Run:        npx tsx 01_05_type_errors_safety_before_running.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

let age: number = 25;                         // age is declared as a number
age = "twenty-five";          // error: string is not a number

const user = { name: "Maya", age: 16 };       // object type is inferred: name and age only
console.log(user.email);      // error: property 'email' does not exist

function double(n: number) { return n * 2; }  // the parameter must be a number
console.log(double("5"));     // error: argument type mismatch

export {};  // makes this file a module so names do not clash with other lessons
