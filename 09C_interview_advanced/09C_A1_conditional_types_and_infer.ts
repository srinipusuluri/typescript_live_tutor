/**
 * TypeScript Zero-to-Practice | 09C Interview Q&A: Advanced | Lesson A1: A1. Conditional types & infer
 *
 * ❓ Interview question: What are conditional types and what does infer do?  ✅
 * Answer: T extends U ? X : Y picks a type based on a relationship. They are
 * distributive over unions. infer lets you capture a part of the matched type
 * in the true branch — for example the element type of an array or the
 * resolved value of a Promise. ReturnType and Awaited are built this way.
 *
 * Sample output (Node):
 *     x 1 true [ 1, 2 ]
 *
 * Run:        npx tsx 09C_A1_conditional_types_and_infer.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type ElementType<T> = T extends (infer U)[] ? U : T;      // if T is an array, give its element type
type Resolved<T> = T extends Promise<infer R> ? R : T;    // if T is a Promise, give the value it resolves to
type MyReturn<F> = F extends (...args: any[]) => infer R ? R : never;  // give the return type of a function type

const e: ElementType<string[]> = "x";                     // string[] gives string
const r: Resolved<Promise<number>> = 1;                   // Promise<number> gives number
const m: MyReturn<() => boolean> = true;                  // a function returning boolean gives boolean

type ToArray<T> = T extends unknown ? T[] : never;     // distributive
const arr: ToArray<string | number> = [1, 2];             // a union is spread: string[] | number[]
console.log(e, r, m, arr);                                // print all four values

export {};  // makes this file a module so names do not clash with other lessons
