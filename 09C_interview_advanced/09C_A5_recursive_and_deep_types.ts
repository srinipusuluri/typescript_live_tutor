/**
 * TypeScript Zero-to-Practice | 09C Interview Q&A: Advanced | Lesson A5: A5. Recursive & deep types
 *
 * ❓ Interview question: How would you write DeepReadonly<T> or DeepPartial<T>?
 * ✅ Answer: Use a mapped type that applies itself recursively to object
 * properties, stopping at primitives and functions. TypeScript supports
 * recursive type aliases, so the type refers to itself in the mapped property.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     dark
 *
 * Run:        npx tsx 09C_A5_recursive_and_deep_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type DeepReadonly<T> = T extends (infer U)[]              // if T is an array, make a readonly array of deep-readonly items
  ? ReadonlyArray<DeepReadonly<U>>                        // the array case
  : T extends object                                      // otherwise, if T is an object...
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }     // ...make every property readonly, recursively
    : T;                                                  // primitives are left as they are

interface Settings { ui: { theme: string; sizes: number[] }; version: number }  // settings with a nested object and an array
const s: DeepReadonly<Settings> = { ui: { theme: "dark", sizes: [1, 2] }, version: 1 };  // a deeply read-only copy of the type

console.log(s.ui.theme);                                  // reading is allowed: prints dark
s.ui.theme = "light";            // error: read-only
s.ui.sizes.push(3);              // error: readonly array

export {};  // makes this file a module so names do not clash with other lessons
