/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 10: Type assertions
 *
 * A type assertion (value as Type) tells the compiler 'trust me, I know the
 * type'. It does not change the value at runtime, so use it sparingly and only
 * when you really know more than the compiler.
 *
 * Sample output (Node):
 *     10
 *     7 Learn TS
 *     43
 *
 * Run:        npx tsx 01_10_type_assertions.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const raw: unknown = "typescript";                // the compiler does not know the type yet
const text = raw as string;                       // assert that it is a string
console.log(text.length);                         // string members are now allowed

const data = JSON.parse('{"id": 7, "title": "Learn TS"}') as { id: number; title: string };  // describe the shape of the parsed JSON
console.log(data.id, data.title);                 // typed property access

const el = { value: "42" } as { value: string };  // assert an object shape
console.log(Number(el.value) + 1);                // convert to a number, then add: 43

export {};  // makes this file a module so names do not clash with other lessons
