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

type OrderState = "created" | "paid" | "shipped" | "delivered" | "cancelled";

const transitions: Record<OrderState, OrderState[]> = {
  created: ["paid", "cancelled"],
  paid: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

class Order {
  private state: OrderState = "created";
  private log: string[] = ["created"];

  move(next: OrderState): this {
    if (!transitions[this.state].includes(next)) {
      throw new Error("Illegal transition: " + this.state + " -> " + next);
    }
    this.state = next;
    this.log.push(next);
    return this;
  }
  get current(): OrderState { return this.state; }
  get history(): string { return this.log.join(" > "); }
}

const order = new Order();
order.move("paid").move("shipped").move("delivered");
console.log(order.current, "|", order.history);

try { new Order().move("shipped"); } catch (e) { console.log((e as Error).message); }

export {};  // makes this file a module so names do not clash with other lessons
