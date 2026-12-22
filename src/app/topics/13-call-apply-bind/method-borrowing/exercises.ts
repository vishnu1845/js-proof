import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'borrow-for-arguments',
    kind: 'write',
    title: 'Borrow array methods for arguments',
    level: 'medium',
    interview: true,
    prompt:
      "Without rest parameters, `Array.from` or spread, write two functions that use the `arguments` object by **borrowing** array methods with `call`: `joinAll(...)` joins all arguments with `'-'`, and `longest(...)` returns the longest string argument (the first one if tied, `undefined` if none).",
    starter: `function joinAll() {
  return arguments.join('-');
}

function longest() {
  return arguments.reduce((a, b) => (b.length > a.length ? b : a));
}
`,
    solution: `function joinAll() {
  return Array.prototype.join.call(arguments, '-');
}

function longest() {
  if (arguments.length === 0) return undefined;
  return Array.prototype.reduce.call(arguments, (a, b) => (b.length > a.length ? b : a));
}
`,
    tests: `test('joinAll', () => {
  expect(joinAll('fire', 'water', 'wind')).toBe('fire-water-wind');
  expect(joinAll()).toBe('');
});
test('longest', () => {
  expect(longest('Lee', 'Shikamaru', 'Ino')).toBe('Shikamaru');
  expect(longest('abc', 'xyz')).toBe('abc');
  expect(longest()).toBeUndefined();
});`,
    hints: [
      '`arguments` has `length` and indexes, but not `join` or `reduce`.',
      "Borrow them: `Array.prototype.join.call(arguments, '-')`.",
      '`reduce` with no items and no starting value throws, so check for zero arguments first.',
    ],
    explanation:
      'Generic array methods only read `this.length` and `this[i]`, which `arguments` provides. `call` lends them the method. In new code, `...args` gives you a real array directly.',
  },
  {
    id: 'borrowing-puzzle',
    kind: 'predict',
    title: 'Borrowing on array-likes',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const crew = { 0: 'Luffy', 1: 'Zoro', length: 2 };

console.log(Array.prototype.indexOf.call(crew, 'Zoro'));
console.log(Array.prototype.map.call(crew, (name) => name.length));
console.log(Array.prototype.slice.call('Nami', 1));
console.log(Array.isArray(crew), Array.isArray(Array.prototype.slice.call(crew)));

const fake = { length: 3 };
console.log(Array.prototype.map.call(fake, () => 'x').length);`,
    solution: `// indexOf and map read length and the indexes: 1 and [5, 4].
// slice on a string gives an array of its characters from 1.
// crew stays a plain object; slice returns a real array.
// map on { length: 3 } has no items (holes), but the result still has length 3.`,
    output: ['1', '[5, 4]', "['a', 'm', 'i']", 'false true', '3'],
    hints: [
      'Array methods only care about `length` and numbered keys.',
      'Methods that create arrays (`map`, `slice`) return real arrays.',
    ],
    explanation:
      'The borrowed methods treat `crew` and the string like arrays. Methods that build a new array return a real one, sized from `length`, even when the indexes are missing (holes).',
  },
] satisfies Exercise[];
