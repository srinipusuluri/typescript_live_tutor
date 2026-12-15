/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 11: Exhaustive checks with never
 *
 * If you handle every case of a union, the leftover type is never. Assign the
 * value to a never variable in the default branch: if you later add a new
 * variant and forget it, the compiler errors.
 *
 * Sample output (Node):
 *     stop | go
 *
 * Run:        npx tsx 03_11_exhaustive_checks_with_never.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Light = "red" | "yellow" | "green";    // three allowed values

function assertNever(x: never): never {     // only reachable if a case was missed
  throw new Error("Unhandled case: " + x);  // fail loudly at runtime
}

function action(l: Light): string {         // every Light must be handled
  switch (l) {                              // check each value
    case "red": return "stop";              // red light
    case "yellow": return "slow down";      // yellow light
    case "green": return "go";              // green light
    default: return assertNever(l);         // l is never when all cases are covered
  }
}
console.log(action("red"), "|", action("green"));  // prints stop | go
// Try adding "blue" to Light: the compiler will flag assertNever(l).

export {};  // makes this file a module so names do not clash with other lessons
