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

const tsconfig = {                               // a tsconfig.json written as a plain object
  compilerOptions: {                             // the compiler options
    target: "ES2020",           // JavaScript version to emit
    module: "ESNext",           // module system
    moduleResolution: "Bundler",                 // how imports are looked up
    strict: true,               // all strict checks (recommended)
    noUncheckedIndexedAccess: true,              // array[index] may be undefined, so check it
    noImplicitOverride: true,                    // require the override keyword when overriding
    esModuleInterop: true,                       // smoother imports of CommonJS packages
    skipLibCheck: true,                          // skip type checks inside .d.ts files
    outDir: "dist",                              // folder for the compiled JavaScript
    rootDir: "src",                              // folder that holds the source files
  },
  include: ["src"],                              // which files to compile
};
console.log(JSON.stringify(tsconfig, null, 2));  // print it as formatted JSON

export {};  // makes this file a module so names do not clash with other lessons
