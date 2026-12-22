import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'function-vs-var',
    kind: 'predict',
    title: 'Function vs var with the same name',
    level: 'hard',
    interview: true,
    mode: 'script',
    prompt: 'What does this code log? (It runs as a classic script.)',
    starter: `console.log(typeof jutsu);

var jutsu = 'Rasengan';

console.log(typeof jutsu);

function jutsu() {
  return 'Shadow Clone';
}

console.log(typeof jutsu);`,
    solution: `// Creation phase: jutsu is the function (a var never overwrites it here).
// Execution: 'function', then jutsu = 'Rasengan' runs: 'string'.
// The function declaration line does nothing at run time: still 'string'.`,
    output: ['function', 'string', 'string'],
    hints: [
      'In the creation phase, which wins: the function declaration or the `var`?',
      'In the execution phase, a function declaration line doesn\u2019t assign anything.',
    ],
    explanation:
      "The creation phase sets `jutsu` to the function, and the `var` doesn\u2019t replace it. The assignment `jutsu = 'Rasengan'` runs in the execution phase, after the first log. The function declaration itself is skipped at run time.",
  },
  {
    id: 'hoisting-in-function',
    kind: 'predict',
    title: 'Hoisting inside a call',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `function test() {
  console.log(a);
  console.log(b());
  try {
    console.log(c);
  } catch (error) {
    console.log(error.name);
  }
  try {
    d();
  } catch (error) {
    console.log(error.name);
  }

  var a = 1;
  function b() {
    return 2;
  }
  let c = 3;
  var d = () => 4;
}

test();`,
    solution: `// test's creation phase: a = undefined, b = the function, c uninitialised, d = undefined.
// So: undefined, 2, ReferenceError (TDZ), TypeError (d is undefined, not a function).`,
    output: ['undefined', '2', 'ReferenceError', 'TypeError'],
    hints: [
      'List each name and what the creation phase gives it: `var` → undefined, function declaration → the function, `let` → uninitialised.',
      '`d` is a `var` that will hold an arrow function later. What is it before that?',
    ],
    explanation:
      'The creation phase of `test` sets up all four names. `a` and `d` are `undefined`, `b` is ready, `c` is in its TDZ. Calling `undefined` gives a `TypeError`; reading `c` early gives a `ReferenceError`.',
  },
] satisfies Exercise[];
