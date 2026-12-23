import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'buffer-puzzle',
    kind: 'predict',
    title: 'Shared memory',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const a = new Uint8Array([10, 20, 30]);
const b = new Uint8Array(a); // from an array
const c = new Uint8Array(a.buffer); // from the buffer

a[0] = 1;
console.log(b[0], c[0]);
console.log(a.buffer === c.buffer, a.buffer === b.buffer);`,
    solution: `// From another array: the values are copied. From its buffer: the memory is shared.`,
    output: ['10 1', 'true false'],
    hints: ['What do you pass in: an array with values, or the memory itself?'],
    explanation:
      '`new Uint8Array(array)` makes new memory with copied values. `new Uint8Array(buffer)` is a second view on the same memory.',
  },
] satisfies Exercise[];
