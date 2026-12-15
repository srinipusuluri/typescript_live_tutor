/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 01: Interfaces
 *
 * An interface describes the shape of an object: its property names and types.
 * Any object with that shape is accepted — TypeScript uses structural typing,
 * not names.
 *
 * Sample output (Node):
 *     #1 Maya <maya@example.com>
 *
 * Run:        npx tsx 03_01_interfaces.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface User {                     // the shape of a user object
  id: number;                        // required numeric id
  name: string;                      // required name
  email: string;                     // required email
}

function show(user: User): string {  // accepts anything shaped like User
  return "#" + user.id + " " + user.name + " <" + user.email + ">";  // build a display string
}

const u: User = { id: 1, name: "Maya", email: "maya@example.com" };  // must supply all three properties
console.log(show(u));                // print the formatted user

export {};  // makes this file a module so names do not clash with other lessons
