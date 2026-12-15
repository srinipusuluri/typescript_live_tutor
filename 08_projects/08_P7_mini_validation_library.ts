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

type Validator<T> = (v: unknown) => v is T;
type Infer<V> = V extends Validator<infer T> ? T : never;

const str: Validator<string> = (v): v is string => typeof v === "string";
const num: Validator<number> = (v): v is number => typeof v === "number";
const bool: Validator<boolean> = (v): v is boolean => typeof v === "boolean";

function arrayOf<T>(item: Validator<T>): Validator<T[]> {
  return (v): v is T[] => Array.isArray(v) && v.every(item);
}
function obj<S extends Record<string, Validator<any>>>(shape: S): Validator<{ [K in keyof S]: Infer<S[K]> }> {
  return (v): v is { [K in keyof S]: Infer<S[K]> } =>
    typeof v === "object" && v !== null &&
    Object.keys(shape).every((k) => shape[k]((v as Record<string, unknown>)[k]));
}

const User = obj({ name: str, age: num, tags: arrayOf(str), admin: bool });
type User = Infer<typeof User>;     // { name: string; age: number; ... }

const input: unknown = JSON.parse('{"name":"Maya","age":16,"tags":["ts"],"admin":false}');
if (User(input)) {
  const u: User = input;
  console.log("valid:", u.name, u.age + 1, u.tags.length);
}
console.log("bad input valid?", User({ name: "x" }));

export {};  // makes this file a module so names do not clash with other lessons
