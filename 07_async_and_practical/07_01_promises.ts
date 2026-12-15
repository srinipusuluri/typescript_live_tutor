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

function delay(ms: number): Promise<void> {               // returns a Promise that resolves after ms milliseconds
  return new Promise((resolve) => setTimeout(resolve, ms));  // wrap setTimeout inside a Promise
}
function fetchScore(name: string): Promise<number> {      // resolves with a score, or rejects when no name is given
  return new Promise((resolve, reject) => {               // the executor receives resolve and reject callbacks
    setTimeout(() => (name ? resolve(name.length * 10) : reject(new Error("no name"))), 50);  // after 50 ms: resolve with a score, or reject with an Error
  });
}

fetchScore("Maya")                                        // start the asynchronous call
  .then((s) => console.log("score:", s))                  // runs when the promise resolves
  .catch((e: Error) => console.log("error:", e.message))  // runs when the promise rejects
  .finally(() => console.log("done"));                    // runs either way, last

export {};  // makes this file a module so names do not clash with other lessons
