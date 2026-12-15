/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 06: Destructuring, spread & optional chaining
 *
 * Modern syntax keeps code short: destructuring pulls values out of objects
 * and arrays, spread copies and merges, ?. safely navigates possibly-missing
 * properties and ?? supplies defaults.
 *
 * Sample output (Node):
 *     Maya Paris
 *     Maya L. Maya
 *     no zip
 *     unknown city
 *
 * Run:        npx tsx 07_06_destructuring_spread_and_optional_chaining.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Profile { name: string; address?: { city: string; zip?: string } }  // address and zip are optional properties
const p: Profile = { name: "Maya", address: { city: "Paris" } };  // no zip is given

const { name, address: { city } = { city: "?" } } = p;    // destructure name and city, with a default when address is missing
console.log(name, city);                                  // print the two extracted values

const updated = { ...p, name: "Maya L." };                // copy p and override the name
console.log(updated.name, p.name);                        // the copy changed, the original did not

console.log(p.address?.zip ?? "no zip");                  // optional chaining plus a default: prints "no zip"
const q: Profile = { name: "Arun" };                      // a profile without an address
console.log(q.address?.city ?? "unknown city");           // address is undefined, so the default text is used

export {};  // makes this file a module so names do not clash with other lessons
