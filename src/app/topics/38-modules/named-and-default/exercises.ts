import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'export-puzzle',
    kind: 'predict',
    title: 'What is on the module object?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const mod = await import(
  file(\`
    const secret = 1;
    export const a = 2;
    const b = 3;
    export { b as c };
    export default 4;
  \`)
);

console.log(Object.keys(mod));
console.log(mod.default, mod.c, mod.b, mod.secret);`,
    solution: `// Exported names: a, c (b was renamed) and default. The keys are in alphabetical order.
// b and secret are not exported names, so they are undefined.`,
    output: ["['a', 'c', 'default']", '4 3 undefined undefined'],
    hints: [
      'Under which name is `b` exported?',
      'The default export has a name on the module object, too.',
    ],
    explanation:
      'Only exported names are visible, and `b` is known outside only as `c`. The default export is simply called `default`.',
  },
] satisfies Exercise[];
