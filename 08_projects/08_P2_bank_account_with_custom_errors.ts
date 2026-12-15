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

class InsufficientFundsError extends Error {
  constructor(public needed: number, public available: number) {
    super("Need " + needed + " but only " + available + " available");
    this.name = "InsufficientFundsError";
  }
}

type Transaction =
  | { type: "deposit"; amount: number }
  | { type: "withdraw"; amount: number };

class Account {
  private balance = 0;
  private history: Transaction[] = [];
  constructor(public readonly owner: string) {}

  deposit(amount: number): void {
    if (amount <= 0) throw new RangeError("Deposit must be positive");
    this.balance += amount;
    this.history.push({ type: "deposit", amount });
  }
  withdraw(amount: number): void {
    if (amount > this.balance) throw new InsufficientFundsError(amount, this.balance);
    this.balance -= amount;
    this.history.push({ type: "withdraw", amount });
  }
  get total(): number { return this.balance; }
  statement(): string[] {
    return this.history.map((t) => (t.type === "deposit" ? "+" : "-") + t.amount);
  }
}

const acc = new Account("Maya");
acc.deposit(100);
acc.withdraw(30);
try {
  acc.withdraw(500);
} catch (e) {
  if (e instanceof InsufficientFundsError) console.log(e.name + ": " + e.message);
}
console.log(acc.owner, acc.total, acc.statement());

export {};  // makes this file a module so names do not clash with other lessons
