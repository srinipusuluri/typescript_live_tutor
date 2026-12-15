/**
 * TypeScript Zero-to-Practice | 05 Generics | Lesson 02: Generic interfaces & types
 *
 * Interfaces and type aliases can take type parameters too, so a single
 * definition describes many concrete shapes, like API responses or containers.
 *
 * Sample output (Node):
 *     Maya 9.5
 *     { value: 7 }
 *
 * Run:        npx tsx 05_02_generic_interfaces_and_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface ApiResponse<T> {                        // T is the type of the payload
  ok: boolean;                                    // success flag
  data: T;                                        // payload of type T
}
interface User { id: number; name: string }       // one possible payload
interface Product { sku: string; price: number }  // another possible payload

const u: ApiResponse<User> = { ok: true, data: { id: 1, name: "Maya" } };  // data must be a User
const p: ApiResponse<Product[]> = { ok: true, data: [{ sku: "A1", price: 9.5 }] };  // data must be a list of products
console.log(u.data.name, p.data[0].price);        // both are fully typed

type Box<T> = { value: T };                       // generic type alias
const box: Box<number> = { value: 7 };            // value must be a number
console.log(box);                                 // print the box

export {};  // makes this file a module so names do not clash with other lessons
