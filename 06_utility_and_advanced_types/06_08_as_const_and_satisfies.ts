/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 08: as const & satisfies
 *
 * as const makes a value deeply readonly with literal types. satisfies checks
 * a value against a type without widening it, so you keep the precise inferred
 * type and still get validation.
 *
 * Sample output (Node):
 *     about 3
 *     [ 1, 0, 0 ]
 *     #00FF00
 *
 * Run:        npx tsx 06_08_as_const_and_satisfies.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const routes = ["home", "about", "contact"] as const;  // readonly tuple of exact strings
type Route = typeof routes[number];         // "home" | "about" | "contact"
const r: Route = "about";       // must be one of the routes
console.log(r, routes.length);  // prints the route and the count: about 3

type Palette = Record<string, string | number[]>;  // allowed value types
const colors = {                // object to validate
  red: [255, 0, 0],             // an RGB array
  green: "#00ff00",             // a hex string
} satisfies Palette;            // check the type without widening it

console.log(colors.red.map((v) => v / 255));   // still known as number[]
console.log(colors.green.toUpperCase());       // still known as string

export {};  // makes this file a module so names do not clash with other lessons
