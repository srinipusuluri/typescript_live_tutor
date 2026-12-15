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

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

async function runLimited<T>(tasks: (() => Promise<T>)[], limit: number): Promise<T[]> {
  const results: T[] = new Array(tasks.length);
  let next = 0;
  async function worker(id: number): Promise<void> {
    while (next < tasks.length) {
      const i = next++;
      results[i] = await tasks[i]();
      console.log("worker " + id + " finished task " + i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, (_, i) => worker(i + 1)));
  return results;
}

const tasks = [40, 10, 30, 20, 10].map((ms, i) => async () => {
  await sleep(ms);
  return "result-" + i;
});

const out = await runLimited(tasks, 2);
console.log(out);

export {};  // makes this file a module so names do not clash with other lessons
