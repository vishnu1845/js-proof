import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fetch-puzzle',
    kind: 'predict',
    title: 'One await, two awaits',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const url = 'data:application/json,{"hp":100}';

const response = await fetch(url);
const body = response.json();

console.log(body instanceof Promise);
console.log(body.hp);
console.log((await body).hp);
console.log(response.bodyUsed);`,
    solution: `// json() returns a promise. A promise has no property hp.
// After reading, the body is used up.`,
    output: ['true', 'undefined', '100', 'true'],
    hints: ['What does `response.json()` return?'],
    explanation:
      'The missing second `await` is one of the most common bugs. Nothing crashes, you just get `undefined` everywhere.',
  },
] satisfies Exercise[];
