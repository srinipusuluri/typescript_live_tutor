/**
 * TypeScript Zero-to-Practice | 09A Interview Q&A: Basics | Lesson B3: B3. const, readonly and as const
 *
 * ❓ Interview question: What is the difference between const, readonly and as
 * const?  ✅ Answer: const stops a variable from being reassigned (the object
 * it points to can still change). readonly is a compile-time modifier on a
 * property or array that blocks mutation through that reference. as const
 * makes a whole literal deeply readonly with the narrowest literal types.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * This lesson prints nothing: the point is the types, so hover and read the comments.
 *
 * Run:        npx tsx 09A_B3_const_readonly_and_as_const.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const user = { name: "Maya" };       // const stops reassigning the variable, not changing the object
user.name = "Arun";                 // allowed: const doesn't freeze the object

interface P { readonly id: number }  // readonly stops assignment to this property
const p: P = { id: 1 };              // create an object of that type
p.id = 2;                           // error: read-only property

const dirs = ["up", "down"] as const;   // readonly ["up", "down"]
dirs.push("left");                  // error: readonly tuple

export {};  // makes this file a module so names do not clash with other lessons
