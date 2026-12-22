import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'count-occurrences',
    kind: 'write',
    title: 'Count the occurrences',
    level: 'medium',
    prompt:
      "Write `countOf(text, word)` that counts how many times `word` appears in `text`, ignoring upper/lower case. Overlapping matches count: `countOf('aaa', 'aa')` is 2. An empty `word` gives 0.",
    starter: `function countOf(text, word) {
  return text.includes(word) ? 1 : 0;
}
`,
    solution: `function countOf(text, word) {
  if (word === '') return 0;
  const haystack = text.toLowerCase();
  const needle = word.toLowerCase();
  let count = 0;
  let at = haystack.indexOf(needle);
  while (at !== -1) {
    count++;
    at = haystack.indexOf(needle, at + 1); // +1 allows overlapping matches
  }
  return count;
}
`,
    tests: `test('counts every match', () => {
  expect(countOf('ramen, more ramen, always ramen', 'ramen')).toBe(3);
});
test('ignores case', () => {
  expect(countOf('Believe it! BELIEVE it!', 'believe')).toBe(2);
});
test('overlapping matches count', () => {
  expect(countOf('aaa', 'aa')).toBe(2);
});
test('no match or empty word', () => {
  expect(countOf('Naruto', 'Sasuke')).toBe(0);
  expect(countOf('Naruto', '')).toBe(0);
});`,
    hints: [
      'Lower-case both strings before searching.',
      'Use `indexOf(needle, at + 1)` in a loop until it returns `-1`.',
    ],
    explanation:
      '`indexOf` with a start position walks through the string match by match. Starting one character after the previous match (not after its end) counts overlapping matches too.',
  },
  {
    id: 'indexof-trap',
    kind: 'predict',
    title: 'The indexOf trap',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const scroll = 'Rasengan';

const results = [];
if (scroll.indexOf('Ras')) results.push('found Ras');
if (scroll.indexOf('xyz')) results.push('found xyz');
if (scroll.includes('Ras')) results.push('includes Ras');

console.log(results);
console.log([scroll.indexOf(''), scroll.includes(''), scroll.endsWith('gan', 5)]);`,
    solution: `// indexOf('Ras') is 0, which is falsy: the first if doesn't run.
// indexOf('xyz') is -1, which is truthy: the second if runs!
// includes gives a real boolean. The empty string is found at 0.
// endsWith('gan', 5) checks 'Rasen', which doesn't end with 'gan'.`,
    output: ["['found xyz', 'includes Ras']", '[0, true, false]'],
    hints: ['A match at the very start is position `0`. Is `0` truthy?', 'Is `-1` truthy?'],
    explanation:
      '`indexOf` returns a position, so a match at the start (`0`) looks false and "not found" (`-1`) looks true. That\u2019s exactly backwards; `includes` returns a proper boolean.',
  },
] satisfies Exercise[];
