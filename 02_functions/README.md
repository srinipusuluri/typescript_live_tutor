# 02 · Functions

Runnable TypeScript source code for **Item 02 – Functions** of [TypeScript Zero-to-Practice](https://srinipusuluri.github.io/typescript_live_tutor/).
Each lesson in the tutor is one `.ts` file here, numbered `02_<lesson>_<name>.ts`. Every file starts with the lesson explanation and a sample of its output.

| File | Lesson | Notes |
|---|---|---|
| `02_01_typed_functions.ts` | Typed functions | - |
| `02_02_optional_and_default_parameters.ts` | Optional & default parameters | - |
| `02_03_rest_parameters_and_spread.ts` | Rest parameters & spread | - |
| `02_04_function_types_and_callbacks.ts` | Function types & callbacks | - |
| `02_05_function_overloads.ts` | Function overloads | - |
| `02_06_closures_and_typed_factories.ts` | Closures & typed factories | - |

---

## 1. Run locally (terminal)

1. Install [Node.js](https://nodejs.org/) 18 or newer (the LTS version is fine). Check it: `node --version`.
2. Get the code and install the tools once (this installs `typescript` and `tsx` into the project):
   ```bash
   git clone https://github.com/srinipusuluri/typescript_live_tutor.git
   cd typescript_live_tutor
   npm install
   cd 02_functions
   ```
3. Run one lesson:
   ```bash
   npx tsx 02_01_typed_functions.ts
   ```
4. Run all of them in this folder:
   ```bash
   # macOS / Linux / Git Bash
   for f in 02_*.ts; do echo "--- $f"; npx tsx "$f"; done
   ```
   ```powershell
   # Windows PowerShell
   Get-ChildItem 02_*.ts | ForEach-Object { "--- $($_.Name)"; npx tsx $_.Name }
   ```
5. Check the types (from the repo root): `npm run check`. `tsx` runs the code but does not report type errors; `tsc` does.

## 2. Run in VS Code

1. Install [VS Code](https://code.visualstudio.com/) and Node.js (step 1 above). VS Code already understands TypeScript, so no extension is required.
2. **File → Open Folder…** and choose the **`typescript_live_tutor`** root folder (so `tsconfig.json` applies), then run `npm install` in the terminal (``Ctrl+` ``).
3. Open `02_functions/02_01_typed_functions.ts`. Type errors show as red squiggles and hovering a variable shows its type.
4. Run it from the terminal: `npx tsx 02_functions/02_01_typed_functions.ts`.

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
| `No such file` | You are in the wrong folder. Run `cd 02_functions` from the repo root. |
| `tsx` runs but shows no type errors | That is normal. Run `npm run check` from the repo root to type-check. |

## Try it yourself

Change a type or a value, save, and run again. Then break something on purpose and read the error message.
