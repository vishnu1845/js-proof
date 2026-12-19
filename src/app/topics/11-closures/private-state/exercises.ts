import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'secret-box',
    kind: 'predict',
    title: 'Can you overwrite the secret?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `function createSecret(secret) {
  return { reveal: () => secret };
}

const box = createSecret('Itachi');
box.secret = 'Kisame';

console.log(box.reveal());
console.log(box.secret);`,
    solution: `// reveal reads the variable secret in the closure: still 'Itachi'.
// box.secret is a new property that has nothing to do with it: 'Kisame'.`,
    output: ['Itachi', 'Kisame'],
    hints: ['Is `secret` a property of `box`, or a variable?'],
    explanation:
      '`reveal` closes over the **variable** `secret`. Setting `box.secret` only adds a property to the object, so the closure keeps `Itachi`.',
  },
  {
    id: 'private-stack',
    kind: 'write',
    title: 'A stack with private items',
    level: 'medium',
    interview: true,
    prompt:
      'Write `createStack()`. It returns an object with `push(item)`, `pop()` (removes and returns the last item, or `undefined` when empty), `peek()` (returns the last item without removing it) and `size()`. Keep the items private: the object should only have functions on it.',
    starter: `function createStack() {
  // keep the items in a variable here

  return {};
}

// Try it, then press Run:
// const stack = createStack();
// stack.push('Goku');
// stack.push('Vegeta');
// console.log(stack.pop(), stack.size()); // Vegeta 1
`,
    solution: `function createStack() {
  const items = []; // private: only the four functions below can see it

  return {
    push: (item) => {
      items.push(item);
    },
    pop: () => items.pop(),
    peek: () => items[items.length - 1],
    size: () => items.length,
  };
}
`,
    tests: `test('pop returns the last item pushed', () => {
  const stack = createStack();
  stack.push('Goku');
  stack.push('Vegeta');
  expect(stack.pop()).toBe('Vegeta');
  expect(stack.pop()).toBe('Goku');
});
test('pop on an empty stack returns undefined', () => {
  expect(createStack().pop()).toBeUndefined();
});
test('peek shows the top without removing it', () => {
  const stack = createStack();
  stack.push(1);
  stack.push(2);
  expect(stack.peek()).toBe(2);
  expect(stack.size()).toBe(2);
});
test('size counts the items', () => {
  const stack = createStack();
  expect(stack.size()).toBe(0);
  stack.push('a');
  stack.pop();
  expect(stack.size()).toBe(0);
});
test('two stacks are independent', () => {
  const a = createStack();
  const b = createStack();
  a.push('x');
  expect(b.size()).toBe(0);
});
test('the items are private (only functions on the object)', () => {
  const stack = createStack();
  expect(Object.keys(stack).sort()).toEqual(['peek', 'pop', 'push', 'size']);
  expect(Object.values(stack).every((value) => typeof value === 'function')).toBe(true);
});`,
    hints: [
      'Put an array in a variable inside `createStack`, before the `return`.',
      'Arrays already have `push` and `pop`; your functions can call them on the private array.',
      '`peek` is `items[items.length - 1]` and `size` is `items.length`.',
    ],
    explanation:
      'The array lives in the closure, so only `push`, `pop`, `peek` and `size` can touch it. Each `createStack()` call makes a new array, so stacks never share items.',
  },
] satisfies Exercise[];
