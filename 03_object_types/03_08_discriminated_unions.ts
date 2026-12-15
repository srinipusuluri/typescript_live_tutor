/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 08: Discriminated unions
 *
 * Give each variant a shared literal property (the discriminator, e.g. kind).
 * Checking that property narrows the whole object to exactly one variant — a
 * clean way to model states and results.
 *
 * Sample output (Node):
 *     12.57
 *     9
 *     10
 *
 * Run:        npx tsx 03_08_discriminated_unions.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Shape =                                     // one of three shapes
  | { kind: "circle"; radius: number }           // kind is the tag that identifies it
  | { kind: "square"; side: number }             // square has a side
  | { kind: "rect"; width: number; height: number };  // rectangle has width and height

function area(s: Shape): number {                // accepts any Shape
  switch (s.kind) {                              // check the tag
    case "circle": return Math.PI * s.radius ** 2;  // s is a circle here
    case "square": return s.side ** 2;           // s is a square here
    case "rect":   return s.width * s.height;    // s is a rectangle here
  }
}
console.log(area({ kind: "circle", radius: 2 }).toFixed(2));  // circle area, two decimals
console.log(area({ kind: "square", side: 3 }));  // prints 9
console.log(area({ kind: "rect", width: 2, height: 5 }));  // prints 10

export {};  // makes this file a module so names do not clash with other lessons
