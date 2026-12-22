import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'nested-call-order',
    kind: 'predict',
    title: 'Order of logs across nested calls',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log, in order?',
    starter: `function first() {
  console.log('first start');
  second();
  console.log('first end');
}

function second() {
  console.log('second start');
  third();
  console.log('second end');
}

function third() {
  console.log('third');
}

first();`,
    solution: `// Each call pauses its caller until it returns:
// first starts → calls second → second starts → calls third → third logs
// third returns → second ends → second returns → first ends.`,
    output: ['first start', 'second start', 'third', 'second end', 'first end'],
    hints: ['A function call pauses the current function until the called one finishes.'],
    explanation:
      'Each call pushes a new execution context on the call stack and pauses the one below. The last context pushed (`third`) finishes first, then each caller continues where it stopped.',
  },
  {
    id: 'fresh-context',
    kind: 'predict',
    title: 'Does a call remember the last one?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `function count() {
  let calls = 0;
  calls += 1;
  return calls;
}

console.log(count(), count(), count());`,
    solution: `// Every call creates a new execution context with a new calls variable, starting at 0.`,
    output: ['1 1 1'],
    hints: ['Where does `calls` live, and how long does it live?'],
    explanation:
      '`calls` belongs to each call\u2019s own execution context. A new context (and a new `calls = 0`) is made every time, so every call returns 1. Remembering between calls needs a variable outside, or a closure (Topic 11).',
  },
] satisfies Exercise[];
