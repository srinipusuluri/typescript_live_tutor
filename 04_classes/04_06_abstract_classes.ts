/**
 * TypeScript Zero-to-Practice | 04 Classes | Lesson 06: Abstract classes
 *
 * An abstract class cannot be instantiated directly; it defines members that
 * subclasses must implement while sharing common code.
 *
 * Sample output (Node):
 *     Circle with area 3.14
 *     Rect with area 6.00
 *
 * Run:        npx tsx 04_06_abstract_classes.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

abstract class Shape {                         // cannot be created directly
  abstract area(): number;                     // subclasses must implement this
  describe(): string { return this.constructor.name + " with area " + this.area().toFixed(2); }  // shared code that calls area()
}
class Circle extends Shape {                   // a concrete shape
  constructor(private r: number) { super(); }  // store the radius
  area() { return Math.PI * this.r ** 2; }     // circle area
}
class Rect extends Shape {                     // another concrete shape
  constructor(private w: number, private h: number) { super(); }  // store width and height
  area() { return this.w * this.h; }           // rectangle area
}

for (const s of [new Circle(1), new Rect(2, 3)]) console.log(s.describe());  // same call, different area logic

export {};  // makes this file a module so names do not clash with other lessons
