/**
 * TypeScript Zero-to-Practice | 09A Interview Q&A: Basics | Lesson B1: B1. interface vs type
 *
 * ❓ Interview question: What is the difference between interface and type?  ✅
 * Answer: Both describe shapes. Interfaces can be extended with extends and
 * merged by declaring them again (declaration merging); they are best for
 * object shapes and public APIs. Type aliases can name any type — unions,
 * tuples, primitives, mapped and conditional types — but cannot be re-opened.
 * For plain objects they are almost interchangeable.
 *
 * Sample output (Node):
 *     { x: 1, y: 2 } union and tuple need type
 *
 * Run:        npx tsx 09A_B1_interface_vs_type.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface A { x: number }                     // first declaration of interface A
interface A { y: number }          // merged with the first A
const a: A = { x: 1, y: 2 };                  // A now has both x and y

type Id = string | number;         // only a type alias can name a union
type Pair = [string, number];      // ...or a tuple
console.log(a, "union and tuple need type");  // print the object; only type can name a union or a tuple

export {};  // makes this file a module so names do not clash with other lessons
