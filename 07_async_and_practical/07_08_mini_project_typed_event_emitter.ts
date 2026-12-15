/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 08: Mini project: typed event emitter
 *
 * Combine generics, mapped types and keyof to build an event emitter where
 * each event name has its own payload type. Listening for or emitting the
 * wrong event or payload is a compile error.
 *
 * Sample output (Node):
 *     welcome MAYA
 *     failed: network down
 *
 * Run:        npx tsx 07_08_mini_project_typed_event_emitter.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Handler<T> = (payload: T) => void;

class Emitter<Events extends object> {
  private handlers: { [K in keyof Events]?: Handler<Events[K]>[] } = {};

  on<K extends keyof Events>(event: K, fn: Handler<Events[K]>): void {
    (this.handlers[event] ??= []).push(fn);
  }
  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    this.handlers[event]?.forEach((fn) => fn(payload));
  }
}

interface AppEvents {
  login: { user: string };
  logout: undefined;
  error: Error;
}

const bus = new Emitter<AppEvents>();
bus.on("login", (p) => console.log("welcome", p.user.toUpperCase()));
bus.on("error", (e) => console.log("failed:", e.message));
bus.emit("login", { user: "maya" });
bus.emit("error", new Error("network down"));

export {};  // makes this file a module so names do not clash with other lessons
