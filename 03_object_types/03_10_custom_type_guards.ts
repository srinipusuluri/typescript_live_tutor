/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 10: Custom type guards
 *
 * A function whose return type is 'value is Type' is a type guard: when it
 * returns true, TypeScript narrows the argument. Use them to validate unknown
 * data from APIs.
 *
 * Sample output (Node):
 *     valid user: Maya
 *     not a user
 *     not a user
 *     not a user
 *
 * Run:        npx tsx 03_10_custom_type_guards.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface User { id: number; name: string }       // the shape to check for

function isUser(value: unknown): value is User {  // "value is User" makes this a type guard
  return typeof value === "object" && value !== null &&  // must be a non-null object
    typeof (value as User).id === "number" &&     // id must be a number
    typeof (value as User).name === "string";     // name must be a string
}

const inputs: unknown[] = [{ id: 1, name: "Maya" }, { id: "x" }, null, "hi"];  // mix of good and bad data
for (const input of inputs) {                     // check each one
  if (isUser(input)) console.log("valid user:", input.name);  // input is typed as User here
  else console.log("not a user");                 // everything else is rejected
}

export {};  // makes this file a module so names do not clash with other lessons
