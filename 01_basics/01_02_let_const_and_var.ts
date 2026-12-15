/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 02: let, const and var
 *
 * const creates a binding that cannot be reassigned; let creates one that can.
 * Prefer const by default and let when the value must change. Avoid var — it
 * has confusing function scope.
 *
 * Sample output (Node):
 *     3.14159 1
 *     { name: 'Arun' }
 *
 * Run:        npx tsx 01_02_let_const_and_var.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const pi = 3.14159;             // const: cannot be reassigned
let counter = 0;                // let: can be reassigned
counter += 1;                   // allowed because counter uses let
console.log(pi, counter);       // prints 3.14159 1

const user = { name: "Maya" };  // const object
user.name = "Arun";   // allowed: the object is mutable
console.log(user);              // shows the new name

export {};  // makes this file a module so names do not clash with other lessons
