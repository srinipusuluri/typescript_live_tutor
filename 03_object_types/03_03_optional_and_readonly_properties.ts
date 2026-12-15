/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 03: Optional & readonly properties
 *
 * Mark a property optional with ? and immutable with readonly. The compiler
 * blocks assignment to readonly properties after creation.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     No description
 *
 * Run:        npx tsx 03_03_optional_and_readonly_properties.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Product {                               // shape of a product
  readonly id: number;                            // cannot change after creation
  name: string;                                   // can be changed
  description?: string;                           // may be left out
}

const item: Product = { id: 1, name: "Laptop" };  // description is omitted
item.name = "Gaming Laptop";   // OK
item.id = 2;                   // error: read-only property

console.log(item.description ?? "No description");  // fallback when description is missing

export {};  // makes this file a module so names do not clash with other lessons
