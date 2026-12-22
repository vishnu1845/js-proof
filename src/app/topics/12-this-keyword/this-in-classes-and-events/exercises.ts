import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-class-callback',
    kind: 'fix',
    title: 'Fix the counter passed as a callback',
    level: 'medium',
    interview: true,
    prompt:
      '`[1, 2, 3].forEach(counter.increment)` should make `counter.count` 3, but it throws. Fix the `Counter` class so `increment` works even when it\u2019s passed around.',
    starter: `class Counter {
  count = 0;

  increment() {
    this.count += 1;
  }
}
`,
    solution: `class Counter {
  count = 0;

  // an arrow class field keeps this = the instance, however it's called
  increment = () => {
    this.count += 1;
  };
}
`,
    tests: `test('works as a forEach callback', () => {
  const counter = new Counter();
  [1, 2, 3].forEach(counter.increment);
  expect(counter.count).toBe(3);
});
test('works when taken out of the object', () => {
  const counter = new Counter();
  const { increment } = counter;
  increment();
  increment();
  expect(counter.count).toBe(2);
});
test('still works as a normal method call', () => {
  const counter = new Counter();
  counter.increment();
  expect(counter.count).toBe(1);
});
test('each counter is separate', () => {
  const a = new Counter();
  const b = new Counter();
  [1, 2].forEach(a.increment);
  expect(b.count).toBe(0);
});`,
    hints: [
      '`forEach` calls `increment` as a plain call; class code is strict, so `this` is `undefined`.',
      'Make `increment` an arrow function class field, or bind it in a constructor.',
    ],
    explanation:
      'A prototype method gets `this` from its call, and `forEach` calls it without an object. An arrow field is created per instance while `this` is that instance, so it keeps it. `this.increment = this.increment.bind(this)` in a constructor works too.',
  },
  {
    id: 'handler-this',
    kind: 'predict',
    title: 'this in a bubbling event',
    level: 'medium',
    env: 'dom',
    prompt:
      'A click on the `<li>` bubbles up to the `<ul>`, where the listener is. What does this code log?',
    starter: `const list = document.createElement('ul');
const item = document.createElement('li');
list.append(item);

list.addEventListener('click', function (event) {
  console.log([this === list, this === item, event.target === item, this === event.currentTarget]);
});

item.click();`,
    solution: `// this = the element the listener is on (the ul), which is event.currentTarget.
// event.target is where the click happened (the li).`,
    output: ['[true, false, true, true]'],
    hints: [
      '`this` in a regular handler is the element the listener was added to.',
      '`event.target` is where the event started; `event.currentTarget` is where the listener is.',
    ],
    explanation:
      'The listener is on the `<ul>`, so `this` and `event.currentTarget` are the list. The click started on the `<li>`, which is `event.target`. They differ whenever an event bubbles up to a parent\u2019s listener.',
  },
] satisfies Exercise[];
