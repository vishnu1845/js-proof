import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'hoisting-three-ways',
    kind: 'predict',
    title: 'Hoisting: var, let and function',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `console.log(typeof attack);
console.log(chakra);

try {
  console.log(rank);
} catch (error) {
  console.log(error.name);
}

function attack() {}
var chakra = 100;
let rank = 'Jonin';`,
    solution: `// attack is a function declaration: ready before its line, so typeof is 'function'.
// chakra is a var: it exists, but holds undefined until its line runs.
// rank is a let: using it before its line throws a ReferenceError (TDZ).`,
    output: ['function', 'undefined', 'ReferenceError'],
    hints: [
      'Function declarations are created complete; `var` starts as `undefined`.',
      'What happens to a `let` that is used before its line?',
    ],
    explanation:
      'All three names exist before the code runs, but in different states: the function is ready, `var` is `undefined`, and `let` is in the temporal dead zone, so reading it throws.',
  },
  {
    id: 'var-shadow-hoist',
    kind: 'predict',
    title: 'The hoisted var inside a function',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `var leader = 'Hashirama';

function village() {
  console.log(leader);
  if (false) {
    var leader = 'Madara';
  }
  console.log(leader);
}

village();`,
    solution: `// var leader inside the function is created for the whole function,
// even though its if never runs. It shadows the outer leader and stays undefined.`,
    output: ['undefined', 'undefined'],
    hints: [
      'A `var` belongs to the whole function, even inside a block that never runs.',
      'Is the outer `leader` visible inside `village` at all?',
    ],
    explanation:
      'The inner `var leader` is created when `village` starts, before any line runs, and it shadows the outer variable. The assignment is inside `if (false)`, so it never happens: both logs print `undefined`.',
  },
] satisfies Exercise[];
