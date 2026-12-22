import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'global-properties',
    kind: 'predict',
    title: 'Which globals land on globalThis?',
    level: 'medium',
    interview: true,
    mode: 'script',
    prompt: 'This runs as a classic script. What does it log?',
    starter: `var village = 'Leaf';
const hokage = 'Tsunade';
function train() {}

console.log(globalThis.village);
console.log(globalThis.hokage);
console.log(typeof globalThis.train);`,
    solution: `// Top-level var and function declarations become global-object properties.
// Top-level const is global too, but it's not a property of globalThis.`,
    output: ['Leaf', 'undefined', 'function'],
    hints: [
      'In a classic script, only `var` and function declarations become properties of the global object.',
    ],
    explanation:
      '`var village` and `function train` become properties of `globalThis`. `const hokage` is a global variable, but it lives in a separate place, so `globalThis.hokage` is `undefined`.',
  },
  {
    id: 'module-globals',
    kind: 'predict',
    title: 'Globals in a module',
    level: 'easy',
    prompt: 'This runs as a **module**. What does it log?',
    starter: `var village = 'Sand';
function train() {}

console.log(globalThis.village);
console.log(typeof globalThis.train);`,
    solution: `// In a module, top-level declarations belong to the module, not to the global object.`,
    output: ['undefined', 'undefined'],
    hints: ['Does a module put anything on `globalThis` by itself?'],
    explanation:
      'Modules have their own top-level scope. Even `var` and function declarations stay inside the module and never become properties of `globalThis`.',
  },
] satisfies Exercise[];
