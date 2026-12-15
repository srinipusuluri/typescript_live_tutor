/**
 * TypeScript Zero-to-Practice | 04 Classes | Lesson 03: Parameter properties
 *
 * Adding a modifier to a constructor parameter declares and assigns the
 * property in one step. It removes lots of boilerplate.
 *
 * Sample output (Node):
 *     3 4
 *     pt(3, 4)
 *
 * Run:        npx tsx 04_03_parameter_properties.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class Point {                      // a 2D point
  constructor(                     // modifiers below create the properties
    public readonly x: number,     // public and cannot be reassigned
    public readonly y: number,     // public and cannot be reassigned
    private label: string = "pt",  // private, with a default value
  ) {}                             // empty body: assignment is automatic

  toString(): string { return this.label + "(" + this.x + ", " + this.y + ")"; }  // used when converted to a string
}

const p = new Point(3, 4);         // label defaults to "pt"
console.log(p.x, p.y);             // prints 3 4
console.log(String(p));            // String() calls toString

export {};  // makes this file a module so names do not clash with other lessons
