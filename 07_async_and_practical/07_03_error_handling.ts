/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 03: Error handling
 *
 * In a catch block the error is of type unknown (in strict mode), so you
 * narrow it before use. Custom error classes make failures easy to identify.
 *
 * Sample output (Node):
 *     valid: 25
 *     checked 25
 *     ValidationError on age: must be positive
 *     checked -5
 *
 * Run:        npx tsx 07_03_error_handling.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class ValidationError extends Error {
  constructor(public field: string, message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

function validateAge(age: number): number {
  if (age < 0) throw new ValidationError("age", "must be positive");
  return age;
}

for (const input of [25, -5]) {
  try {
    console.log("valid:", validateAge(input));
  } catch (err) {
    if (err instanceof ValidationError) console.log(err.name + " on " + err.field + ": " + err.message);
    else throw err;
  } finally {
    console.log("checked", input);
  }
}

export {};  // makes this file a module so names do not clash with other lessons
