/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 01: Partial, Required & Readonly
 *
 * Built-in utility types transform an existing type. Partial<T> makes every
 * property optional, Required<T> makes them all required, Readonly<T> makes
 * them all read-only.
 *
 * Sample output (Node):
 *     { id: 1, name: 'Maya', email: 'm@example.com' }
 *     { id: 2, name: 'Arun', email: 'a@example.com' } { id: 3, name: 'Lee' }
 *
 * Run:        npx tsx 06_01_partial_required_and_readonly.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface User { id: number; name: string; email?: string }  // email is optional

function update(user: User, changes: Partial<User>): User {  // changes may include any subset of User
  return { ...user, ...changes };         // copy the user, then apply the changes
}
const u: User = { id: 1, name: "Maya" };  // no email yet
console.log(update(u, { email: "m@example.com" }));  // add an email

const full: Required<User> = { id: 2, name: "Arun", email: "a@example.com" };  // every property, including email, is needed
const locked: Readonly<User> = { id: 3, name: "Lee" };  // no property can be reassigned
console.log(full, locked);                // print both

export {};  // makes this file a module so names do not clash with other lessons
