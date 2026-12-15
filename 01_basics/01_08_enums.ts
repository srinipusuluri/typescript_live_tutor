/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 08: Enums
 *
 * An enum names a set of related constants. Numeric enums count up from 0;
 * string enums use explicit values. A plain object with as const (and a union
 * type) is a popular lightweight alternative.
 *
 * Sample output (Node):
 *     2 Left ACTIVE
 *     red
 *
 * Run:        npx tsx 01_08_enums.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

enum Direction { Up, Down, Left, Right }       // 0,1,2,3
enum Status { Active = "ACTIVE", Inactive = "INACTIVE" }  // string enum: explicit values

console.log(Direction.Left, Direction[2], Status.Active);  // prints 2 Left ACTIVE

const Color = { Red: "red", Blue: "blue" } as const;  // as const keeps the exact values
type Color = typeof Color[keyof typeof Color];   // "red" | "blue"
const c: Color = "red";  // only "red" or "blue" is allowed
console.log(c);          // print the chosen color

export {};  // makes this file a module so names do not clash with other lessons
