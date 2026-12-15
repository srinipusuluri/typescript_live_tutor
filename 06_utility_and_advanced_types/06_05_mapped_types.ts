/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 05: Mapped types
 *
 * A mapped type creates a new type by looping over the keys of another: { [K
 * in keyof T]: ... }. Partial, Readonly and Record are all built this way.
 *
 * Sample output (Node):
 *     { name: null, age: 30 }
 *     Maya 16
 *
 * Run:        npx tsx 06_05_mapped_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Nullable<T> = { [K in keyof T]: T[K] | null };  // each property may also be null
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };  // rename each key to getX

interface User { name: string; age: number }  // the source type

const n: Nullable<User> = { name: null, age: 30 };  // name can be null here
console.log(n);                               // print the object

const g: Getters<User> = { getName: () => "Maya", getAge: () => 16 };  // one getter per property
console.log(g.getName(), g.getAge());         // call both getters

export {};  // makes this file a module so names do not clash with other lessons
