/**
 * TypeScript Zero-to-Practice | 08 Projects | Lesson P6: P6. Async task runner with concurrency limit
 *
 * Run many async tasks but only a few at a time, collecting results in order.
 * A realistic pattern for API calls and file processing, built with generics
 * and Promise.
 *
 * Sample output (Node):
 *     worker 2 finished task 1
 *     worker 1 finished task 0
 *     worker 2 finished task 2
 *     worker 2 finished task 4
 *     worker 1 finished task 3
 *     [ 'result-0', 'result-1', 'result-2', 'result-3', 'result-4' ]
 *
 * Run:        npx tsx 08_P6_async_task_runner_with_concurrency_limit.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));  // helper: a Promise that resolves after ms milliseconds

async function runLimited<T>(tasks: (() => Promise<T>)[], limit: number): Promise<T[]> {  // run all tasks, but only `limit` of them at the same time
  const results: T[] = new Array(tasks.length);           // an array to keep results in the original task order
  let next = 0;                                           // index of the next task to start
  async function worker(id: number): Promise<void> {      // a worker keeps taking tasks until none are left
    while (next < tasks.length) {                         // repeat while there are tasks left
      const i = next++;                                   // take the next task number
      results[i] = await tasks[i]();                      // run the task and save its result in the right slot
      console.log("worker " + id + " finished task " + i);  // show which worker finished which task
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, (_, i) => worker(i + 1)));  // start the workers and wait until all are done
  return results;                                         // return the results in order
}

const tasks = [40, 10, 30, 20, 10].map((ms, i) => async () => {  // five tasks that wait 40, 10, 30, 20 and 10 ms
  await sleep(ms);                                        // simulate work by waiting
  return "result-" + i;                                   // each task returns a result label
});

const out = await runLimited(tasks, 2);                   // run them with at most 2 at a time
console.log(out);                                         // print the results in task order

export {};  // makes this file a module so names do not clash with other lessons
