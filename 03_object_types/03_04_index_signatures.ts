/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 04: Index signatures
 *
 * When you don't know property names in advance (like a dictionary), use an
 * index signature: [key: string]: ValueType. Every property must then match
 * the value type.
 *
 * Sample output (Node):
 *     Maya -> 92
 *     Arun -> 85
 *     Lee -> 78
 *     Total students: 3
 *
 * Run:        npx tsx 03_04_index_signatures.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Scores {                              // a dictionary-like type
  [student: string]: number;                    // any string key, number value
}
const scores: Scores = { Maya: 92, Arun: 85 };  // initial entries
scores["Lee"] = 78;                             // new keys can be added

for (const name in scores) {                    // loop over the keys
  console.log(name, "->", scores[name]);        // look up each score
}
console.log("Total students:", Object.keys(scores).length);  // count the keys: 3

export {};  // makes this file a module so names do not clash with other lessons
