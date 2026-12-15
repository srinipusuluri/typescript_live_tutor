/**
 * TypeScript Zero-to-Practice | 09C Interview Q&A: Advanced | Lesson A6: A6. Variance & strictFunctionTypes
 *
 * ❓ Interview question: What are covariance and contravariance in TypeScript?
 * ✅ Answer: Covariance: a more specific type can be used where a general one
 * is expected (a Dog[] where Animal[] is expected for reading).
 * Contravariance: function parameters work in reverse — a function that
 * accepts Animal can be used where a function accepting Dog is expected, but
 * not the other way round. With strictFunctionTypes the compiler enforces this
 * for function-type parameters.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     animal
 *
 * Run:        npx tsx 09C_A6_variance_and_strictfunctiontypes.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class Animal { name = "animal" }                          // a base class with a name
class Dog extends Animal { bark() { return "woof"; } }    // a subclass with an extra method

type Handler<T> = (value: T) => void;                     // a function type that accepts a value of type T

const handleAnimal: Handler<Animal> = (a) => console.log(a.name);  // a handler that only uses Animal features
const handleDog: Handler<Dog> = (d) => console.log(d.bark());  // a handler that needs a Dog (it calls bark)

const ok: Handler<Dog> = handleAnimal;        // OK: accepts more than needed
const bad: Handler<Animal> = handleDog;       // error: needs a Dog, may get any Animal

ok(new Dog());                                            // handleAnimal safely receives a Dog

export {};  // makes this file a module so names do not clash with other lessons
