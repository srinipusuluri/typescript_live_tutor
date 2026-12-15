/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 06: Union types
 *
 * A union (A | B) means a value may be either type. You can only use what is
 * common to both until you narrow it with a check.
 *
 * Sample output (Node):
 *     string id: ABC
 *     number id: 42
 *     [ 1, 'two', 3 ]
 *
 * Run:        npx tsx 03_06_union_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type ID = string | number;                        // either a string or a number

function printId(id: ID) {                        // accepts both kinds
  if (typeof id === "string") {                   // narrow with typeof
    console.log("string id:", id.toUpperCase());  // only strings have toUpperCase
  } else {                                        // the only type left is number
    console.log("number id:", id.toFixed(0));     // only numbers have toFixed
  }
}
printId("abc");                                   // takes the string branch
printId(42);                                      // takes the number branch

const values: (string | number)[] = [1, "two", 3];  // array that can mix both types
console.log(values);                              // print the mixed array

export {};  // makes this file a module so names do not clash with other lessons
