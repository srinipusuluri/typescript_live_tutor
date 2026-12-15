/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 04: Type annotations & inference
 *
 * You can write a type after a colon (annotation), but TypeScript can often
 * work it out from the value (inference). Annotate function parameters and
 * public APIs; let inference handle obvious local variables.
 *
 * Sample output (Node):
 *     Paris 2026 [ true, false ] 10
 *
 * Run:        npx tsx 01_04_type_annotations_and_inference.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

let city = "Paris";          // inferred: string
let year = 2026;             // inferred: number
let flags = [true, false];   // inferred: boolean[]

let explicit: number = 10;   // explicit annotation
console.log(city, year, flags, explicit);  // all four keep their inferred or declared types

// city = 42;   // <- would be an error: number is not assignable to string

export {};  // makes this file a module so names do not clash with other lessons
