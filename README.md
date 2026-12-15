<div align="center">

# 🔷 TypeScript Zero-to-Practice

**An interactive, single-page TypeScript classroom: learn it, edit it, run it, quiz yourself.**

[![Live Site](https://img.shields.io/badge/Live%20Site-Open%20the%20Classroom-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://srinipusuluri.github.io/typescript_live_tutor/)
[![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?style=for-the-badge&logo=github)](https://srinipusuluri.github.io/typescript_live_tutor/)
![HTML](https://img.shields.io/badge/Built%20with-HTML%20%2B%20JS-E34F26?style=for-the-badge&logo=html5&logoColor=white)

### 👉 [srinipusuluri.github.io/typescript_live_tutor](https://srinipusuluri.github.io/typescript_live_tutor/)

</div>

---

## 📖 About

**TypeScript Zero-to-Practice** is a free, beginner-friendly learning portal that takes you from "Why TypeScript?" to generics, async code and real projects. Everything lives in one web page: no sign-up, no install, no build step. Open the link and start learning.

## ✨ Features

| | Feature | What you get |
|---|---|---|
| 🗺️ | **Guided learning path** | Follow the steps from top to bottom. |
| 💡 | **Concept cards** | Each topic explains what it is about, with a "Remember this" takeaway. |
| ⌨️ | **Editable, runnable code** | Edit the examples and run them in your browser. The TypeScript compiler is loaded from a CDN, so there is nothing to install. |
| 🐙 | **Code on GitHub** | Each lesson has a **View code on GitHub** button that opens its `.ts` file, and a **How to run it** button that opens the folder README (terminal, VS Code, online playground). |
| 🧠 | **Knowledge-check quiz** | Questions across every section, with a score at the end. |
| 🎤 | **Interview Q&A** | Basics, intermediate and advanced questions to prepare for interviews. |
| 🌗 | **Light and dark themes** | Switch to whichever is easier on your eyes. |
| 🛠️ | **Environment setup guide** | Online playgrounds, Node.js with the `tsc` compiler, VS Code tips, running TypeScript directly, and troubleshooting. |

## 🧭 What you will learn

The portal has **86 lessons** in **11 groups**: 8 core topics (01-08) and 3 interview groups (09A-09C, 18 questions). Every lesson has a runnable `.ts` source file in this repository (see [Run the code on your computer](#-run-the-code-on-your-computer)).

| # | Topic | Lessons | Count | Code folder | Lessons with intentional type errors |
|---|---|---|---|---|---|
| 01 | Basics | 1-11 | 11 | [`01_basics`](01_basics/) | 1 |
| 02 | Functions | 12-17 | 6 | [`02_functions`](02_functions/) | - |
| 03 | Object types | 18-28 | 11 | [`03_object_types`](03_object_types/) | 2 |
| 04 | Classes | 29-35 | 7 | [`04_classes`](04_classes/) | 1 |
| 05 | Generics | 36-41 | 6 | [`05_generics`](05_generics/) | 2 |
| 06 | Utility & advanced types | 42-50 | 9 | [`06_utility_and_advanced_types`](06_utility_and_advanced_types/) | 1 |
| 07 | Async & practical | 51-60 | 10 | [`07_async_and_practical`](07_async_and_practical/) | - |
| 08 | Projects | 61-68 | 8 | [`08_projects`](08_projects/) | - |
| 09A | Interview Q&A: Basics | 69-74 | 6 | [`09A_interview_basics`](09A_interview_basics/) | 3 |
| 09B | Interview Q&A: Intermediate | 75-80 | 6 | [`09B_interview_intermediate`](09B_interview_intermediate/) | 2 |
| 09C | Interview Q&A: Advanced | 81-86 | 6 | [`09C_interview_advanced`](09C_interview_advanced/) | 3 |
| | **Total** | **1-86** | **86** | **11 folders** | **15** |

Notes: lesson numbers are the order in the portal. The Projects folder uses the portal's own labels P1-P8, and the interview folders use B1-B6, I1-I6 and A1-A6. The knowledge-check quiz has **40 questions**.

## 🚀 Getting started

**Just use it:** open **<https://srinipusuluri.github.io/typescript_live_tutor/>**.

**Run it locally:**

```bash
git clone https://github.com/srinipusuluri/typescript_live_tutor.git
cd typescript_live_tutor
# open index.html in your browser, or serve it:
python -m http.server 8000   # then visit http://localhost:8000
```

## 💻 Run the code on your computer

Each of the 11 code folders holds one `.ts` file per lesson (86 files in total) and a `README.md` with steps for **running locally**, **VS Code** and the **TypeScript Playground**. Every file starts with the lesson explanation and a sample of its output.

```bash
git clone https://github.com/srinipusuluri/typescript_live_tutor.git
cd typescript_live_tutor
npm install                      # once: installs typescript and tsx
cd 01_basics
npx tsx 01_01_hello_typescript.ts
```

File names follow `<group>_<number>_<lesson name>.ts`, for example `02_03_rest_parameters_and_spread.ts`, `08_P3_generic_inventory.ts` or `09C_A1_conditional_types_and_infer.ts`.

| Command (from the repo root) | What it does |
|---|---|
| `npx tsx <folder>/<file>.ts` | Runs one lesson. Needs Node.js 18 or newer. `tsx` does not report type errors. |
| `npm run check` | Type-checks every lesson in strict mode with `tsc --noEmit`. It reports 0 errors. |

**Good to know**

- **15 lessons deliberately contain type errors** (for example 05 *Type errors: safety before running*, and several interview questions). They run fine with `tsx`, but `tsc` would report errors, so they are excluded from `npm run check`. The folder READMEs mark them.
- Lesson **09A_B3** prints nothing: its point is the types.
- Code that uses `await` runs at the top level of the file, which works because `package.json` sets `"type": "module"`.
- All 86 files were run with `tsx` and the type check was run with TypeScript 5.6.3, the same version the portal uses in the browser. Printed output can differ slightly from the portal's output box, because Node formats `console.log` its own way.

## 🗂️ Repository structure

```text
typescript_live_tutor/
├── index.html                  # the entire classroom (content, styles, scripts)
├── package.json                # typescript, tsx and the "check" script
├── tsconfig.json               # strict compiler settings for npm run check
├── 01_basics/                  # 11 lessons  (1-11)
├── 02_functions/               # 6 lessons   (12-17)
├── ...                         # groups 03-08, see the table above
├── 09A_interview_basics/       # 6 lessons   (69-74)
├── 09B_interview_intermediate/ # 6 lessons   (75-80)
└── 09C_interview_advanced/     # 6 lessons   (81-86)
    ├── 09C_A1_conditional_types_and_infer.ts   # one .ts file per lesson
    ├── ...
    └── README.md                               # how to run: local, VS Code, Playground
```

## 🧰 Tech stack

- Plain **HTML, CSS and JavaScript**, with no framework and no build
- The **TypeScript compiler**, loaded from jsDelivr, to compile and run examples in the browser
- **86 standalone `.ts` files**, run with Node.js and `tsx`, type-checked with `tsc` (TypeScript 5.x)
- **GitHub Pages** for hosting

## 🔗 More from the same author

- 🐍 [Python Zero-to-Practice](https://github.com/srinipusuluri/python_live_tutor), the sister classroom for Python
- 🌍 [AI World](https://srinipusuluri.github.io/AIWorld/)

## 🤝 Contributing

Found a typo, a wrong answer, or have an idea for a lesson? Open an [issue](https://github.com/srinipusuluri/typescript_live_tutor/issues) or send a pull request.

## 👤 Author

**Srini Pusuluri**: Salesforce architect, AI trainer and educator.
[LinkedIn](https://www.linkedin.com/in/pusulurisrinivasa/) · [GitHub](https://github.com/srinipusuluri)

---

<div align="center">

⭐ If this helps you learn TypeScript, consider starring the repo.

</div>
