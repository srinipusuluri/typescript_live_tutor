/**
 * TypeScript Zero-to-Practice | 08 Projects | Lesson P4: P4. Text analyzer
 *
 * Analyze a block of text: word count, most frequent words, longest word and
 * estimated reading time. A practical use of Map, regular expressions and
 * sorting.
 *
 * Sample output (Node):
 *     {
 *       words: 16,
 *       unique: 13,
 *       longest: 'typescript',
 *       top: [ [ 'types', 3 ], [ 'to', 2 ], [ 'adds', 1 ] ],
 *       readingSeconds: 5
 *     }
 *
 * Run:        npx tsx 08_P4_text_analyzer.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

interface Report {
  words: number;
  unique: number;
  longest: string;
  top: [string, number][];
  readingSeconds: number;
}

function analyze(text: string, topN = 3): Report {
  const words = text.toLowerCase().match(/[a-z']+/g) ?? [];
  const freq = new Map<string, number>();
  for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);

  const top = [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, topN);
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");
  return { words: words.length, unique: freq.size, longest, top, readingSeconds: Math.round((words.length / 200) * 60) };
}

const sample = "TypeScript adds types to JavaScript. Types catch bugs early, and types make code easier to read.";
console.log(analyze(sample));

export {};  // makes this file a module so names do not clash with other lessons
