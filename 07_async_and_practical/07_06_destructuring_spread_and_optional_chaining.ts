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

interface Profile { name: string; address?: { city: string; zip?: string } }
const p: Profile = { name: "Maya", address: { city: "Paris" } };

const { name, address: { city } = { city: "?" } } = p;
console.log(name, city);

const updated = { ...p, name: "Maya L." };
console.log(updated.name, p.name);

console.log(p.address?.zip ?? "no zip");
const q: Profile = { name: "Arun" };
console.log(q.address?.city ?? "unknown city");

export {};  // makes this file a module so names do not clash with other lessons
