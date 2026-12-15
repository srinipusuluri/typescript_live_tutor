/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 09: Type narrowing
 *
 * Narrowing refines a broad type to a specific one using checks: typeof,
 * instanceof, the in operator, equality and truthiness. The compiler follows
 * your logic.
 *
 * Sample output (Node):
 *     string of 5
 *     number 3.1
 *     date 1969
 *     array with 2 items
 *     nothing
 *     meow!
 *
 * Run:        npx tsx 03_09_type_narrowing.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function info(x: string | number | Date | string[] | null) {  // five possible input types
  if (x === null) return "nothing";            // equality check removes null
  if (typeof x === "string") return "string of " + x.length;  // typeof narrows to string
  if (typeof x === "number") return "number " + x.toFixed(1);  // typeof narrows to number
  if (x instanceof Date) return "date " + x.getFullYear();  // instanceof narrows to Date
  return "array with " + x.length + " items";  // only the string array is left
}
console.log(info("hello"));                    // string branch
console.log(info(3.14159));                    // number branch
console.log(info(new Date(0)));                // Date branch
console.log(info(["a", "b"]));                 // array branch
console.log(info(null));                       // null branch

type Cat = { meow(): void }; type Dog = { bark(): void };  // two shapes with different methods
function speak(p: Cat | Dog) { if ("meow" in p) p.meow(); else p.bark(); }  // the in operator tells them apart
speak({ meow: () => console.log("meow!") });   // an object with meow counts as a Cat

export {};  // makes this file a module so names do not clash with other lessons
