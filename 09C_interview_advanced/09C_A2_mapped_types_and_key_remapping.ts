/**
 * TypeScript Zero-to-Practice | 09C Interview Q&A: Advanced | Lesson A2: A2. Mapped types & key remapping
 *
 * ❓ Interview question: How do mapped types work? Can you rename keys?  ✅
 * Answer: { [K in keyof T]: ... } loops over keys to build a new type;
 * modifiers can be added or removed (?, readonly, -?, -readonly). With 'as'
 * you can remap or filter keys, using template literal types to rename them.
 *
 * Sample output (Node):
 *     Maya { name: 'Maya', email: 'm@e.com' } 2
 *
 * Run:        npx tsx 09C_A2_mapped_types_and_key_remapping.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };
type OnlyStrings<T> = { [K in keyof T as T[K] extends string ? K : never]: T[K] };
type Mutable<T> = { -readonly [K in keyof T]: T[K] };

interface User { readonly id: number; name: string; email: string }

const g: Getters<User> = { getId: () => 1, getName: () => "Maya", getEmail: () => "m@e.com" };
const s: OnlyStrings<User> = { name: "Maya", email: "m@e.com" };
const m: Mutable<User> = { id: 1, name: "x", email: "y" };
m.id = 2;
console.log(g.getName(), s, m.id);

export {};  // makes this file a module so names do not clash with other lessons
