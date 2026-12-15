/**
 * TypeScript Zero-to-Practice | 08 Projects | Lesson P2: P2. Bank account with custom errors
 *
 * Model a bank account with validation, a transaction history and custom error
 * classes. Shows encapsulation, discriminated unions and safe error handling.
 *
 * Sample output (Node):
 *     InsufficientFundsError: Need 500 but only 70 available
 *     Maya 70 [ '+100', '-30' ]
 *
 * Run:        npx tsx 08_P2_bank_account_with_custom_errors.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class InsufficientFundsError extends Error {              // a custom error for withdrawals that are too large
  constructor(public needed: number, public available: number) {  // public parameters become properties automatically
    super("Need " + needed + " but only " + available + " available");  // build a clear error message
    this.name = "InsufficientFundsError";                 // set a readable error name
  }
}

type Transaction =                                        // every kind of transaction that can be recorded
  | { type: "deposit"; amount: number }                   // a deposit with an amount
  | { type: "withdraw"; amount: number };                 // a withdrawal with an amount

class Account {                                           // a bank account class
  private balance = 0;                                    // private: the balance cannot be changed from outside
  private history: Transaction[] = [];                    // a log of all transactions
  constructor(public readonly owner: string) {}           // readonly owner is set once in the constructor

  deposit(amount: number): void {                         // add money to the account
    if (amount <= 0) throw new RangeError("Deposit must be positive");  // reject zero or negative amounts
    this.balance += amount;                               // increase the balance
    this.history.push({ type: "deposit", amount });       // record the deposit
  }
  withdraw(amount: number): void {                        // take money out of the account
    if (amount > this.balance) throw new InsufficientFundsError(amount, this.balance);  // reject withdrawals larger than the balance
    this.balance -= amount;                               // decrease the balance
    this.history.push({ type: "withdraw", amount });      // record the withdrawal
  }
  get total(): number { return this.balance; }            // read-only property for the current balance
  statement(): string[] {                                 // describe every transaction as text
    return this.history.map((t) => (t.type === "deposit" ? "+" : "-") + t.amount);  // + for a deposit, - for a withdrawal, then the amount
  }
}

const acc = new Account("Maya");                          // open an account for Maya
acc.deposit(100);                                         // put in 100
acc.withdraw(30);                                         // take out 30, leaving 70
try {                                                     // try an impossible withdrawal
  acc.withdraw(500);                                      // 500 is more than the balance, so this throws
} catch (e) {                                             // catch the error
  if (e instanceof InsufficientFundsError) console.log(e.name + ": " + e.message);  // use the custom error type to read its name and message
}
console.log(acc.owner, acc.total, acc.statement());       // print the owner, the balance and the statement

export {};  // makes this file a module so names do not clash with other lessons
