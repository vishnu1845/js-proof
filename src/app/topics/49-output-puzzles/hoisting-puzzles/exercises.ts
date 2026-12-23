import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'hoist-1',
    kind: 'predict',
    title: 'var in a function',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `var level = 1;

function play() {
  console.log(level);
  var level = 2;
  console.log(level);
}

play();
console.log(level);`,
    solution: `// The inner var level exists from the start of play(), as undefined.`,
    output: ['undefined', '2', '1'],
    hints: ['Is there a `level` inside `play`? Where does it start to exist?'],
    explanation:
      "The declaration goes to the top of the function, the value doesn't. The outer `level` is never touched.",
  },
  {
    id: 'hoist-2',
    kind: 'predict',
    title: 'Function or variable?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function test() {
  console.log(typeof run);
  var run = 5;
  function run() {}
  console.log(typeof run);
}
test();`,
    solution: `// Round 1: the function wins. Round 2: the assignment run = 5 happens.`,
    output: ['function', 'number'],
    hints: ['Both have the same name. Who wins at the start?'],
    explanation:
      'At the start `run` is the function. The line `var run = 5` then gives it the number.',
  },
  {
    id: 'hoist-3',
    kind: 'predict',
    title: 'Two functions with one name',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function test() {
  return inner();
  function inner() {
    return 'first';
  }
  function inner() {
    return 'second';
  }
}
console.log(test());

const later = typeof laterFn;
var laterFn = () => 'arrow';
console.log(later, laterFn());`,
    solution: `// The second function replaces the first one before any line runs.
// var laterFn is undefined until its line.`,
    output: ['second', 'undefined arrow'],
    hints: [
      'All functions are created before the first line runs. What happens with the same name?',
    ],
    explanation:
      'Functions after a `return` are still hoisted. With the same name, the last one stays.',
  },
  {
    id: 'hoist-4',
    kind: 'predict',
    title: 'The hidden outer variable',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let x = 'outer';
{
  try {
    console.log(x);
  } catch (error) {
    console.log(error.name);
  }
  let x = 'inner';
  console.log(x);
}
console.log(x);`,
    solution: `// Inside the block there is another x, and it can't be used before its line.`,
    output: ['ReferenceError', 'inner', 'outer'],
    hints: ['Which `x` does the first `console.log` mean?'],
    explanation:
      "The inner `x` belongs to the whole block. Above its line it's in the temporal dead zone.",
  },
  {
    id: 'hoist-5',
    kind: 'predict',
    title: 'An if that never runs',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function check() {
  if (false) {
    var message = 'hidden';
    let secret = 'very hidden';
  }
  console.log(message);
  console.log(typeof secret);
}
check();`,
    solution: `// var belongs to the function, even from a block that never runs. let stays in its block.`,
    output: ['undefined', 'undefined'],
    hints: [
      'Where does a `var` live: in the block or in the function?',
      "`typeof` with a name that doesn't exist gives…?",
    ],
    explanation:
      "Two times `undefined`, for two reasons: `message` exists without a value, `secret` doesn't exist here at all, and `typeof` is the only one that doesn't complain.",
  },
] satisfies Exercise[];
