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

class ValidationError extends Error {                     // a custom error type for bad input
  constructor(public field: string, message: string) {    // 'public field' creates and fills the field automatically
    super(message);                                       // call the Error constructor with the message
    this.name = "ValidationError";                        // set a readable error name
  }
}

function validateAge(age: number): number {               // returns the age or throws if it is negative
  if (age < 0) throw new ValidationError("age", "must be positive");  // throw a ValidationError for invalid input
  return age;                                             // valid input is returned unchanged
}

for (const input of [25, -5]) {                           // check two ages: one good, one bad
  try {                                                   // code that might throw goes in try
    console.log("valid:", validateAge(input));            // prints only when no error was thrown
  } catch (err) {                                         // runs when something in try throws
    if (err instanceof ValidationError) console.log(err.name + " on " + err.field + ": " + err.message);  // narrow the caught error to our own type
    else throw err;                                       // any other kind of error is thrown again
  } finally {                                             // always runs, whether there was an error or not
    console.log("checked", input);                        // prints once for every input
  }
}

export {};  // makes this file a module so names do not clash with other lessons
