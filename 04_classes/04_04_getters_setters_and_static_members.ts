/**
 * TypeScript Zero-to-Practice | 04 Classes | Lesson 04: Getters, setters & static members
 *
 * Getters and setters run code when a property is read or written. static
 * members belong to the class itself rather than to instances.
 *
 * Sample output (Node):
 *     25 77
 *     100 2
 *
 * Run:        npx tsx 04_04_getters_setters_and_static_members.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class Temperature {  // a class with a static member, a getter and a setter
  static instances = 0;                // shared by the whole class
  private _celsius = 0;                // backing field for celsius

  constructor(c: number) { this.celsius = c; Temperature.instances++; }  // uses the setter, then counts instances

  get celsius(): number { return this._celsius; }  // getter: read like a property
  set celsius(v: number) {             // setter: runs on assignment
    if (v < -273.15) throw new Error("below absolute zero");  // reject impossible temperatures
    this._celsius = v;                 // save the valid value
  }
  get fahrenheit(): number { return this._celsius * 9 / 5 + 32; }  // computed on every read
  static fromF(f: number) { return new Temperature((f - 32) * 5 / 9); }  // factory: build from Fahrenheit
}

const t = new Temperature(25);         // start at 25 degrees C
console.log(t.celsius, t.fahrenheit);  // prints 25 77
console.log(Temperature.fromF(212).celsius, Temperature.instances);  // prints 100 2

export {};  // makes this file a module so names do not clash with other lessons
