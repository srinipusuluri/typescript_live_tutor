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

type Result<T> =
  | { status: "ok"; data: T }
  | { status: "error"; message: string }
  | { status: "loading" };

function render(r: Result<string[]>): string {
  switch (r.status) {
    case "ok": return r.data.length + " items";
    case "error": return "Failed: " + r.message;
    case "loading": return "Loading...";
  }
}
console.log(render({ status: "ok", data: ["a", "b"] }));
console.log(render({ status: "error", message: "timeout" }));
console.log(render({ status: "loading" }));

export {};  // makes this file a module so names do not clash with other lessons
