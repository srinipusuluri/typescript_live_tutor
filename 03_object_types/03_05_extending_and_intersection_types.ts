/**
 * TypeScript Zero-to-Practice | 03 Object types | Lesson 05: Extending & intersection types
 *
 * Build bigger types from smaller ones. Interfaces use extends; type aliases
 * use & (intersection). The result must satisfy all parts.
 *
 * Sample output (Node):
 *     { name: 'Maya', age: 30, company: 'Acme' }
 *     Hi 1970-01-01T00:00:00.000Z
 *
 * Run:        npx tsx 03_05_extending_and_intersection_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Person { name: string; age: number }  // base interface
interface Employee extends Person { company: string }  // adds company to Person

type Timestamped = { createdAt: Date };         // type with a creation date
type Post = { title: string } & Timestamped;    // & requires both shapes

const e: Employee = { name: "Maya", age: 30, company: "Acme" };  // needs name, age and company
const post: Post = { title: "Hi", createdAt: new Date(0) };  // needs title and createdAt
console.log(e);                                 // print the whole object
console.log(post.title, post.createdAt.toISOString());  // Date method formats the timestamp

export {};  // makes this file a module so names do not clash with other lessons
