import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'let-outside-loop',
    kind: 'predict',
    title: 'let, but outside the loop',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let i = 0;
const getters = [];

for (; i < 3; i++) {
  getters.push(() => i);
}

console.log(getters[0](), getters[2]());`,
    solution: `// i is declared before the loop, so there is only one i.
// Every getter reads it after the loop, when it is 3.
let i = 0;`,
    output: ['3 3'],
    hints: ['Where is `i` declared: in the loop header, or before the loop?'],
    explanation:
      'The fresh-copy-per-round rule only applies to a `let` in the loop header. Here `i` is declared before the loop, so all getters share it and see `3`.',
  },
  {
    id: 'fix-click-handlers',
    kind: 'fix',
    title: 'Fix the click handlers',
    level: 'easy',
    interview: true,
    prompt:
      '`makeHandlers(labels)` returns one function per label. Calling a handler should return `"Clicked <label>"`. Right now every handler says `"Clicked undefined"`. Fix it.',
    starter: `function makeHandlers(labels) {
  const handlers = [];
  for (var i = 0; i < labels.length; i++) {
    handlers.push(() => \`Clicked \${labels[i]}\`);
  }
  return handlers;
}
`,
    solution: `function makeHandlers(labels) {
  const handlers = [];
  for (let i = 0; i < labels.length; i++) {
    handlers.push(() => \`Clicked \${labels[i]}\`); // each handler keeps its own i
  }
  return handlers;
}
`,
    tests: `test('the first handler names the first label', () => {
  const [save] = makeHandlers(['Save', 'Delete']);
  expect(save()).toBe('Clicked Save');
});
test('the last handler names the last label', () => {
  const handlers = makeHandlers(['Save', 'Edit', 'Delete']);
  expect(handlers[2]()).toBe('Clicked Delete');
});
test('one handler per label', () => {
  expect(makeHandlers(['a', 'b', 'c'])).toHaveLength(3);
  expect(makeHandlers([])).toHaveLength(0);
});`,
    hints: [
      'When a handler runs, the loop is over. What is `i` then, and what is `labels[i]`?',
      'Change one word so that each round gets its own `i`.',
    ],
    explanation:
      'With `var`, every handler read the same `i`, which ended at `labels.length`, one past the last label, so `labels[i]` was `undefined`. `let` gives each handler its own `i`.',
  },
  {
    id: 'change-i-in-body',
    kind: 'predict',
    title: 'Changing i inside the body',
    level: 'hard',
    prompt:
      'Each round gets its own `i`, but this loop also changes `i` inside the body. What does it log?',
    starter: `for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
  i++;
}`,
    solution: `// Round 1: i is 0, the body makes it 1, so this round's timer logs 1.
// The next round copies 1, then i++ makes it 2. The body makes it 3: logs 3.
// The next round copies 3, i++ makes it 4, and 4 < 3 is false: the loop ends.`,
    output: ['1', '3'],
    hints: [
      'A timer logs its round\u2019s `i` at the end of the round, after the body changed it.',
      'Between rounds: copy the value into a new `i`, then run `i++`, then check `i < 3`.',
    ],
    explanation:
      'Each callback closes over its own round\u2019s `i`, which the body bumped before the timer ran. Only two rounds happen: `i` is 1 at the end of the first and 3 at the end of the second.',
  },
] satisfies Exercise[];
