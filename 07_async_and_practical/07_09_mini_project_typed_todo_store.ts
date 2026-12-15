/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 09: Mini project: typed todo store
 *
 * A small state container: an immutable list, actions modelled as a
 * discriminated union, and a reducer function. This is the same structure used
 * by Redux-style libraries.
 *
 * Sample output (Node):
 *     [ { id: 1, title: 'Learn generics', done: true } ]
 *
 * Run:        npx tsx 07_09_mini_project_typed_todo_store.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Todo { id: number; title: string; done: boolean }

type Action =
  | { type: "add"; title: string }
  | { type: "toggle"; id: number }
  | { type: "remove"; id: number };

function reducer(state: readonly Todo[], action: Action): readonly Todo[] {
  switch (action.type) {
    case "add":
      return [...state, { id: state.length + 1, title: action.title, done: false }];
    case "toggle":
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "remove":
      return state.filter((t) => t.id !== action.id);
  }
}

let state: readonly Todo[] = [];
const actions: Action[] = [
  { type: "add", title: "Learn generics" },
  { type: "add", title: "Build a project" },
  { type: "toggle", id: 1 },
  { type: "remove", id: 2 },
];
for (const a of actions) state = reducer(state, a);
console.log(state);

export {};  // makes this file a module so names do not clash with other lessons
