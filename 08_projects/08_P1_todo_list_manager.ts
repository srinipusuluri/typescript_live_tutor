/**
 * TypeScript Zero-to-Practice | 08 Projects | Lesson P1: P1. Todo list manager
 *
 * A small todo manager that combines classes, union types, interfaces and
 * array methods. It tracks priorities, completion and a summary.
 *
 * Sample output (Node):
 *     [
 *       '[x] Learn types (high)',
 *       '[ ] Build a project (medium)',
 *       '[ ] Take the quiz (low)'
 *     ]
 *     [ 'Learn types' ]
 *     1/3 done | missing id: false
 *
 * Run:        npx tsx 08_P1_todo_list_manager.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Priority = "low" | "medium" | "high";                // only these three priority values are allowed
interface Todo { id: number; title: string; priority: Priority; done: boolean }  // the shape of one todo

class TodoList {                                          // a class that manages a list of todos
  private todos: Todo[] = [];                             // private: only the class can touch the list
  private nextId = 1;                                     // counter used to give each todo a unique id

  add(title: string, priority: Priority = "medium"): Todo {  // add a todo; priority defaults to "medium"
    const todo: Todo = { id: this.nextId++, title, priority, done: false };  // build the todo and increase the id counter
    this.todos.push(todo);                                // store it in the list
    return todo;                                          // return the new todo to the caller
  }
  complete(id: number): boolean {                         // mark a todo as done; true if it was found
    const t = this.todos.find((x) => x.id === id);        // look for the todo with this id
    if (!t) return false;                                 // not found: report failure
    t.done = true;                                        // found: mark it done
    return true;                                          // report success
  }
  byPriority(p: Priority): Todo[] { return this.todos.filter((t) => t.priority === p); }  // return the todos that have the given priority
  list(): string[] {                                      // format every todo as a line of text
    return this.todos.map((t) => (t.done ? "[x] " : "[ ] ") + t.title + " (" + t.priority + ")");  // [x] for done, [ ] for open, then title and priority
  }
  summary(): string {                                     // a short progress summary
    return this.todos.filter((t) => t.done).length + "/" + this.todos.length + " done";  // number of done todos / total todos
  }
}

const list = new TodoList();                              // create a new list
list.add("Learn types", "high");                          // add a high-priority todo
list.add("Build a project");                              // add a todo with the default priority
list.add("Take the quiz", "low");                         // add a low-priority todo
list.complete(1);                                         // complete todo number 1
console.log(list.list());                                 // print the formatted list
console.log(list.byPriority("high").map((t) => t.title));  // print the titles of the high-priority todos
console.log(list.summary(), "| missing id:", list.complete(99));  // print the summary and the result of completing a missing id

export {};  // makes this file a module so names do not clash with other lessons
