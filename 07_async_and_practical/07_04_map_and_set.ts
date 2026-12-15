/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 04: Map and Set
 *
 * Map holds key-value pairs where keys can be any type; Set holds unique
 * values. Both are generic and keep insertion order.
 *
 * Sample output (Node):
 *     16 false 2
 *     Maya 16
 *     Arun 18
 *     [ 1, 2, 3, 4 ] 4
 *     intersection: [ 2, 3 ]
 *
 * Run:        npx tsx 07_04_map_and_set.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const ages = new Map<string, number>();                   // a Map from name (string) to age (number)
ages.set("Maya", 16).set("Arun", 18);                     // set() returns the Map, so calls can be chained
console.log(ages.get("Maya"), ages.has("Lee"), ages.size);  // read a value, test for a key, count the entries
for (const [name, age] of ages) console.log(name, age);   // loop over the [key, value] pairs

const unique = new Set<number>([1, 2, 2, 3, 3, 3]);       // a Set keeps only unique values
unique.add(4);                                            // add one more value
console.log([...unique], unique.size);                    // spread the Set into an array; size counts unique items

const a = new Set([1, 2, 3]), b = new Set([2, 3, 4]);     // two sets of numbers
console.log("intersection:", [...a].filter((x) => b.has(x)));  // keep the values that appear in both sets

export {};  // makes this file a module so names do not clash with other lessons
