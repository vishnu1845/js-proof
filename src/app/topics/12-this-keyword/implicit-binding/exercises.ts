import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'last-object-wins',
    kind: 'predict',
    title: 'Which object is before the dot?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function describe() {
  return this.name;
}

const sword = { name: 'Wado Ichimonji', describe };
const zoro = { name: 'Zoro', sword, describe };
const crew = { name: 'Straw Hats', captain: { name: 'Luffy', describe }, zoro };

console.log(zoro.describe());
console.log(zoro.sword.describe());
console.log(crew.captain.describe());
console.log(crew.zoro.sword.describe());`,
    solution: `// Only the last object before the dot becomes this.`,
    output: ['Zoro', 'Wado Ichimonji', 'Luffy', 'Wado Ichimonji'],
    hints: ['In `a.b.c()`, `this` is `a.b`.'],
    explanation:
      'Implicit binding uses the object the function was read from, the last one before the dot. However long the chain is, only that final object matters.',
  },
  {
    id: 'chainable-counter',
    kind: 'write',
    title: 'A chainable counter',
    level: 'medium',
    prompt:
      'Write `makeCounter()` that returns an object with a `count` property (starting at 0) and two methods that use `this`: `add(n)` adds `n` to `count`, and `reset()` sets it back to 0. Both must return the object, so calls can be chained.',
    starter: `function makeCounter() {
  return {
    count: 0,
  };
}
`,
    solution: `function makeCounter() {
  return {
    count: 0,
    add(n) {
      this.count += n; // this = the counter the method was called on
      return this; // so the next call can chain
    },
    reset() {
      this.count = 0;
      return this;
    },
  };
}
`,
    tests: `test('add() adds and can be chained', () => {
  const counter = makeCounter();
  expect(counter.add(2).add(3).count).toBe(5);
});
test('add() returns the same object', () => {
  const counter = makeCounter();
  expect(counter.add(1)).toBe(counter);
});
test('reset() goes back to 0 and chains', () => {
  const counter = makeCounter();
  expect(counter.add(7).reset().add(1).count).toBe(1);
});
test('two counters are separate', () => {
  const a = makeCounter();
  const b = makeCounter();
  a.add(10);
  expect(b.count).toBe(0);
});`,
    hints: [
      'Inside a method called as `counter.add(2)`, `this` is `counter`.',
      'End each method with `return this;`.',
    ],
    explanation:
      'Each method uses `this` to reach the object it was called on, so one set of methods works for every counter. Returning `this` hands the same object to the next call in the chain.',
  },
] satisfies Exercise[];
