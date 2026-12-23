import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'object-keys-puzzle',
    kind: 'predict',
    title: 'Objects as keys',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const naruto = { id: 1 };
const sasuke = { id: 2 };

const object = {};
object[naruto] = 'fox';
object[sasuke] = 'snake';
console.log(object[naruto], Object.keys(object).length);

const map = new Map();
map.set(naruto, 'fox');
map.set(sasuke, 'snake');
map.score = 100;
console.log(map.get(naruto), map.size);
console.log(map.get({ id: 1 }));`,
    solution: `// An object turns both keys into '[object Object]', so the second one wins.
// A Map keeps the real objects as keys. map.score is a property, not an entry.
// { id: 1 } in the last line is a new object, so nothing is found.`,
    output: ['snake 1', 'fox 2', 'undefined'],
    hints: [
      'What does an object do with a key that is not a string or a symbol?',
      'Does `map.score = 100` add an entry?',
      'Two objects that look the same: are they the same key?',
    ],
    explanation:
      'Object keys become text, and both objects give the same text. A `Map` compares objects by reference: the same object is found, a lookalike is not.',
  },
  {
    id: 'word-frequency',
    kind: 'write',
    title: 'Count the words',
    level: 'easy',
    interview: true,
    prompt:
      'Write `wordFrequency(text)`. It returns a `Map` with each word and how often it appears. Upper and lower case count as the same word, and extra spaces don’t matter. An empty text gives an empty `Map`.',
    starter: `function wordFrequency(text) {
  const count = new Map();
  for (const word of text.split(' ')) {
    count.set(word, 1);
  }
  return count;
}
`,
    solution: `function wordFrequency(text) {
  const count = new Map();
  for (const word of text.toLowerCase().split(/\\s+/)) {
    if (word === '') continue;
    count.set(word, (count.get(word) ?? 0) + 1);
  }
  return count;
}
`,
    tests: `test('counts words', () => {
  const count = wordFrequency('ramen is life ramen');
  expect(count.get('ramen')).toBe(2);
  expect(count.get('life')).toBe(1);
  expect(count.size).toBe(3);
});
test('ignores upper and lower case', () => {
  expect(wordFrequency('Goku goku GOKU').get('goku')).toBe(3);
});
test('ignores extra spaces', () => {
  expect([...wordFrequency('  a   b a ').entries()]).toEqual([['a', 2], ['b', 1]]);
});
test('works for words that objects already know', () => {
  expect(wordFrequency('constructor toString').get('constructor')).toBe(1);
});
test('an empty text', () => {
  expect(wordFrequency('').size).toBe(0);
});`,
    hints: [
      'Get the old number first. What is it for a new word?',
      '`count.set(word, (count.get(word) ?? 0) + 1)`',
      '`split(/\\s+/)` splits on one or more spaces. It can still give an empty text at the edges.',
    ],
    explanation:
      '“Old number or 0, plus 1” is the counting pattern. A `Map` is safer than an object here, because a word like “constructor” already exists on every object.',
  },
] satisfies Exercise[];
