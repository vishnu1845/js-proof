import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'edge-puzzle',
    kind: 'predict',
    title: 'There and back again',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const there = (value) => JSON.parse(JSON.stringify(value));

console.log(there([NaN, -0, Infinity]));
console.log(typeof there(new Date(0)));
console.log(there({ a: [undefined] }));
console.log(there(9007199254740993));`,
    solution: `// NaN and Infinity become null, -0 becomes 0. A Date becomes text.
// The number loses its last digit already when JavaScript reads the code, not in JSON.`,
    output: ['[null, 0, null]', 'string', '{a: [null]}', '9007199254740992'],
    hints: ['Which numbers does JSON not have?', 'Is `9007199254740993` a safe integer?'],
    explanation:
      '`stringify` and `parse` together change more than people think. For a real copy, use `structuredClone`.',
  },
] satisfies Exercise[];
