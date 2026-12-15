/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 02: Pick & Omit
 *
 * Pick<T, Keys> builds a type with only the listed properties; Omit<T, Keys>
 * builds one with those properties removed. Use them to derive types such as
 * public views of a model.
 *
 * Sample output (Node):
 *     { id: 1, name: 'Maya', email: 'm@e.com' } { id: 1, name: 'Maya' }
 *
 * Run:        npx tsx 06_02_pick_and_omit.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface User { id: number; name: string; email: string; password: string }  // the full model

type PublicUser = Omit<User, "password">;      // everything except password
type UserPreview = Pick<User, "id" | "name">;  // only id and name

const pub: PublicUser = { id: 1, name: "Maya", email: "m@e.com" };  // safe to share
const prev: UserPreview = { id: 1, name: "Maya" };  // short preview
console.log(pub, prev);                        // print both

export {};  // makes this file a module so names do not clash with other lessons
