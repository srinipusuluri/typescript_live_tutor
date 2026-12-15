# 07 · Async & practical

Runnable TypeScript source code for **Item 07 – Async & practical** of [TypeScript Zero-to-Practice](https://srinipusuluri.github.io/typescript_live_tutor/).
Each lesson in the tutor is one `.ts` file here, numbered `07_<lesson>_<name>.ts`. Every file starts with the lesson explanation and a sample of its output.

| File | Lesson | Notes |
|---|---|---|
| `07_01_promises.ts` | Promises | async / timers |
| `07_02_async_await.ts` | async / await | async / timers |
| `07_03_error_handling.ts` | Error handling | - |
| `07_04_map_and_set.ts` | Map and Set | - |
| `07_05_typed_array_methods.ts` | Typed array methods | - |
| `07_06_destructuring_spread_and_optional_chaining.ts` | Destructuring, spread & optional chaining | - |
| `07_07_runtime_validation_with_type_guards.ts` | Runtime validation with type guards | - |
| `07_08_mini_project_typed_event_emitter.ts` | Mini project: typed event emitter | - |
| `07_09_mini_project_typed_todo_store.ts` | Mini project: typed todo store | - |
| `07_10_tsconfig_json_essentials.ts` | tsconfig.json essentials | - |

---

## 1. Run locally (terminal)

1. Install [Node.js](https://nodejs.org/) 18 or newer (the LTS version is fine). Check it: `node --version`.
2. Get the code and install the tools once (this installs `typescript` and `tsx` into the project):
   ```bash
   git clone https://github.com/srinipusuluri/typescript_live_tutor.git
   cd typescript_live_tutor
   npm install
   cd 07_async_and_practical
   ```
3. Run one lesson:
   ```bash
   npx tsx 07_01_promises.ts
   ```
4. Run all of them in this folder:
   ```bash
   # macOS / Linux / Git Bash
   for f in 07_*.ts; do echo "--- $f"; npx tsx "$f"; done
   ```
   ```powershell
   # Windows PowerShell
   Get-ChildItem 07_*.ts | ForEach-Object { "--- $($_.Name)"; npx tsx $_.Name }
   ```
5. Check the types (from the repo root): `npm run check`. `tsx` runs the code but does not report type errors; `tsc` does.

## 2. Run in VS Code

1. Install [VS Code](https://code.visualstudio.com/) and Node.js (step 1 above). VS Code already understands TypeScript, so no extension is required.
2. **File → Open Folder…** and choose the **`typescript_live_tutor`** root folder (so `tsconfig.json` applies), then run `npm install` in the terminal (``Ctrl+` ``).
3. Open `07_async_and_practical/07_01_promises.ts`. Type errors show as red squiggles and hovering a variable shows its type.
4. Run it from the terminal: `npx tsx 07_async_and_practical/07_01_promises.ts`.

## 3. Run online (nothing to install)

**Option A: the tutor itself.** Open the lesson on <https://srinipusuluri.github.io/typescript_live_tutor/>, edit the code and press **Compile & run**.

**Option B: TypeScript Playground**
1. Go to <https://www.typescriptlang.org/play>.
2. Paste the lesson code (everything below the first `/** ... */` comment; you can leave out the last `export {};` line).
3. Click **Run** at the top and open the **Logs** tab to see the output. Type errors appear as red underlines.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `npx: command not found` or `node: command not found` | Install Node.js 18+ and reopen the terminal. |
| `Cannot find module 'tsx'` | Run `npm install` once in the repo root (the folder with `package.json`). |
| `No such file` | You are in the wrong folder. Run `cd 07_async_and_practical` from the repo root. |
| `tsx` runs but shows no type errors | That is normal. Run `npm run check` from the repo root to type-check. |

## Try it yourself

Change a type or a value, save, and run again. Then break something on purpose and read the error message.
