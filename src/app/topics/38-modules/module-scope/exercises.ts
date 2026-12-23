import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'scope-puzzle',
    kind: 'predict',
    title: 'Module or script?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `var a = 1;
let b = 2;
function c() {
  return this;
}

console.log('a' in globalThis, 'b' in globalThis, 'c' in globalThis);
console.log(c());`,
    solution: `// This page runs the code as a module: nothing lands on the global object,
// and in strict mode a plain call has this = undefined.`,
    output: ['false false false', 'undefined'],
    hints: [
      'The code runs as a module. Where do top-level variables live there?',
      'Modules are strict. What is `this` in a plain call?',
    ],
    explanation:
      'In a classic script you would get `true false true` and the global object. In a module everything stays private, and strict mode makes `this` `undefined`.',
  },
] satisfies Exercise[];
