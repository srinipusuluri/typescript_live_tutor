/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 02: async / await
 *
 * async functions always return a Promise; await pauses until a promise
 * settles. The code reads top to bottom like synchronous code while remaining
 * non-blocking.
 *
 * Sample output (Node):
 *     sequential: { id: 1, name: 'User1' }
 *     parallel: User2 User3 User4
 *
 * Run:        npx tsx 07_02_async_await.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));  // helper: a Promise that resolves after ms milliseconds

async function getUser(id: number): Promise<{ id: number; name: string }> {  // an async function always returns a Promise
  await sleep(30);                                        // pause here for 30 ms without blocking other code
  return { id, name: "User" + id };                       // the returned value becomes the Promise result
}

async function main() {                                   // another async function that uses await
  const one = await getUser(1);                           // wait for one result before continuing
  console.log("sequential:", one);                        // print the single user

  const [a, b, c] = await Promise.all([getUser(2), getUser(3), getUser(4)]);  // run three calls at the same time and wait for all of them
  console.log("parallel:", a.name, b.name, c.name);       // print the three names
}
await main();   // top-level await is supported here

export {};  // makes this file a module so names do not clash with other lessons
