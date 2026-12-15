/**
 * TypeScript Zero-to-Practice | 04 Classes | Lesson 02: public, private & protected
 *
 * Access modifiers control who can touch a member. public (default) is open;
 * private is only the class; protected also allows subclasses. TypeScript also
 * supports truly private #fields at runtime.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     100 true
 *     100
 *
 * Run:        npx tsx 04_02_public_private_and_protected.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class BankAccount {  // a class with a TypeScript-private and a #private field
  private balance = 0;                   // TypeScript-only privacy
  #pin = "1234";                // real runtime privacy

  deposit(n: number) { if (n > 0) this.balance += n; }  // public method; ignores amounts of 0 or less
  getBalance() { return this.balance; }  // read-only view of the balance
  checkPin(p: string) { return p === this.#pin; }  // compare with the private PIN
}

const acc = new BankAccount();           // create an account
acc.deposit(100);                        // balance is now 100
console.log(acc.getBalance(), acc.checkPin("1234"));  // prints 100 true
console.log(acc.balance);        // error: 'balance' is private

export {};  // makes this file a module so names do not clash with other lessons
