/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 03: Record
 *
 * Record<Keys, Value> builds an object type whose keys come from a union and
 * whose values share one type. It guarantees you provide an entry for every
 * key.
 *
 * Sample output (Node):
 *     [ 'read', 'write' ]
 *     [ [ 'Maya', 16 ], [ 'Arun', 18 ] ]
 *
 * Run:        npx tsx 06_03_record.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Role = "admin" | "editor" | "viewer";     // the allowed keys

const permissions: Record<Role, string[]> = {  // every Role needs an entry
  admin: ["read", "write", "delete"],          // admin can do everything
  editor: ["read", "write"],                   // editor can read and write
  viewer: ["read"],                            // viewer can only read
};
console.log(permissions.editor);               // look up one role

const ages: Record<string, number> = { Maya: 16, Arun: 18 };  // any string key, number value
console.log(Object.entries(ages));             // convert to [key, value] pairs

export {};  // makes this file a module so names do not clash with other lessons
