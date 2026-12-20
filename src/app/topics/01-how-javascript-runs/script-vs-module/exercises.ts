import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'var-let-on-global',
    kind: 'predict',
    title: 'var vs let at the top of a script',
    level: 'medium',
    interview: true,
    mode: 'script',
    prompt: 'This runs as a **classic script**. What does it log?',
    starter: `var power = 9000;
let level = 'Super';

console.log(globalThis.power);
console.log(globalThis.level);`,
    solution: `// In a classic script, a top-level var becomes a property of the global object: 9000.
// let is global too, but it does NOT become a property of globalThis: undefined.`,
    output: ['9000', 'undefined'],
    hints: [
      'Only `var` (and function declarations) at the top of a script become properties of `globalThis`.',
    ],
    explanation:
      'Top-level `var` creates a property on the global object in a classic script. Top-level `let` and `const` are global variables too, but they live in a separate place and are not properties of `globalThis`.',
  },
  {
    id: 'module-this',
    kind: 'predict',
    title: 'this at the top of a module',
    level: 'easy',
    prompt: 'This runs as a **module**. What does it log?',
    starter: `console.log(typeof this, typeof globalThis);`,
    solution: `// At the top of a module, this is undefined. globalThis is always the global object.`,
    output: ['undefined object'],
    hints: ['Modules are strict and have their own scope. What is `this` at the top of one?'],
    explanation:
      'In a module, top-level `this` is `undefined`. `globalThis` (ES2020) is the global object in every kind of code, so its type is `object`.',
  },
] satisfies Exercise[];
