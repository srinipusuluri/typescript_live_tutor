/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 07: Literal types
 *
 * A literal type is one exact value: 'left', 42 or true. Combined in a union
 * they make precise option lists that autocomplete and are checked by the
 * compiler.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     moving left
 *     moving sideways
 *     4
 *
 * Run:        npx tsx 03_07_literal_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Direction = "up" | "down" | "left" | "right";  // only these four strings
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;  // only these six numbers

function move(dir: Direction) { console.log("moving", dir); }  // parameter limited to Direction
move("left");                           // valid value
move("sideways");          // error: not a valid Direction

const roll: DiceRoll = 4;               // valid literal
console.log(roll);                      // prints 4

export {};  // makes this file a module so names do not clash with other lessons
