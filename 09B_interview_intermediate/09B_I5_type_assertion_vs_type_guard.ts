/**
 * TypeScript Zero-to-Practice | 09B Interview Q&A: Intermediate | Lesson I5: I5. Type assertion vs type guard
 *
 * ❓ Interview question: What is the difference between a type assertion (as)
 * and a type guard?  ✅ Answer: as only tells the compiler to treat a value as
 * a type — there is no runtime check, so a wrong assertion causes bugs. A type
 * guard (typeof, instanceof, in, or a user predicate 'x is T') actually checks
 * at runtime, and the compiler narrows based on the check. Prefer guards for
 * untrusted data.
 *
 * Sample output (Node):
 *     string <- compiler believed number!
 *     rejected by the guard
 *
 * Run:        npx tsx 09B_I5_type_assertion_vs_type_guard.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const data: unknown = JSON.parse('{"id": "oops"}');       // JSON.parse returns data we know nothing about

const unsafe = data as { id: number };                    // an assertion only tells the compiler to trust us
console.log(typeof unsafe.id, "<- compiler believed number!");  // prints string: the compiler was wrong

function isIdObject(v: unknown): v is { id: number } {    // a type guard actually checks the value at runtime
  return typeof v === "object" && v !== null && typeof (v as { id?: unknown }).id === "number";  // an object with a numeric id passes; anything else fails
}
console.log(isIdObject(data) ? "valid" : "rejected by the guard");  // prints "rejected by the guard" for the bad data

export {};  // makes this file a module so names do not clash with other lessons
