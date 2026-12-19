import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'written-not-called',
    kind: 'predict',
    title: 'Which name does greet see?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log? Type one value per line, then run it to check.',
    starter: `const name = 'Sasuke';

function greet() {
  console.log(name);
}

function team7() {
  const name = 'Naruto';
  greet();
  console.log(name);
}

team7();`,
    solution: `// greet was written next to the outer name, so it logs 'Sasuke',
// even though it's called from inside team7.
// team7's own console.log sees its own name: 'Naruto'.`,
    output: ['Sasuke', 'Naruto'],
    hints: ['Look at where `greet` is **written**, not where it is called.'],
    explanation:
      'JavaScript uses lexical scope: `greet` sees the `name` next to its definition (`Sasuke`). Inside `team7`, the nearer `name` is `Naruto`.',
  },
  {
    id: 'var-vs-let-blocks',
    kind: 'predict',
    title: 'Two loops, two kinds of variable',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `for (var i = 0; i < 2; i++) {}
for (let j = 0; j < 2; j++) {}

console.log(i);
console.log(typeof j);`,
    solution: `// var belongs to the whole scope, so i is still there after the loop (and is 2).
// let belongs to the loop, so outside it there is no j: typeof gives 'undefined'.`,
    output: ['2', 'undefined'],
    hints: [
      '`var` ignores blocks; `let` lives only inside its loop.',
      'What is `i` when the loop stops?',
    ],
    explanation:
      '`var i` survives the loop with its last value, 2. `j` only exists inside its loop, and `typeof` on a name that isn\u2019t declared gives `undefined` instead of throwing.',
  },
  {
    id: 'fix-discount',
    kind: 'fix',
    title: 'Fix getDiscount()',
    level: 'easy',
    prompt:
      '`getDiscount(age)` should return `50` for anyone under 18 and `0` for everyone else. It throws instead. Run it, read the error, and fix it.',
    starter: `function getDiscount(age) {
  if (age < 18) {
    let discount = 50;
  } else {
    let discount = 0;
  }
  return discount;
}
`,
    solution: `function getDiscount(age) {
  let discount; // declared outside the blocks, so return can see it
  if (age < 18) {
    discount = 50;
  } else {
    discount = 0;
  }
  return discount;
}
`,
    tests: `test('gives 50 to a 12-year-old', () => {
  expect(getDiscount(12)).toBe(50);
});
test('gives 0 to a 30-year-old', () => {
  expect(getDiscount(30)).toBe(0);
});
test('gives 0 at exactly 18', () => {
  expect(getDiscount(18)).toBe(0);
});`,
    hints: [
      'Each `let discount` lives only inside its own `{ }`. Where is `return`?',
      'Declare `discount` once, before the `if`, and only assign it inside the blocks.',
    ],
    explanation:
      'A `let` inside `{ }` disappears at the closing brace, so `return discount` found no variable. Declaring it in the function body puts it in a scope that `return` can see.',
  },
] satisfies Exercise[];
