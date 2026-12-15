/**
 * TypeScript Zero-to-Practice | 09B Interview Q&A: Intermediate | Lesson I2: I2. Discriminated unions & narrowing
 *
 * ❓ Interview question: What is a discriminated union and why is it useful?  ✅
 * Answer: A union whose members share a literal-typed property (the
 * discriminant, like kind or type). Checking that property narrows the object
 * to one member, so each branch sees the correct fields. It models states and
 * results safely and pairs with never for exhaustive checks.
 *
 * Sample output (Node):
 *     2 items
 *     Failed: timeout
 *     Loading...
 *
 * Run:        npx tsx 09B_I2_discriminated_unions_and_narrowing.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Result<T> =                                          // a result is in exactly one of three states
  | { status: "ok"; data: T }                             // success: carries the data
  | { status: "error"; message: string }                  // failure: carries a message
  | { status: "loading" };                                // still loading: carries nothing

function render(r: Result<string[]>): string {            // turn any Result into text
  switch (r.status) {                                     // switch on the discriminant property "status"
    case "ok": return r.data.length + " items";           // here TypeScript knows r has data
    case "error": return "Failed: " + r.message;          // here TypeScript knows r has message
    case "loading": return "Loading...";                  // loading has neither data nor message
  }
}
console.log(render({ status: "ok", data: ["a", "b"] }));  // prints 2 items
console.log(render({ status: "error", message: "timeout" }));  // prints Failed: timeout
console.log(render({ status: "loading" }));               // prints Loading...

export {};  // makes this file a module so names do not clash with other lessons
