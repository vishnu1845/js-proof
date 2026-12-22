import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'twelve-classics',
    kind: 'predict',
    title: '12 coercion classics',
    level: 'hard',
    interview: true,
    prompt: 'What does each expression give? Strings show with quotes inside the arrays.',
    starter: `console.log([1 + '1', '1' - 1, true + 1, [] + 1]);
console.log([null + 1, undefined + 1, '5' * '2', [2] * [3]]);
console.log([[] == '', [0] == false, null == 0, NaN == NaN]);`,
    solution: `// 1 + '1' → '11' · '1' - 1 → 0 · true + 1 → 2 · [] + 1 → '' + 1 → '1'
// null + 1 → 1 · undefined + 1 → NaN · '5' * '2' → 10 · [2] * [3] → '2' * '3' → 6
// [] == '' → '' == '' → true · [0] == false → '0' == 0 → true
// null == 0 → false (null only equals undefined) · NaN == NaN → false`,
    output: ["['11', 0, 2, '1']", '[1, NaN, 10, 6]', '[true, true, false, false]'],
    hints: [
      '`+` joins when either side is a string (arrays become strings first). Other maths operators always convert to numbers.',
      '`null` is 0 in maths but only `== undefined`. `NaN` never equals anything.',
    ],
    explanation:
      'Each answer follows from the rules: objects become primitives, `+` prefers strings, other operators want numbers, and `==` converts booleans and objects before comparing, with `null`/`undefined` and `NaN` as special cases.',
  },
  {
    id: 'bang-array',
    kind: 'predict',
    title: 'The famous one',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(![]);
console.log([] == ![]);
console.log([] === ![]);`,
    solution: `// [] is an object, so it's truthy: ![] is false.
// [] == false: false → 0, [] → '' → 0, so 0 == 0: true.
// === never converts: an array and a boolean are different types: false.`,
    output: ['false', 'true', 'false'],
    hints: [
      'Is an empty array truthy or falsy?',
      'Then follow `==`: booleans become numbers, objects become primitives, strings become numbers.',
    ],
    explanation:
      '`![]` is `false` because every object is truthy. `==` then turns both sides into `0`, so `[] == ![]` is `true`, while `===` simply sees two different types.',
  },
] satisfies Exercise[];
