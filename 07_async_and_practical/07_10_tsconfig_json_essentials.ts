/**
 * TypeScript Zero-to-Practice | 07 Async & practical | Lesson 10: tsconfig.json essentials
 *
 * tsconfig.json tells the compiler how strictly to check and what JavaScript
 * to emit. Always enable strict. This lesson prints a sensible starting config
 * you can copy into a real project (run tsc --init to generate one).
 *
 * Sample output (Node):
 *     {
 *       "compilerOptions": {
 *         "target": "ES2020",
 *         "module": "ESNext",
 *         "moduleResolution": "Bundler",
 *         "strict": true,
 *         "noUncheckedIndexedAccess": true,
 *         "noImplicitOverride": true,
 *         "esModuleInterop": true,
 *         "skipLibCheck": true,
 *         "outDir": "dist",
 *         "rootDir": "src"
 *       },
 *       "include": [
 *         "src"
 *       ]
 *     }
 *
 * Run:        npx tsx 07_10_tsconfig_json_essentials.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

const tsconfig = {
  compilerOptions: {
    target: "ES2020",           // JavaScript version to emit
    module: "ESNext",           // module system
    moduleResolution: "Bundler",
    strict: true,               // all strict checks (recommended)
    noUncheckedIndexedAccess: true,
    noImplicitOverride: true,
    esModuleInterop: true,
    skipLibCheck: true,
    outDir: "dist",
    rootDir: "src",
  },
  include: ["src"],
};
console.log(JSON.stringify(tsconfig, null, 2));

export {};  // makes this file a module so names do not clash with other lessons
