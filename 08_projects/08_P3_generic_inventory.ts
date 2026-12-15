/**
 * TypeScript Zero-to-Practice | 08 Projects | Lesson P3: P3. Generic inventory
 *
 * A reusable inventory that works for any item with a sku, quantity and price.
 * Uses generics with constraints, Map for fast lookup and reduce for totals.
 *
 * Sample output (Node):
 *     sold 4 of L2: false | sold 1 of L2: true
 *     value: 8700
 *     low stock: [ 'Zeta' ]
 *
 * Run:        npx tsx 08_P3_generic_inventory.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Item { sku: string; qty: number; price: number }

class Inventory<T extends Item> {
  private items = new Map<string, T>();

  add(item: T): void {
    const existing = this.items.get(item.sku);
    if (existing) existing.qty += item.qty;
    else this.items.set(item.sku, { ...item });
  }
  remove(sku: string, qty: number): boolean {
    const item = this.items.get(sku);
    if (!item || item.qty < qty) return false;
    item.qty -= qty;
    return true;
  }
  totalValue(): number {
    return [...this.items.values()].reduce((sum, i) => sum + i.qty * i.price, 0);
  }
  lowStock(threshold: number): T[] {
    return [...this.items.values()].filter((i) => i.qty <= threshold);
  }
}

interface Laptop extends Item { brand: string }
const inv = new Inventory<Laptop>();
inv.add({ sku: "L1", qty: 5, price: 900, brand: "Acme" });
inv.add({ sku: "L2", qty: 2, price: 1500, brand: "Zeta" });
inv.add({ sku: "L1", qty: 3, price: 900, brand: "Acme" });
console.log("sold 4 of L2:", inv.remove("L2", 4), "| sold 1 of L2:", inv.remove("L2", 1));
console.log("value:", inv.totalValue());
console.log("low stock:", inv.lowStock(2).map((i) => i.brand));

export {};  // makes this file a module so names do not clash with other lessons
