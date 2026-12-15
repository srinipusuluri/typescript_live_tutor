/**
 * TypeScript Zero-to-Practice | 09A Interview Q&A: Basics | Lesson B5: B5. Optional chaining & nullish coalescing
 *
 * ❓ Interview question: What do ?. and ?? do, and how is ?? different from ||?
 * ✅ Answer: ?. short-circuits to undefined if the value before it is null or
 * undefined. ?? returns the right side only when the left is null or
 * undefined. || returns the right side for any falsy value (0, '', false),
 * which can be a bug.
 *
 * Sample output (Node):
 *     50
 *     0
 *     undefined
 *     anonymous
 *
 * Run:        npx tsx 09A_B5_optional_chaining_and_nullish_coalescing.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const settings: { volume?: number; user?: { name?: string } } = { volume: 0 };  // volume is 0 here, which is a real value

console.log(settings.volume || 50);      // 50  (0 is falsy: probably a bug)
console.log(settings.volume ?? 50);      // 0   (only null/undefined fall back)
console.log(settings.user?.name);        // undefined, no crash
console.log(settings.user?.name ?? "anonymous");          // use ?. and then ?? to give a default name

export {};  // makes this file a module so names do not clash with other lessons
