import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'shadow-levels',
    kind: 'predict',
    title: 'Three heroes',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `let hero = 'Luffy';

function sail(hero) {
  hero = 'Zoro';
  {
    let hero = 'Sanji';
    console.log(hero);
  }
  console.log(hero);
}

sail(hero);
console.log(hero);`,
    solution: `// The block's let hero shadows everything: 'Sanji'.
// The parameter hero was reassigned to 'Zoro' inside the function.
// The outer hero was never touched: 'Luffy'.`,
    output: ['Sanji', 'Zoro', 'Luffy'],
    hints: [
      'There are three different variables called `hero`: the outer one, the parameter, and the block one.',
      'Assigning to the parameter doesn\u2019t change the variable that was passed in.',
    ],
    explanation:
      'Each `hero` is a separate variable. The block\u2019s `let` hides the parameter, the parameter hides the outer variable, and reassigning the parameter never touches the outer one.',
  },
  {
    id: 'fix-shadowed-counter',
    kind: 'fix',
    title: 'Fix the click counter',
    level: 'easy',
    prompt:
      '`recordClick()` should add 1 to the outer `clicks` and return the new total. It always returns 1. Fix it.',
    starter: `let clicks = 0;

function recordClick() {
  let clicks = 0;
  clicks += 1;
  return clicks;
}
`,
    solution: `let clicks = 0;

function recordClick() {
  clicks += 1; // the outer clicks: no new variable shadows it
  return clicks;
}
`,
    tests: `test('counts across calls', () => {
  expect(recordClick()).toBe(1);
  expect(recordClick()).toBe(2);
  expect(recordClick()).toBe(3);
});
test('updates the outer variable', () => {
  expect(clicks).toBe(3);
});`,
    hints: ['The function declares its own `clicks`, which hides the outer one.'],
    explanation:
      'The inner `let clicks = 0` shadowed the outer variable and started from 0 on every call. Removing it makes `clicks += 1` update the outer counter.',
  },
] satisfies Exercise[];
