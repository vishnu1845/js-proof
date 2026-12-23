import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'generator-order',
    kind: 'predict',
    title: 'When does it run?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function* gen() {
  console.log('A');
  yield 1;
  console.log('B');
  yield 2;
  console.log('C');
}

const it = gen();
console.log('D');
for (const n of it) console.log(n);
console.log(it.next().done);`,
    solution: `// Calling gen() runs nothing, so D comes first.
// The loop runs it piece by piece. After the loop it is finished.`,
    output: ['D', 'A', '1', 'B', '2', 'C', 'true'],
    hints: ['Is `A` printed when you call `gen()`?', 'What runs after the last `yield`?'],
    explanation:
      'The code runs only when somebody asks for a value. After `2` the loop asks once more: `C` is printed, the function ends, and `done` is `true`.',
  },
] satisfies Exercise[];
