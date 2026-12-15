/**
 * TypeScript Zero-to-Practice | 05 Generics | Lesson 05: Generic classes
 *
 * Classes can be generic too. A Stack<T> or Queue<T> works for any element
 * type while preventing you from mixing types.
 *
 * Sample output (Node):
 *     3 2 2
 *     a undefined
 *
 * Run:        npx tsx 05_05_generic_classes.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class Stack<T> {                                  // T is the item type
  private items: T[] = [];                        // hidden storage
  push(item: T): void { this.items.push(item); }  // add to the top
  pop(): T | undefined { return this.items.pop(); }  // remove and return the top item
  peek(): T | undefined { return this.items[this.items.length - 1]; }  // look at the top without removing it
  get size(): number { return this.items.length; }  // number of items
}

const nums = new Stack<number>();                 // a stack of numbers only
nums.push(1); nums.push(2); nums.push(3);         // push 1, 2, 3
console.log(nums.pop(), nums.peek(), nums.size);  // prints 3 2 2

const words = new Stack<string>();                // a stack of strings
words.push("a");                                  // push one item
console.log(words.pop(), words.pop());            // second pop is undefined

export {};  // makes this file a module so names do not clash with other lessons
