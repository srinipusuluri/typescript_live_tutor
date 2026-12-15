/**
 * TypeScript Zero-to-Practice | 06 Utility & advanced types | Lesson 09: typeof & indexed access types
 *
 * typeof in a type position captures the type of an existing value. Indexed
 * access T[K] looks up a property's type. Together they derive types from real
 * data.
 *
 * Sample output (Node):
 *     3000 x
 *     host
 *
 * Run:        npx tsx 06_09_typeof_and_indexed_access_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const config = {              // a real value to derive types from
  host: "localhost",          // string property
  port: 8080,                 // number property
  tags: ["a", "b"],           // string array property
};
type Config = typeof config;  // the type of the whole object
type Port = Config["port"];            // number
type Tag = Config["tags"][number];     // string

const p: Port = 3000;         // any number fits, not just 8080
const t: Tag = "x";           // any string fits
console.log(p, t);            // prints 3000 x

type KeyNames = keyof Config;          // "host" | "port" | "tags"
const k: KeyNames = "host";   // must be a property name of config
console.log(k);               // prints host

export {};  // makes this file a module so names do not clash with other lessons
