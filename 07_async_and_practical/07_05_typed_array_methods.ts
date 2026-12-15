/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 05: Typed array methods
 *
 * map, filter, reduce, find, some, every and sort are fully generic, so the
 * result types follow your callbacks. This is where TypeScript's inference
 * really shines.
 *
 * Sample output (Node):
 *     [ 30, 55, 20 ] 50 2
 *     [ 'a', 'b' ]
 *
 * Run:        npx tsx 07_05_typed_array_methods.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Order { id: number; total: number; paid: boolean }
const orders: Order[] = [
  { id: 1, total: 30, paid: true },
  { id: 2, total: 55, paid: false },
  { id: 3, total: 20, paid: true },
];

const totals = orders.map((o) => o.total);                  // number[]
const paid = orders.filter((o) => o.paid);                  // Order[]
const revenue = paid.reduce((sum, o) => sum + o.total, 0);  // number
const big = orders.find((o) => o.total > 50);               // Order | undefined
console.log(totals, revenue, big?.id);

const maybe: (string | undefined)[] = ["a", undefined, "b"];
const defined = maybe.filter((x): x is string => x !== undefined);
console.log(defined);

export {};  // makes this file a module so names do not clash with other lessons
