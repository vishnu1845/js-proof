import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'stringify-puzzle',
    kind: 'predict',
    title: 'What survives?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(JSON.stringify({ a: undefined, b: () => 1, c: NaN, d: null }));
console.log(JSON.stringify([undefined, () => 1, NaN]));
console.log(JSON.stringify({ when: new Date(0), set: new Set([1]) }));`,
    solution: `// Objects leave out undefined and functions. NaN becomes null.
// Arrays keep the place with null. A Date becomes ISO text, a Set becomes {}.`,
    output: [
      '{"c":null,"d":null}',
      '[null,null,null]',
      '{"when":"1970-01-01T00:00:00.000Z","set":{}}',
    ],
    hints: [
      'Is it an object or an array? The rule for `undefined` is different.',
      'Does a `Set` have normal properties?',
    ],
    explanation:
      'In an object a missing key is fine. In an array the other items would move, so there is a `null`. A `Set` keeps its values inside, not as properties, so nothing is left.',
  },
] satisfies Exercise[];
