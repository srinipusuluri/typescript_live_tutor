/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 04: ReturnType, Parameters & Awaited
 *
 * These utilities extract types from functions: ReturnType gives the return
 * type, Parameters gives the argument tuple, and Awaited unwraps a Promise's
 * result type.
 *
 * Sample output (Node):
 *     Maya 16
 *     { ok: true }
 *
 * Run:        npx tsx 06_04_returntype_parameters_and_awaited.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function createUser(name: string, age: number) {  // no return type written: it is inferred
  return { id: Math.random(), name, age };        // build the user object
}
type NewUser = ReturnType<typeof createUser>;     // the object type that createUser returns
type CreateArgs = Parameters<typeof createUser>;  // its parameter list as a tuple

const args: CreateArgs = ["Maya", 16];            // must match (name, age)
const user: NewUser = createUser(...args);        // spread the tuple into the arguments
console.log(user.name, user.age);                 // print name and age

async function load() { return { ok: true }; }    // returns a Promise
type Loaded = Awaited<ReturnType<typeof load>>;   // { ok: boolean }
const l: Loaded = { ok: true };                   // matches the unwrapped type
console.log(l);                                   // print the object

export {};  // makes this file a module so names do not clash with other lessons
