/**
 * TypeScript Zero-to-Practice | 08 Projects | Lesson P5: P5. Order state machine
 *
 * Model an order lifecycle where only legal transitions are allowed. The state
 * names and the transition table are fully typed, so an illegal move is
 * caught.
 *
 * Sample output (Node):
 *     delivered | created > paid > shipped > delivered
 *     Illegal transition: created -> shipped
 *
 * Run:        npx tsx 08_P5_order_state_machine.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type OrderState = "created" | "paid" | "shipped" | "delivered" | "cancelled";  // every state an order can be in

const transitions: Record<OrderState, OrderState[]> = {   // which states an order may move to from each state
  created: ["paid", "cancelled"],                         // a new order can be paid or cancelled
  paid: ["shipped", "cancelled"],                         // a paid order can be shipped or cancelled
  shipped: ["delivered"],                                 // a shipped order can only be delivered
  delivered: [],                                          // delivered is a final state
  cancelled: [],                                          // cancelled is a final state
};

class Order {                                             // an order that follows the state rules
  private state: OrderState = "created";                  // private: the state can only change through move()
  private log: string[] = ["created"];                    // keeps the history of states

  move(next: OrderState): this {                          // move to the next state; returns this so calls can be chained
    if (!transitions[this.state].includes(next)) {        // check that the move is allowed
      throw new Error("Illegal transition: " + this.state + " -> " + next);  // illegal move: throw an error
    }
    this.state = next;                                    // legal move: change the state
    this.log.push(next);                                  // record it in the history
    return this;                                          // return the order itself (enables chaining)
  }
  get current(): OrderState { return this.state; }        // read-only view of the current state
  get history(): string { return this.log.join(" > "); }  // the history as text, for example "created > paid"
}

const order = new Order();                                // create a new order (state: created)
order.move("paid").move("shipped").move("delivered");     // chain three legal moves
console.log(order.current, "|", order.history);           // print the final state and the history

try { new Order().move("shipped"); } catch (e) { console.log((e as Error).message); }  // an illegal move throws; print the error message

export {};  // makes this file a module so names do not clash with other lessons
