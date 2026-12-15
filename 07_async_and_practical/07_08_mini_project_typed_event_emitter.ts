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

type Handler<T> = (payload: T) => void;                   // a handler is a function that receives a payload

class Emitter<Events extends object> {                    // an emitter whose event names and payload types come from Events
  private handlers: { [K in keyof Events]?: Handler<Events[K]>[] } = {};  // for each event name, a list of handlers (none registered yet)

  on<K extends keyof Events>(event: K, fn: Handler<Events[K]>): void {  // register a handler for one event
    (this.handlers[event] ??= []).push(fn);               // create the list if needed, then add the handler
  }
  emit<K extends keyof Events>(event: K, payload: Events[K]): void {  // trigger an event with a payload of the matching type
    this.handlers[event]?.forEach((fn) => fn(payload));   // call every handler registered for that event
  }
}

interface AppEvents {                                     // map each event name to its payload type
  login: { user: string };                                // login carries the user name
  logout: undefined;                                      // logout carries no payload
  error: Error;                                           // error carries an Error object
}

const bus = new Emitter<AppEvents>();                     // create an emitter that knows AppEvents
bus.on("login", (p) => console.log("welcome", p.user.toUpperCase()));  // p is typed as { user: string }
bus.on("error", (e) => console.log("failed:", e.message));  // e is typed as Error
bus.emit("login", { user: "maya" });                      // fires the login handler
bus.emit("error", new Error("network down"));             // fires the error handler

export {};  // makes this file a module so names do not clash with other lessons
