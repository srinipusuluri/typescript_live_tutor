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

interface User { id: number; name: string; email: string; password: string }  // a user with four properties

type Draft = Partial<User>;                               // every property becomes optional
type Safe = Omit<User, "password">;                       // everything except password
type Id = Pick<User, "id">;                               // only the id property
type Lookup = Record<string, User>;                       // an object with string keys and User values
type Maybe = NonNullable<string | null | undefined>;      // removes null and undefined from the union

const d: Draft = { name: "Maya" };                        // a partial user is fine
const s: Safe = { id: 1, name: "Maya", email: "m@e.com" };  // safe user: no password allowed or needed
const i: Id = { id: 1 };                                  // just the id
const m: Maybe = "text";                                  // a plain string
const lookup: Lookup = {};                                // an empty lookup table
console.log(d, s, i, m, Object.keys(lookup).length);      // print all of them and the number of lookup keys

type MyPartial<T> = { [K in keyof T]?: T[K] };   // build your own
const mp: MyPartial<User> = { id: 3 };                    // a custom Partial: a hand-made mapped type
console.log(mp);                                          // print the partial user

export {};  // makes this file a module so names do not clash with other lessons
