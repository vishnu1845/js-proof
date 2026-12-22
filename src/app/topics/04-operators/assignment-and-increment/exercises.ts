import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'prefix-postfix',
    kind: 'predict',
    title: 'Prefix vs postfix',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let i = 0;
const picks = [i++, i++, ++i, i--, i];
console.log(picks, i);

let a;
let b = 3;
a = b += 2;
console.log(a, b);`,
    solution: `// i++ gives 0 (i=1), i++ gives 1 (i=2), ++i gives 3 (i=3), i-- gives 3 (i=2), i is 2.
// b += 2 makes b 5, and that value is assigned to a.`,
    output: ['[0, 1, 3, 3, 2] 2', '5 5'],
    hints: [
      'Track `i` step by step, left to right.',
      'Postfix gives the value before the change; prefix gives the value after.',
    ],
    explanation:
      'Array items are evaluated left to right, and each postfix step hands out the old value while changing `i`. A compound assignment is an expression too, so `a = b += 2` assigns `b`\u2019s new value to `a`.',
  },
  {
    id: 'string-increment',
    kind: 'predict',
    title: 'Incrementing strings',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `let x = '5';
let y = '5';
let z = '5';

x++;
y += 1;
z -= 1;

console.log([x, y, z]);
console.log([typeof x, typeof y, typeof z]);`,
    solution: `// ++ converts to a number: 6. += with a string joins: '51'. -= converts: 4.`,
    output: ["[6, '51', 4]", "['number', 'string', 'number']"],
    hints: ['`x++` is like `x = Number(x) + 1`, but `y += 1` is `y = y + 1`.'],
    explanation:
      '`++` and `--` always convert to a number first. `+=` uses `+`, which joins when either side is a string, while `-=` uses `-`, which always converts to numbers.',
  },
] satisfies Exercise[];
