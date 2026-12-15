/**
 * TypeScript Zero-to-Practice | 05 Generics | Lesson 04: keyof & safe property access
 *
 * keyof T gives the union of an object's key names. Combined with generics it
 * lets you write a function that reads a property and returns exactly that
 * property's type.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     MAYA true
 *     undefined
 *
 * Run:        npx tsx 05_04_keyof_and_safe_property_access.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {  // K must be one of T's keys
  return obj[key];                // return type is that property's type
}
const user = { id: 1, name: "Maya", active: true };  // sample object

const n = getProp(user, "name");      // string
const a = getProp(user, "active");    // boolean
console.log(n.toUpperCase(), a);  // string methods work on n
console.log(getProp(user, "email"));  // error: not a key of user

export {};  // makes this file a module so names do not clash with other lessons
