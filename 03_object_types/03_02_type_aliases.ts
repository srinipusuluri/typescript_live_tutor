/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 02: Type aliases
 *
 * A type alias gives any type a name — objects, unions, tuples, functions.
 * Interfaces and aliases overlap for objects; aliases are more flexible,
 * interfaces can be extended and merged.
 *
 * Sample output (Node):
 *     abc-123 { x: 3, y: 4 } [ 'Maya', 'Arun' ]
 *     distance from origin: 5
 *
 * Run:        npx tsx 03_02_type_aliases.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type ID = string | number;                     // alias for a union
type Point = { x: number; y: number };         // alias for an object shape
type Pair<T> = [T, T];                         // generic alias: two values of the same type

const id: ID = "abc-123";                      // a string is one of the ID options
const p: Point = { x: 3, y: 4 };               // matches Point
const names: Pair<string> = ["Maya", "Arun"];  // T is string here

console.log(id, p, names);                     // print all three
console.log("distance from origin:", Math.sqrt(p.x ** 2 + p.y ** 2));  // Pythagorean distance: prints 5

export {};  // makes this file a module so names do not clash with other lessons
