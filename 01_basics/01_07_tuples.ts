/**
 * TypeScript Zero-to-Practice | 01 Basics | Lesson 07: Tuples
 *
 * A tuple is an array with a fixed length where each position has its own
 * type. Great for returning several values together, like a coordinate or a
 * [value, error] pair.
 *
 * Sample output (Node):
 *     10 20 Maya 16
 *     [ 1, 9 ]
 *
 * Run:        npx tsx 01_07_tuples.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const point: [number, number] = [10, 20];         // exactly two numbers
const person: [name: string, age: number] = ["Maya", 16];  // labelled tuple: name, then age

const [x, y] = point;          // destructuring
console.log(x, y, person[0], person[1]);          // read positions by index or by variable

function minMax(nums: number[]): [number, number] {  // returns a [min, max] pair
  return [Math.min(...nums), Math.max(...nums)];  // spread the array into Math.min and Math.max
}
console.log(minMax([4, 9, 1, 7]));                // prints the pair [1, 9]

export {};  // makes this file a module so names do not clash with other lessons
