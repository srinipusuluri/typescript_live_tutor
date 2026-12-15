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

interface Order { id: number; total: number; paid: boolean }  // the shape of one order
const orders: Order[] = [                                 // an array of Order objects
  { id: 1, total: 30, paid: true },                       // a paid order
  { id: 2, total: 55, paid: false },                      // an unpaid order
  { id: 3, total: 20, paid: true },                       // another paid order
];

const totals = orders.map((o) => o.total);                  // number[]
const paid = orders.filter((o) => o.paid);                  // Order[]
const revenue = paid.reduce((sum, o) => sum + o.total, 0);  // number
const big = orders.find((o) => o.total > 50);               // Order | undefined
console.log(totals, revenue, big?.id);                    // print the totals, the revenue and the id of the big order (if any)

const maybe: (string | undefined)[] = ["a", undefined, "b"];  // an array that may contain undefined values
const defined = maybe.filter((x): x is string => x !== undefined);  // type guard: keep only the strings
console.log(defined);                                     // prints the strings only, typed as string[]

export {};  // makes this file a module so names do not clash with other lessons
