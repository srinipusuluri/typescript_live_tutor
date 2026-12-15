/**
 * TypeScript Zero-to-Practice | 02 Functions | Lesson 02: Optional & default parameters
 *
 * Add ? to make a parameter optional (its type then includes undefined), or
 * give it a default value. Optional parameters must come after required ones.
 *
 * Sample output (Node):
 *     Hello, Maya!
 *     Welcome, Arun!
 *     25 1024
 *
 * Run:        npx tsx 02_02_optional_and_default_parameters.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

function greet(name: string, greeting?: string): string {  // greeting is optional
  return (greeting ?? "Hello") + ", " + name + "!";  // use "Hello" when greeting is missing
}
function power(base: number, exp: number = 2): number {  // exp defaults to 2
  return base ** exp;                   // ** means "to the power of"
}

console.log(greet("Maya"));             // uses the default greeting
console.log(greet("Arun", "Welcome"));  // overrides the greeting
console.log(power(5), power(2, 10));    // prints 25 1024

export {};  // makes this file a module so names do not clash with other lessons
