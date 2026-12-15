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

interface Report {                                        // the shape of the analysis result
  words: number;                                          // total number of words
  unique: number;                                         // number of different words
  longest: string;                                        // the longest word
  top: [string, number][];                                // most common words as [word, count] pairs
  readingSeconds: number;                                 // estimated reading time in seconds
}

function analyze(text: string, topN = 3): Report {        // analyze text and return the top N words
  const words = text.toLowerCase().match(/[a-z']+/g) ?? [];  // lower-case the text and find all the words
  const freq = new Map<string, number>();                 // count how often each word appears
  for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);  // add 1 to the count of every word

  const top = [...freq.entries()]                         // turn the counts into an array
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))  // sort by count, highest first, then alphabetically
    .slice(0, topN);                                      // keep only the first topN entries
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");  // find the longest word
  return { words: words.length, unique: freq.size, longest, top, readingSeconds: Math.round((words.length / 200) * 60) };  // build the report (reading speed: 200 words per minute)
}

const sample = "TypeScript adds types to JavaScript. Types catch bugs early, and types make code easier to read.";  // a sample sentence
console.log(analyze(sample));                             // print the report

export {};  // makes this file a module so names do not clash with other lessons
