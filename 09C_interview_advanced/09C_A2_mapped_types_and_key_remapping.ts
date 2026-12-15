/**
 * TypeScript Zero-to-Practice | 09C Interview Q&A: Advanced | Lesson A2: A2. Mapped types & key remapping
 *
 * ❓ Interview question: How do mapped types work? Can you rename keys?  ✅
 * Answer: { [K in keyof T]: ... } loops over keys to build a new type;
 * modifiers can be added or removed (?, readonly, -?, -readonly). With 'as'
 * you can remap or filter keys, using template literal types to rename them.
 *
 * Sample output (Node):
 *     Maya { name: 'Maya', email: 'm@e.com' } 2
 *
 * Run:        npx tsx 09C_A2_mapped_types_and_key_remapping.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };  // rename each key to getX and make each value a getter function
type OnlyStrings<T> = { [K in keyof T as T[K] extends string ? K : never]: T[K] };  // keep only the keys whose value is a string
type Mutable<T> = { -readonly [K in keyof T]: T[K] };     // remove readonly from every property

interface User { readonly id: number; name: string; email: string }  // a user with a readonly id

const g: Getters<User> = { getId: () => 1, getName: () => "Maya", getEmail: () => "m@e.com" };  // an object with getId, getName and getEmail functions
const s: OnlyStrings<User> = { name: "Maya", email: "m@e.com" };  // only name and email remain (both are strings)
const m: Mutable<User> = { id: 1, name: "x", email: "y" };  // a copy of the type where id is writable
m.id = 2;                                                 // allowed because Mutable removed readonly
console.log(g.getName(), s, m.id);                        // print a getter result, the object and the new id

export {};  // makes this file a module so names do not clash with other lessons
