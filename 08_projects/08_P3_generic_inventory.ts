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

interface Item { sku: string; qty: number; price: number }  // every inventory item has a sku, a quantity and a price

class Inventory<T extends Item> {                         // a generic inventory: T can be Item or any subtype of Item
  private items = new Map<string, T>();                   // private Map from sku to item

  add(item: T): void {                                    // add stock for an item
    const existing = this.items.get(item.sku);            // look for an item with the same sku
    if (existing) existing.qty += item.qty;               // already stocked: increase the quantity
    else this.items.set(item.sku, { ...item });           // new sku: store a copy of the item
  }
  remove(sku: string, qty: number): boolean {             // take stock out; true if enough was available
    const item = this.items.get(sku);                     // look up the item
    if (!item || item.qty < qty) return false;            // unknown sku or not enough stock: fail
    item.qty -= qty;                                      // reduce the quantity
    return true;                                          // report success
  }
  totalValue(): number {                                  // total money value of everything in stock
    return [...this.items.values()].reduce((sum, i) => sum + i.qty * i.price, 0);  // add up quantity x price for every item
  }
  lowStock(threshold: number): T[] {                      // items with this many units or fewer
    return [...this.items.values()].filter((i) => i.qty <= threshold);  // keep only the items at or below the threshold
  }
}

interface Laptop extends Item { brand: string }           // a more specific item type with a brand
const inv = new Inventory<Laptop>();                      // an inventory that only accepts Laptop objects
inv.add({ sku: "L1", qty: 5, price: 900, brand: "Acme" });  // add 5 Acme laptops
inv.add({ sku: "L2", qty: 2, price: 1500, brand: "Zeta" });  // add 2 Zeta laptops
inv.add({ sku: "L1", qty: 3, price: 900, brand: "Acme" });  // add 3 more Acme laptops (quantity becomes 8)
console.log("sold 4 of L2:", inv.remove("L2", 4), "| sold 1 of L2:", inv.remove("L2", 1));  // selling 4 of L2 fails (only 2 left), selling 1 works
console.log("value:", inv.totalValue());                  // print the total value of the stock
console.log("low stock:", inv.lowStock(2).map((i) => i.brand));  // print the brands that are low on stock

export {};  // makes this file a module so names do not clash with other lessons
