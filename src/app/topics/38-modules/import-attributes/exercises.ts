import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'json-module',
    kind: 'predict',
    title: 'Two imports, one object',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const url = 'data:application/json,{"level":1}';
const options = { with: { type: 'json' } };

const a = await import(url, options);
const b = await import(url, options);

a.default.level = 2;
console.log(b.default.level);
console.log(Object.keys(a));`,
    solution: `// Both imports give the same module, so it is the same object.
// A JSON module has only a default export.`,
    output: ['2', "['default']"],
    hints: ['Is a module loaded twice when you import it twice?'],
    explanation:
      'JSON modules follow the same rule as all modules: loaded once, shared by all. If you want to change the data, copy it first with `structuredClone`.',
  },
] satisfies Exercise[];
