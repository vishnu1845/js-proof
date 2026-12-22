import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-foreach-return',
    kind: 'fix',
    title: 'Fix the return inside forEach',
    level: 'medium',
    interview: true,
    prompt:
      '`hasNegative(numbers)` should return `true` if any number is below zero. It always returns `false`. Fix it, and make it stop at the first negative number.',
    starter: `function hasNegative(numbers) {
  numbers.forEach((n) => {
    if (n < 0) return true;
  });
  return false;
}
`,
    solution: `function hasNegative(numbers) {
  return numbers.some((n) => n < 0); // stops at the first match
}
`,
    tests: `test('finds a negative number', () => {
  expect(hasNegative([1, -2, 3])).toBe(true);
});
test('no negatives', () => {
  expect(hasNegative([0, 5, 10])).toBe(false);
  expect(hasNegative([])).toBe(false);
});
test('stops at the first negative', () => {
  let checks = 0;
  const numbers = [-1, 2, 3, 4];
  const spy = new Proxy(numbers, {
    get(target, key) {
      if (/^[0-9]+$/.test(String(key))) checks++;
      return Reflect.get(target, key);
    },
  });
  hasNegative(spy);
  expect(checks).toBe(1);
});`,
    hints: [
      '`return` inside the `forEach` callback only ends that callback, not `hasNegative`.',
      '`numbers.some((n) => n < 0)` returns `true` at the first match. A `for...of` loop with `return true` works too.',
    ],
    explanation:
      'The `return true` belonged to the arrow function, so `forEach` ignored it and `hasNegative` reached `return false`. `some` is made for this question and stops as soon as it gets `true`.',
  },
  {
    id: 'holes-puzzle',
    kind: 'predict',
    title: 'Loops and holes',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `const scrolls = ['fire', , 'water']; // a hole at index 1

let forEachCount = 0;
scrolls.forEach(() => forEachCount++);

let forOfCount = 0;
for (const scroll of scrolls) forOfCount++;

const inKeys = [];
for (const key in scrolls) inKeys.push(key);

console.log(forEachCount, forOfCount, inKeys);
console.log(scrolls.map((s) => s.toUpperCase()));`,
    solution: `// forEach skips holes: 2. for...of visits every index, giving undefined for the hole: 3.
// for...in lists only existing keys: '0' and '2'.
// map skips the hole too, and keeps it in the result.`,
    output: ["2 3 ['0', '2']", "['FIRE', empty, 'WATER']"],
    hints: [
      'Array methods skip missing indexes; `for...of` doesn\u2019t.',
      '`map` keeps holes where they were.',
    ],
    explanation:
      'A hole is a missing index, not an `undefined` value. Array methods and `for...in` skip it; the iterator used by `for...of` walks every index up to `length` and yields `undefined`. Avoid holes: they behave differently everywhere.',
  },
] satisfies Exercise[];
