/**
 * TypeScript Zero-to-Practice | 04 Classes | Lesson 01: Classes
 *
 * A class is a blueprint for objects with properties and methods. TypeScript
 * requires you to declare the properties and checks every use. The constructor
 * runs when you create an instance with new.
 *
 * Sample output (Node):
 *     Maya average: 85
 *
 * Run:        npx tsx 04_01_classes.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class Student {                                // blueprint for a student
  name: string;                                // declared property
  grades: number[] = [];                       // starts as an empty array

  constructor(name: string) {                  // runs on new Student(...)
    this.name = name;                          // store the argument on the object
  }
  addGrade(g: number): void { this.grades.push(g); }  // record one grade
  average(): number {                          // compute the mean grade
    return this.grades.reduce((a, b) => a + b, 0) / this.grades.length;  // sum the grades, divide by the count
  }
}

const s = new Student("Maya");                 // create an instance
s.addGrade(90); s.addGrade(80);                // add two grades
console.log(s.name, "average:", s.average());  // prints an average of 85

export {};  // makes this file a module so names do not clash with other lessons
