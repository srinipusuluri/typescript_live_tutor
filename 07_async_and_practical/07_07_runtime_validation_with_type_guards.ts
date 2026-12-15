/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 07: Runtime validation with type guards
 *
 * Types disappear at runtime, so data from APIs, files or users must be
 * validated. Write a small parser that turns unknown data into a typed value
 * or a clear error.
 *
 * Sample output (Node):
 *     OK: Learn TS
 *     ERROR: id must be a number
 *     ERROR: not an object
 *
 * Run:        npx tsx 07_07_runtime_validation_with_type_guards.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Todo { id: number; title: string; done: boolean }  // the shape of a valid todo

type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };  // result type: either a good value or an error message

function parseTodo(input: unknown): Parsed<Todo> {        // checks unknown data and returns a typed result
  if (typeof input !== "object" || input === null) return { ok: false, error: "not an object" };  // reject anything that is not an object
  const o = input as Record<string, unknown>;             // treat the object as a record of unknown values
  if (typeof o.id !== "number") return { ok: false, error: "id must be a number" };  // id must be a number
  if (typeof o.title !== "string") return { ok: false, error: "title must be a string" };  // title must be a string
  if (typeof o.done !== "boolean") return { ok: false, error: "done must be a boolean" };  // done must be a boolean
  return { ok: true, value: { id: o.id, title: o.title, done: o.done } };  // all checks passed: build a typed Todo
}

const samples: unknown[] = [JSON.parse('{"id":1,"title":"Learn TS","done":false}'), { id: "x" }, 42];  // one valid JSON todo, one wrong object, one number
for (const s of samples) {                                // check every sample
  const r = parseTodo(s);                                 // validate the sample
  console.log(r.ok ? "OK: " + r.value.title : "ERROR: " + r.error);  // print the title on success, otherwise the error message
}

export {};  // makes this file a module so names do not clash with other lessons
