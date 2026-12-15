/**
 * TypeScript Zero-to-Practice | 09A Interview Q&A: Basics | Lesson B4: B4. enum vs union of literals
 *
 * ❓ Interview question: When would you use an enum vs a union of string
 * literals?  ✅ Answer: A string-literal union (type Dir = 'up' | 'down') adds
 * no runtime code, works well with JSON and is easy to use. An enum creates a
 * real runtime object, supports reverse mapping (numeric enums) and a named
 * namespace. Many teams prefer unions or as const objects; use enums when you
 * need the runtime object or interop with existing code.
 *
 * Sample output (Node):
 *     ADMIN info [ 'ADMIN', 'USER' ]
 *
 * Run:        npx tsx 09A_B4_enum_vs_union_of_literals.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

enum Role { Admin = "ADMIN", User = "USER" }       // emits a runtime object
type Level = "debug" | "info" | "error";            // erased at compile time

const r: Role = Role.Admin;              // enum value (exists at runtime)
const l: Level = "info";                 // string literal (checked only at compile time)
console.log(r, l, Object.values(Role));  // print both values and the enum's runtime values

export {};  // makes this file a module so names do not clash with other lessons
