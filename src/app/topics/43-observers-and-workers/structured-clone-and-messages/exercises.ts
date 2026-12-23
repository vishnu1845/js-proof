import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'clone-puzzle',
    kind: 'predict',
    title: 'What arrives?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const data = { list: [1, 2], when: new Date(0), nothing: undefined };
const viaClone = structuredClone(data);
const viaJson = JSON.parse(JSON.stringify(data));

data.list.push(3);
console.log(viaClone.list.length);
console.log(viaClone.when instanceof Date, viaJson.when instanceof Date);
console.log('nothing' in viaClone, 'nothing' in viaJson);`,
    solution: `// Both are deep copies. structuredClone keeps dates and undefined, JSON doesn't.`,
    output: ['2', 'true false', 'true false'],
    hints: ['What does JSON do with a `Date`, and with `undefined`?'],
    explanation:
      '`structuredClone` understands more types than JSON. What you send with `postMessage` arrives in the same way.',
  },
] satisfies Exercise[];
