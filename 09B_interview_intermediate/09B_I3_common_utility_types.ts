/**
 * TypeScript Zero-to-Practice | 09B Interview Q&A: Intermediate | Lesson I3: I3. Common utility types
 *
 * ❓ Interview question: Name some built-in utility types and when you use
 * them.  ✅ Answer: Partial<T> (all optional, e.g. update payloads),
 * Required<T>, Readonly<T>, Pick<T,K> and Omit<T,K> (derive subsets),
 * Record<K,V> (lookup tables), ReturnType<F> and Parameters<F> (derive from
 * functions), NonNullable<T>, and Awaited<T>.
 *
 * Sample output (Node):
 *     { name: 'Maya' } { id: 1, name: 'Maya', email: 'm@e.com' } { id: 1 } text 0
 *     { id: 3 }
 *
 * Run:        npx tsx 09B_I3_common_utility_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface User { id: number; name: string; email: string; password: string }

type Draft = Partial<User>;
type Safe = Omit<User, "password">;
type Id = Pick<User, "id">;
type Lookup = Record<string, User>;
type Maybe = NonNullable<string | null | undefined>;

const d: Draft = { name: "Maya" };
const s: Safe = { id: 1, name: "Maya", email: "m@e.com" };
const i: Id = { id: 1 };
const m: Maybe = "text";
const lookup: Lookup = {};
console.log(d, s, i, m, Object.keys(lookup).length);

type MyPartial<T> = { [K in keyof T]?: T[K] };   // build your own
const mp: MyPartial<User> = { id: 3 };
console.log(mp);

export {};  // makes this file a module so names do not clash with other lessons
