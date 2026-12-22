import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'global-this-script',
    kind: 'predict',
    title: 'Top-level this in a script',
    level: 'medium',
    mode: 'script',
    prompt: 'This runs as a classic script. What does it log?',
    starter: `var power = 9000;
const rank = 'Super';

console.log(this.power);
console.log(this.rank);
console.log(this === globalThis);`,
    solution: `// In a classic script, top-level this is the global object.
// var power is a property of it; const rank isn't.`,
    output: ['9000', 'undefined', 'true'],
    hints: [
      'What is `this` at the top level of a classic script?',
      'Which declarations become properties of the global object?',
    ],
    explanation:
      'The global execution context of a classic script sets `this` to the global object. `var` declarations become its properties; `const` doesn\u2019t, so `this.rank` is `undefined`.',
  },
  {
    id: 'global-this-module',
    kind: 'predict',
    title: 'Top-level this in a module',
    level: 'easy',
    prompt: 'This runs as a **module**. What does it log?',
    starter: `var power = 9000;

console.log(this);
console.log(globalThis.power);`,
    solution: `// A module's top-level this is undefined, and its var stays in the module.`,
    output: ['undefined', 'undefined'],
    hints: ['Modules get their own environment on top of the global one.'],
    explanation:
      'Module code runs in a module environment, not directly in the global one. Top-level `this` is `undefined` there, and declarations don\u2019t become global-object properties.',
  },
] satisfies Exercise[];
