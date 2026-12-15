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

class LRUCache<K, V> {                                   // a generic cache that drops the least recently used entry
  private map = new Map<K, V>();                         // a Map remembers insertion order
  constructor(private capacity: number) {}               // the maximum number of entries

  get(key: K): V | undefined {                           // read a value and mark it as recently used
    if (!this.map.has(key)) return undefined;            // missing key: nothing to return
    const value = this.map.get(key) as V;                // read the value
    this.map.delete(key);        // refresh: move to the end
    this.map.set(key, value);                            // put it back at the end of the Map
    return value;                                        // return the value
  }
  set(key: K, value: V): void {                          // store a value
    if (this.map.has(key)) this.map.delete(key);         // key exists: remove it so it can move to the end
    else if (this.map.size >= this.capacity) {           // cache is full and this is a new key
      const oldest = this.map.keys().next().value as K;  // the first key in the Map is the oldest
      this.map.delete(oldest);                           // remove the oldest entry
      console.log("evicted:", oldest);                   // show what was evicted
    }
    this.map.set(key, value);                            // insert (or re-insert) as the most recent
  }
  keys(): K[] { return [...this.map.keys()]; }           // keys from oldest to newest
}

const cache = new LRUCache<string, number>(2);           // a cache for 2 entries
cache.set("a", 1);                                       // store a
cache.set("b", 2);                                       // store b
cache.get("a");          // "a" is now most recent
cache.set("c", 3);       // evicts "b"
console.log(cache.keys(), cache.get("b"));               // print the keys; "b" was evicted, so get("b") is undefined

export {};  // makes this file a module so names do not clash with other lessons
