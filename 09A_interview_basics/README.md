# 09A · Interview Q&A: Basics

Runnable TypeScript source code for **Item 09A – Interview Q&A: Basics** of [TypeScript Zero-to-Practice](https://srinipusuluri.github.io/typescript_live_tutor/).
Each lesson in the tutor is one `.ts` file here, numbered `09A_<lesson>_<name>.ts`. Every file starts with the lesson explanation and a sample of its output.

| File | Lesson | Notes |
|---|---|---|
| `09A_B1_interface_vs_type.ts` | B1. interface vs type | - |
| `09A_B2_any_vs_unknown.ts` | B2. any vs unknown | intentional type errors |
| `09A_B3_const_readonly_and_as_const.ts` | B3. const, readonly and as const | intentional type errors, prints nothing |
| `09A_B4_enum_vs_union_of_literals.ts` | B4. enum vs union of literals | - |
| `09A_B5_optional_chaining_and_nullish_coalescing.ts` | B5. Optional chaining & nullish coalescing | - |
| `09A_B6_structural_typing.ts` | B6. Structural typing | intentional type errors |

---

## 1. Run locally (terminal)

1. Install [Node.js](https://nodejs.org/) 18 or newer (the LTS version is fine). Check it: `node --version`.
2. Get the code and install the tools once (this installs `typescript` and `tsx` into the project):
   ```bash
   git clone https://github.com/srinipusuluri/typescript_live_tutor.git
   cd typescript_live_tutor
   npm install
   cd 09A_interview_basics
   ```
3. Run one lesson:
   ```bash
   npx tsx 09A_B1_interface_vs_type.ts
   ```
4. Run all of them in this folder:
   ```bash
   # macOS / Linux / Git Bash
   for f in 09A_*.ts; do echo "--- $f"; npx tsx "$f"; done
   ```
   ```powershell
   # Windows PowerShell
   Get-ChildItem 09A_*.ts | ForEach-Object { "--- $($_.Name)"; npx tsx $_.Name }
   ```
5. Check the types (from the repo root): `npm run check`. `tsx` runs the code but does not report type errors; `tsc` does.

## 2. Run in VS Code

1. Install [VS Code](https://code.visualstudio.com/) and Node.js (step 1 above). VS Code already understands TypeScript, so no extension is required.
2. **File → Open Folder…** and choose the **`typescript_live_tutor`** root folder (so `tsconfig.json` applies), then run `npm install` in the terminal (``Ctrl+` ``).
3. Open `09A_interview_basics/09A_B1_interface_vs_type.ts`. Type errors show as red squiggles and hovering a variable shows its type.
4. Run it from the terminal: `npx tsx 09A_interview_basics/09A_B1_interface_vs_type.ts`.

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
| `No such file` | You are in the wrong folder. Run `cd 09A_interview_basics` from the repo root. |
| `tsx` runs but shows no type errors | That is normal. Run `npm run check` from the repo root to type-check. |
| `npm run check` does not list one lesson | Lessons marked *intentional type errors* are excluded on purpose, because they show errors for teaching. |

## Try it yourself

Change a type or a value, save, and run again. Then break something on purpose and read the error message.
