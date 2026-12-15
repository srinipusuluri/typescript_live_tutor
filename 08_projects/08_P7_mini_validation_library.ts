/**
 * TypeScript Zero-to-Practice | 08 Projects | Lesson P7: P7. Mini validation library
 *
 * Build a tiny Zod-like library: validators are type predicates, and a
 * combinator infers the TypeScript type from the schema automatically —
 * runtime validation and static types from one definition.
 *
 * Sample output (Node):
 *     valid: Maya 17 1
 *     bad input valid? false
 *
 * Run:        npx tsx 08_P7_mini_validation_library.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Validator<T> = (v: unknown) => v is T;               // a validator checks a value and narrows its type
type Infer<V> = V extends Validator<infer T> ? T : never;  // get the type T that a validator checks for

const str: Validator<string> = (v): v is string => typeof v === "string";  // validator for strings
const num: Validator<number> = (v): v is number => typeof v === "number";  // validator for numbers
const bool: Validator<boolean> = (v): v is boolean => typeof v === "boolean";  // validator for booleans

function arrayOf<T>(item: Validator<T>): Validator<T[]> {  // build a validator for arrays of T
  return (v): v is T[] => Array.isArray(v) && v.every(item);  // must be an array and every item must pass
}
function obj<S extends Record<string, Validator<any>>>(shape: S): Validator<{ [K in keyof S]: Infer<S[K]> }> {  // build a validator for objects from a shape
  return (v): v is { [K in keyof S]: Infer<S[K]> } =>     // the validator narrows to an object type built from the shape
    typeof v === "object" && v !== null &&                // must be a non-null object
    Object.keys(shape).every((k) => shape[k]((v as Record<string, unknown>)[k]));  // every key in the shape must pass its own validator
}

const User = obj({ name: str, age: num, tags: arrayOf(str), admin: bool });  // describe a user with the validators above
type User = Infer<typeof User>;     // { name: string; age: number; ... }

const input: unknown = JSON.parse('{"name":"Maya","age":16,"tags":["ts"],"admin":false}');  // JSON from outside the program, type unknown
if (User(input)) {                                        // check it at runtime
  const u: User = input;                                  // inside the if, input is known to be a User
  console.log("valid:", u.name, u.age + 1, u.tags.length);  // use the typed fields safely
}
console.log("bad input valid?", User({ name: "x" }));     // an invalid object fails the check (prints false)

export {};  // makes this file a module so names do not clash with other lessons
