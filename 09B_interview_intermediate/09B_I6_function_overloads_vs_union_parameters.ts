/**
 * TypeScript Zero-to-Practice | 09B Interview Q&A: Intermediate | Lesson I6: I6. Function overloads vs union parameters
 *
 * ❓ Interview question: When do you use overloads instead of a union
 * parameter?  ✅ Answer: Use a union when the return type does not depend on
 * the input. Use overloads when each input shape maps to a different return
 * type, so callers get the precise type. Only the overload signatures are
 * visible; the implementation signature is hidden.
 *
 * Sample output (Node):
 *     43 [ 2, 4 ]
 *
 * Run:        npx tsx 09B_I6_function_overloads_vs_union_parameters.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function parse(input: string): number;                    // overload 1: a string gives a number
function parse(input: string[]): number[];                // overload 2: a string array gives a number array
function parse(input: string | string[]): number | number[] {  // the implementation signature handles both cases
  return Array.isArray(input) ? input.map(Number) : Number(input);  // convert one value or map over the array
}

const one = parse("42");            // number
const many = parse(["1", "2"]);     // number[]
console.log(one + 1, many.map((n) => n * 2));             // prints 43 and [2, 4]

export {};  // makes this file a module so names do not clash with other lessons
