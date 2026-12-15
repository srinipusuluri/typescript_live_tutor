/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 07: Template literal types
 *
 * Template literal types build string types from other string types, e.g.
 * event names like 'onClick' or route patterns. They multiply unions
 * automatically.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     top-left
 *     onClick
 *
 * Run:        npx tsx 06_07_template_literal_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Side = "top" | "bottom";                   // two options
type Align = "left" | "right";                  // two options
type Position = `${Side}-${Align}`;   // 4 combinations

const p: Position = "top-left";                 // one of the valid combinations
console.log(p);                                 // print it
const bad: Position = "middle-left";   // error: not a valid Position

type EventName<T extends string> = `on${Capitalize<T>}`;  // builds names like onClick
const handler: EventName<"click"> = "onClick";  // T is "click"
console.log(handler);                           // print the handler name

export {};  // makes this file a module so names do not clash with other lessons
