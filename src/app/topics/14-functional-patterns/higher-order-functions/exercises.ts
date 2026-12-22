import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'predicate-combinators',
    kind: 'write',
    title: 'Combine predicates',
    level: 'medium',
    interview: true,
    prompt:
      'Write three higher-order functions: `not(pred)` returns a predicate that gives the opposite result, `both(p1, p2)` returns one that is true when both are, and `either(p1, p2)` one that is true when at least one is. They\u2019re used like `ninjas.filter(both(isJonin, not(isLeaf)))`.',
    starter: `function not(pred) {}
function both(p1, p2) {}
function either(p1, p2) {}
`,
    solution: `const not = (pred) => (...args) => !pred(...args);
const both = (p1, p2) => (...args) => p1(...args) && p2(...args);
const either = (p1, p2) => (...args) => p1(...args) || p2(...args);
`,
    tests: `const ninjas = [
  { name: 'Kakashi', rank: 'Jonin', village: 'Leaf' },
  { name: 'Kisame', rank: 'Jonin', village: 'Mist' },
  { name: 'Lee', rank: 'Genin', village: 'Leaf' },
];
const isJonin = (n) => n.rank === 'Jonin';
const isLeaf = (n) => n.village === 'Leaf';
const names = (list) => list.map((n) => n.name);
test('not', () => {
  expect(names(ninjas.filter(not(isLeaf)))).toEqual(['Kisame']);
});
test('both', () => {
  expect(names(ninjas.filter(both(isJonin, not(isLeaf))))).toEqual(['Kisame']);
  expect(names(ninjas.filter(both(isJonin, isLeaf)))).toEqual(['Kakashi']);
});
test('either', () => {
  expect(names(ninjas.filter(either(isLeaf, isJonin)))).toEqual(['Kakashi', 'Kisame', 'Lee']);
});
test('results are real booleans for not', () => {
  expect(not(() => 'yes')()).toBe(false);
});`,
    hints: [
      'Each one returns a new function: `(...args) => …`.',
      'Inside, call the predicates with the same `...args` and combine with `!`, `&&` or `||`.',
    ],
    explanation:
      'Each helper takes predicates and returns a new predicate, so they can be nested freely. Passing `...args` along keeps them working for predicates with any number of parameters.',
  },
  {
    id: 'returned-functions',
    kind: 'predict',
    title: 'Functions that make functions',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function makeCounter(step) {
  let count = 0;
  return () => (count += step);
}

const byOne = makeCounter(1);
const byTen = makeCounter(10);

byOne();
byOne();
byTen();

console.log([byOne(), byTen(), makeCounter(5)()]);
console.log(typeof makeCounter(1), typeof makeCounter(1)());`,
    solution: `// Each makeCounter call creates its own count and step.
// byOne: 1, 2, then 3. byTen: 10, then 20. A fresh counter by 5 gives 5.
// makeCounter returns a function; calling that function returns a number.`,
    output: ['[3, 20, 5]', 'function number'],
    hints: ['Every call to `makeCounter` creates a separate `count`.'],
    explanation:
      'The returned arrow functions each close over their own `count` and `step`, so the counters don\u2019t share state. `makeCounter` is higher-order because it returns a function.',
  },
] satisfies Exercise[];
