import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'big-ordering-puzzle',
    kind: 'predict',
    title: 'The big ordering puzzle',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log('A');

setTimeout(() => {
  console.log('B');
  Promise.resolve().then(() => console.log('C'));
}, 0);

Promise.resolve().then(() => {
  console.log('D');
  setTimeout(() => console.log('E'), 0);
});

queueMicrotask(() => console.log('F'));

(async () => {
  console.log('G');
  await undefined;
  console.log('H');
})();

new Promise((resolve) => {
  console.log('I');
  resolve();
}).then(() => console.log('J'));

console.log('K');`,
    solution: `// Sync: A, G (async starts sync), I (executor is sync), K.
// Microtasks, in queue order: D (queues timer E), F, H, J.
// Tasks: B (queued by the script) and its microtask C, then E.`,
    output: ['A', 'G', 'I', 'K', 'D', 'F', 'H', 'J', 'B', 'C', 'E'],
    hints: [
      'First pass: only the synchronous logs. Remember the async function and the promise executor start synchronously.',
      'Microtasks in the order they were queued: then, queueMicrotask, await, then.',
      'Timer B was queued by the script; timer E was queued later, by a microtask. B\u2019s own microtask runs before E.',
    ],
    explanation:
      'Synchronous code runs first, including the start of the async function and the promise executor. Then the four microtasks in order. Then each task runs, followed by its microtasks, so C comes before E.',
  },
  {
    id: 'click-and-microtasks',
    kind: 'predict',
    title: 'click() and microtasks',
    level: 'hard',
    interview: true,
    env: 'dom',
    prompt: 'This code clicks the button from JavaScript with `button.click()`. What does it log?',
    starter: `const button = document.createElement('button');

button.addEventListener('click', () => {
  Promise.resolve().then(() => console.log('micro 1'));
  console.log('listener 1');
});

button.addEventListener('click', () => {
  Promise.resolve().then(() => console.log('micro 2'));
  console.log('listener 2');
});

button.click();
console.log('after click()');`,
    solution: `// button.click() runs both listeners synchronously, inside the current script,
// so the call stack is never empty between them: microtasks wait until the script ends.
// (A real user click is different: each listener is called with an empty stack,
// so you'd see listener 1, micro 1, listener 2, micro 2.)`,
    output: ['listener 1', 'listener 2', 'after click()', 'micro 1', 'micro 2'],
    hints: [
      '`click()` from code calls the listeners like normal functions, right now.',
      'Microtasks run when the call stack is empty. Is it empty between the two listeners?',
    ],
    explanation:
      'With `click()` from code, the script is still on the stack between the listeners, so both promise callbacks wait until the script finishes. When a user clicks, the browser calls each listener from an empty stack, so each listener\u2019s microtask runs right after it.',
  },
] satisfies Exercise[];
