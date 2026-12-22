import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'phases-trace',
    kind: 'predict',
    title: 'Trace both phases',
    level: 'medium',
    interview: true,
    prompt: 'Work out the creation phase first, then run the lines. What is logged?',
    starter: `function mission(rank) {
  console.log(rank, typeof squad, leader);
  var leader = 'Kakashi';
  function squad() {}
  console.log(leader);
}

mission('Genin');`,
    solution: `// Creation phase of mission's context: rank = 'Genin' (the argument),
// squad = the function, leader = undefined.
// Execution: log 'Genin function undefined', assign leader, log 'Kakashi'.`,
    output: ['Genin function undefined', 'Kakashi'],
    hints: [
      'In the creation phase, parameters get their arguments, functions are created complete and `var`s are `undefined`.',
    ],
    explanation:
      'Before the first line runs, `rank`, `squad` and `leader` all exist. Only `leader`\u2019s value waits for the execution phase, so the first log sees `undefined`.',
  },
  {
    id: 'let-in-creation',
    kind: 'predict',
    title: 'let in the creation phase',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `function check() {
  try {
    console.log(power);
  } catch (error) {
    console.log(error.name);
  }
  let power = 9000;
  console.log(power);
}

check();`,
    solution: `// Creation phase: power is created but uninitialised (TDZ).
// Reading it before its line throws a ReferenceError; after its line it's 9000.`,
    output: ['ReferenceError', '9000'],
    hints: ['A `let` exists after the creation phase, but can\u2019t be read until its line runs.'],
    explanation:
      'The creation phase registers `power` without a value. Reading it in the execution phase before the `let` line runs is the temporal dead zone: a `ReferenceError`.',
  },
] satisfies Exercise[];
