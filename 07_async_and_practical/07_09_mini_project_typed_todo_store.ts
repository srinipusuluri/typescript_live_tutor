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

interface Todo { id: number; title: string; done: boolean }  // the shape of one todo

type Action =                                             // every action the store understands
  | { type: "add"; title: string }                        // add a todo with this title
  | { type: "toggle"; id: number }                        // toggle the todo with this id
  | { type: "remove"; id: number };                       // remove the todo with this id

function reducer(state: readonly Todo[], action: Action): readonly Todo[] {  // a pure function: old state + action = new state
  switch (action.type) {                                  // choose the branch from the action type
    case "add":                                           // add: append a new todo
      return [...state, { id: state.length + 1, title: action.title, done: false }];  // new array, so the old state is not changed
    case "toggle":                                        // toggle: flip done for the matching todo
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));  // copy the matching todo with done reversed
    case "remove":                                        // remove: drop the matching todo
      return state.filter((t) => t.id !== action.id);     // keep every todo except the removed one
  }
}

let state: readonly Todo[] = [];                          // start with an empty list
const actions: Action[] = [                               // a list of actions to apply in order
  { type: "add", title: "Learn generics" },               // add the first todo
  { type: "add", title: "Build a project" },              // add the second todo
  { type: "toggle", id: 1 },                              // mark todo 1 as done
  { type: "remove", id: 2 },                              // remove todo 2
];
for (const a of actions) state = reducer(state, a);       // apply each action to the state
console.log(state);                                       // print the final list

export {};  // makes this file a module so names do not clash with other lessons
