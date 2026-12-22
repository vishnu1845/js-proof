import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'sum-rest',
    kind: 'write',
    title: 'sum(...numbers)',
    level: 'easy',
    interview: true,
    prompt:
      'Write `sum(...numbers)` that adds up any number of arguments, and `average(...numbers)` that returns their average (or `0` when there are none). Use rest parameters, not `arguments`.',
    starter: `function sum() {
  return arguments.reduce((total, n) => total + n, 0);
}

function average() {}
`,
    solution: `function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

function average(...numbers) {
  return numbers.length === 0 ? 0 : sum(...numbers) / numbers.length; // spread back into sum
}
`,
    tests: `test('sum adds every argument', () => {
  expect(sum(1, 2, 3, 4)).toBe(10);
  expect(sum(5)).toBe(5);
  expect(sum()).toBe(0);
});
test('average', () => {
  expect(average(2, 4, 6)).toBe(4);
  expect(average()).toBe(0);
});`,
    hints: [
      '`arguments` has no `reduce`; `...numbers` is a real array.',
      'Inside `average`, pass the array on with spread: `sum(...numbers)`.',
    ],
    explanation:
      'A rest parameter is a real array, so `reduce` works directly and an empty call gives `[]`. Spread passes the array back out as separate arguments.',
  },
  {
    id: 'rest-vs-arguments',
    kind: 'predict',
    title: 'Rest vs arguments',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function mission(leader, ...team) {
  return [arguments.length, team.length, Array.isArray(team), Array.isArray(arguments)];
}

console.log(mission('Kakashi', 'Naruto', 'Sakura'));
console.log(mission('Guy'));
console.log([mission.length, ((a, b, ...c) => 0).length]);

function outer() {
  const inner = () => arguments[0];
  return inner('ignored');
}
console.log(outer('from outer'));`,
    solution: `// arguments counts all 3; team holds the 2 after leader. team is an array, arguments isn't.
// With one argument, team is an empty array.
// length counts only parameters before the rest: 1 and 2.
// Arrows have no arguments of their own: they see outer's.`,
    output: ['[3, 2, true, false]', '[1, 0, true, false]', '[1, 2]', 'from outer'],
    hints: [
      '`arguments` includes every argument; the rest parameter only the remaining ones.',
      'An arrow function uses the `arguments` of the function around it.',
    ],
    explanation:
      'The rest parameter is a real array of the leftovers (empty if none), while `arguments` is array-like and holds everything. Arrow functions don\u2019t have their own `arguments`, so `inner` reads `outer`\u2019s.',
  },
] satisfies Exercise[];
