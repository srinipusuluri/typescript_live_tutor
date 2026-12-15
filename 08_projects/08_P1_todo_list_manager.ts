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

type Priority = "low" | "medium" | "high";
interface Todo { id: number; title: string; priority: Priority; done: boolean }

class TodoList {
  private todos: Todo[] = [];
  private nextId = 1;

  add(title: string, priority: Priority = "medium"): Todo {
    const todo: Todo = { id: this.nextId++, title, priority, done: false };
    this.todos.push(todo);
    return todo;
  }
  complete(id: number): boolean {
    const t = this.todos.find((x) => x.id === id);
    if (!t) return false;
    t.done = true;
    return true;
  }
  byPriority(p: Priority): Todo[] { return this.todos.filter((t) => t.priority === p); }
  list(): string[] {
    return this.todos.map((t) => (t.done ? "[x] " : "[ ] ") + t.title + " (" + t.priority + ")");
  }
  summary(): string {
    return this.todos.filter((t) => t.done).length + "/" + this.todos.length + " done";
  }
}

const list = new TodoList();
list.add("Learn types", "high");
list.add("Build a project");
list.add("Take the quiz", "low");
list.complete(1);
console.log(list.list());
console.log(list.byPriority("high").map((t) => t.title));
console.log(list.summary(), "| missing id:", list.complete(99));

export {};  // makes this file a module so names do not clash with other lessons
