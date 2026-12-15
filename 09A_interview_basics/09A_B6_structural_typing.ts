/**
 * TypeScript Zero-to-Practice | 09A Interview Q&A: Basics | Lesson B6: B6. Structural typing
 *
 * ❓ Interview question: What is structural typing?  ✅ Answer: TypeScript
 * compares types by their shape, not their names. If an object has all the
 * required properties with compatible types it is assignable, even if it was
 * never declared as that type. This is sometimes called 'duck typing' checked
 * at compile time. (Fresh object literals also get excess property checks.)
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     1,2
 *     1,2
 *     5,6
 *
 * Run:        npx tsx 09A_B6_structural_typing.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Point { x: number; y: number }                  // the shape a point must have
function show(p: Point) { console.log(p.x + "," + p.y); }  // accepts anything that has numeric x and y

const three = { x: 1, y: 2, z: 3 };                       // a variable with an extra property z
show(three);                         // OK: extra property z is fine for a variable
show({ x: 1, y: 2, z: 3 });          // error: excess property check on fresh literal

class Coord { constructor(public x: number, public y: number) {} }  // a class with the same x and y members
show(new Coord(5, 6));               // OK: same shape, different name

export {};  // makes this file a module so names do not clash with other lessons
