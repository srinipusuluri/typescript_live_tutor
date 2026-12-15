/**
 * TypeScript Zero-to-Practice | 08 Projects | Lesson P8: P8. Generic LRU cache
 *
 * An LRU (least recently used) cache evicts the oldest unused entry when it is
 * full. A Map keeps insertion order, which makes a compact, fully generic
 * implementation.
 *
 * Sample output (Node):
 *     evicted: b
 *     [ 'a', 'c' ] undefined
 *
 * Run:        npx tsx 08_P8_generic_lru_cache.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

class LRUCache<K, V> {
  private map = new Map<K, V>();
  constructor(private capacity: number) {}

  get(key: K): V | undefined {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key) as V;
    this.map.delete(key);        // refresh: move to the end
    this.map.set(key, value);
    return value;
  }
  set(key: K, value: V): void {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity) {
      const oldest = this.map.keys().next().value as K;
      this.map.delete(oldest);
      console.log("evicted:", oldest);
    }
    this.map.set(key, value);
  }
  keys(): K[] { return [...this.map.keys()]; }
}

const cache = new LRUCache<string, number>(2);
cache.set("a", 1);
cache.set("b", 2);
cache.get("a");          // "a" is now most recent
cache.set("c", 3);       // evicts "b"
console.log(cache.keys(), cache.get("b"));

export {};  // makes this file a module so names do not clash with other lessons
