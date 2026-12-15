/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 01: Promises
 *
 * A Promise represents a value that will arrive later. Promise<T> tells
 * TypeScript what type the promise resolves to, and then() and catch() are
 * typed accordingly.
 *
 * Sample output (Node):
 *     score: 40
 *     done
 *
 * Run:        npx tsx 07_01_promises.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function fetchScore(name: string): Promise<number> {
  return new Promise((resolve, reject) => {
    setTimeout(() => (name ? resolve(name.length * 10) : reject(new Error("no name"))), 50);
  });
}

fetchScore("Maya")
  .then((s) => console.log("score:", s))
  .catch((e: Error) => console.log("error:", e.message))
  .finally(() => console.log("done"));

export {};  // makes this file a module so names do not clash with other lessons
