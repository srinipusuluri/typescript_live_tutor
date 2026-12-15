/**
 * TypeScript Zero-to-Practice | 04 Classes | Lesson 05: Inheritance
 *
 * A subclass extends a parent class to reuse and specialise behaviour. Call
 * super() in the constructor and use override to make intentional method
 * replacements explicit.
 *
 * Sample output (Node):
 *     Rex barks
 *     sit, roll
 *     true
 *
 * Run:        npx tsx 04_05_inheritance.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class Animal {                              // parent class
  constructor(protected name: string) {}    // protected: visible to subclasses
  speak(): string { return this.name + " makes a sound"; }  // default behaviour
}
class Dog extends Animal {                  // Dog inherits from Animal
  constructor(name: string, private tricks: string[] = []) { super(name); }  // super() runs the parent constructor
  override speak(): string { return this.name + " barks"; }  // replace the parent method
  showTricks() { return this.tricks.join(", "); }  // a method only Dog has
}

const d = new Dog("Rex", ["sit", "roll"]);  // create a dog with two tricks
console.log(d.speak());                     // prints Rex barks
console.log(d.showTricks());                // prints sit, roll
console.log(d instanceof Animal);           // true: a Dog is also an Animal

export {};  // makes this file a module so names do not clash with other lessons
