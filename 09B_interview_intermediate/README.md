# 09B · Interview Q&A: Intermediate

Runnable TypeScript source code for **Item 09B – Interview Q&A: Intermediate** of [TypeScript Zero-to-Practice](https://srinipusuluri.github.io/typescript_live_tutor/).
Each lesson in the tutor is one `.ts` file here, numbered `09B_<lesson>_<name>.ts`. Every file starts with the lesson explanation and a sample of its output.

| File | Lesson | Notes |
|---|---|---|
| `09B_I1_generic_constraints.ts` | I1. Generic constraints | intentional type errors |
| `09B_I2_discriminated_unions_and_narrowing.ts` | I2. Discriminated unions & narrowing | - |
| `09B_I3_common_utility_types.ts` | I3. Common utility types | - |
| `09B_I4_union_vs_intersection.ts` | I4. Union vs intersection | intentional type errors |
| `09B_I5_type_assertion_vs_type_guard.ts` | I5. Type assertion vs type guard | - |
| `09B_I6_function_overloads_vs_union_parameters.ts` | I6. Function overloads vs union parameters | - |

---

## 1. Run locally (terminal)

1. Install [Node.js](https://nodejs.org/) 18 or newer (the LTS version is fine). Check it: `node --version`.
2. Get the code and install the tools once (this installs `typescript` and `tsx` into the project):
   ```bash
   git clone https://github.com/srinipusuluri/typescript_live_tutor.git
   cd typescript_live_tutor
   npm install
   cd 09B_interview_intermediate
   ```
3. Run one lesson:
   ```bash
   npx tsx 09B_I1_generic_constraints.ts
   ```
4. Run all of them in this folder:
   ```bash
   # macOS / Linux / Git Bash
   for f in 09B_*.ts; do echo "--- $f"; npx tsx "$f"; done
   ```
   ```powershell
   # Windows PowerShell
   Get-ChildItem 09B_*.ts | ForEach-Object { "--- $($_.Name)"; npx tsx $_.Name }
   ```
5. Check the types (from the repo root): `npm run check`. `tsx` runs the code but does not report type errors; `tsc` does.

## 2. Run in VS Code

1. Install [VS Code](https://code.visualstudio.com/) and Node.js (step 1 above). VS Code already understands TypeScript, so no extension is required.
2. **File → Open Folder…** and choose the **`typescript_live_tutor`** root folder (so `tsconfig.json` applies), then run `npm install` in the terminal (``Ctrl+` ``).
3. Open `09B_interview_intermediate/09B_I1_generic_constraints.ts`. Type errors show as red squiggles and hovering a variable shows its type.
4. Run it from the terminal: `npx tsx 09B_interview_intermediate/09B_I1_generic_constraints.ts`.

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
| `No such file` | You are in the wrong folder. Run `cd 09B_interview_intermediate` from the repo root. |
| `tsx` runs but shows no type errors | That is normal. Run `npm run check` from the repo root to type-check. |
| `npm run check` does not list one lesson | Lessons marked *intentional type errors* are excluded on purpose, because they show errors for teaching. |

## Try it yourself

Change a type or a value, save, and run again. Then break something on purpose and read the error message.
