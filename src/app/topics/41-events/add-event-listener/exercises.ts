import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'once',
    kind: 'polyfill',
    title: 'Write once',
    level: 'easy',
    interview: true,
    env: 'dom',
    prompt:
      'Write `once(element, type, fn)` without the `once` option. `fn` runs at most one time and gets the event.',
    starter: `function once(element, type, fn) {
  element.addEventListener(type, fn);
}
`,
    solution: `function once(element, type, fn) {
  function handler(event) {
    element.removeEventListener(type, handler);
    fn(event);
  }
  element.addEventListener(type, handler);
}
`,
    tests: `test('runs one time and gets the event', () => {
  const button = document.createElement('button');
  const types = [];
  once(button, 'click', (event) => types.push(event.type));
  button.click();
  button.click();
  expect(types).toEqual(['click']);
});
test('other listeners stay', () => {
  const button = document.createElement('button');
  let n = 0;
  button.addEventListener('click', () => n++);
  once(button, 'click', () => {});
  button.click();
  button.click();
  expect(n).toBe(2);
});`,
    hints: [
      'You need your own function, so that you can remove it again.',
      'Inside the handler: first remove the handler, then call `fn(event)`.',
    ],
    explanation:
      '`removeEventListener` needs the same function that was added. So the wrapper gets a name, and it removes itself. Removing it first also helps if `fn` triggers the same event again.',
  },
] satisfies Exercise[];
