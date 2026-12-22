import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'first-duplicate',
    kind: 'write',
    title: 'Find the first duplicate',
    level: 'medium',
    interview: true,
    prompt:
      "Write `firstDuplicate(items)` that returns the first item that appears for the second time, scanning left to right, or `undefined` if there is none. Stop as soon as you find it. `firstDuplicate(['a', 'b', 'c', 'b', 'a'])` is `'b'`.",
    starter: `function firstDuplicate(items) {
  return undefined;
}
`,
    solution: `function firstDuplicate(items) {
  const seen = new Set();
  for (const item of items) {
    if (seen.has(item)) return item; // early exit: no need to look further
    seen.add(item);
  }
  return undefined;
}
`,
    tests: `test('returns the first repeat', () => {
  expect(firstDuplicate(['a', 'b', 'c', 'b', 'a'])).toBe('b');
  expect(firstDuplicate([3, 1, 3, 1])).toBe(3);
});
test('no duplicate gives undefined', () => {
  expect(firstDuplicate(['Naruto', 'Sasuke', 'Sakura'])).toBeUndefined();
  expect(firstDuplicate([])).toBeUndefined();
});
test('stops early', () => {
  let reads = 0;
  const items = new Proxy([1, 2, 1, 4, 5, 6], {
    get(target, key) {
      if (/^[0-9]+$/.test(String(key))) reads++;
      return Reflect.get(target, key);
    },
  });
  firstDuplicate(items);
  expect(reads).toBeLessThan(4);
});`,
    hints: [
      'Keep a `Set` of items you\u2019ve already seen.',
      'Inside a `for...of` loop: if the set already has the item, `return` it right away.',
    ],
    explanation:
      'A `Set` answers "seen it?" quickly, and returning from inside the loop stops the scan at the first repeat, so a long list isn\u2019t read to the end. A nested loop would also work but compares every pair.',
  },
  {
    id: 'labels-puzzle',
    kind: 'predict',
    title: 'break and continue in nested loops',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `const log = [];

outer: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (j === 2) continue;
    if (i === 2) continue outer;
    if (i === 3 && j === 3) break outer;
    log.push(\`\${i}\${j}\`);
  }
}

console.log(log);`,
    solution: `// i=1: j=1 pushed, j=2 skipped, j=3 pushed.
// i=2: j=1 hits continue outer (skips the rest of i=2).
// i=3: j=1 pushed, j=2 skipped, j=3 breaks out of both loops.`,
    output: ["['11', '13', '31']"],
    hints: [
      'Plain `continue` skips to the next `j`.',
      '`continue outer` skips to the next `i`; `break outer` ends everything.',
    ],
    explanation:
      'Without a label, `continue` affects the inner loop. With `outer`, it moves the outer loop on (abandoning the inner one), and `break outer` ends both loops at once.',
  },
] satisfies Exercise[];
