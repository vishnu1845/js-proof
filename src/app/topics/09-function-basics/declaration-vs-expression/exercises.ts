import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'call-before-definition',
    kind: 'predict',
    title: 'Calling before the definition',
    level: 'medium',
    interview: true,
    mode: 'script',
    prompt: 'This runs as a classic script. What does it log? (A caught error logs its name.)',
    starter: `function tryCall(label, fn) {
  try {
    console.log(label, fn());
  } catch (error) {
    console.log(label, error.name);
  }
}

tryCall('declaration:', () => jutsuA());
tryCall('var expression:', () => jutsuB());
tryCall('const expression:', () => jutsuC());

function jutsuA() {
  return 'Rasengan';
}
var jutsuB = function () {
  return 'Chidori';
};
const jutsuC = function () {
  return 'Amaterasu';
};`,
    solution: `// The declaration is ready: Rasengan.
// var jutsuB exists but is undefined: calling it is a TypeError.
// const jutsuC is in its TDZ: ReferenceError.`,
    output: [
      'declaration: Rasengan',
      'var expression: TypeError',
      'const expression: ReferenceError',
    ],
    hints: [
      'Declarations are created complete before any code runs.',
      'A `var` starts as `undefined`; a `const` can\u2019t be touched before its line.',
    ],
    explanation:
      'All three names are hoisted, but differently: the declaration with its function, `var` with `undefined` (so the call fails with a `TypeError`), and `const` uninitialised (a `ReferenceError`).',
  },
  {
    id: 'fix-early-call',
    kind: 'fix',
    title: 'Fix the early call',
    level: 'easy',
    prompt:
      "`team` should be `['Naruto!', 'Sasuke!']`, but the code throws because `shout` is used before its line. Fix it without moving the `team` line: turn `shout` into a function declaration.",
    starter: `const team = ['Naruto', 'Sasuke'].map((name) => shout(name));

const shout = function (name) {
  return name + '!';
};
`,
    solution: `const team = ['Naruto', 'Sasuke'].map((name) => shout(name));

function shout(name) {
  return name + '!'; // a declaration is ready before the first line runs
}
`,
    tests: `test('team is shouted', () => {
  expect(team).toEqual(['Naruto!', 'Sasuke!']);
});
test('shout works on its own', () => {
  expect(shout('Lee')).toBe('Lee!');
});`,
    hints: [
      'A `const` holding a function can\u2019t be used before its line; a function declaration can.',
    ],
    explanation:
      'Function declarations are set up in the creation phase, so `shout` exists when `map` calls it on the first line. The expression version was still in its TDZ.',
  },
] satisfies Exercise[];
