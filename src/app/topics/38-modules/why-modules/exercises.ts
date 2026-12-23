import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'module-once',
    kind: 'predict',
    title: 'How often does it run?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const store = file(\`
  console.log('store starts');
  let count = 0;
  export const add = () => ++count;
\`);

const a = await import(store);
const b = await import(store);

console.log(a.add());
console.log(b.add());
console.log(a.count);`,
    solution: `// The module runs once, on the first import. a and b are the same module, so they share count.
// count isn't exported, so a.count is undefined.`,
    output: ['store starts', '1', '2', 'undefined'],
    hints: ['Does the second import run the file again?', 'Is `count` exported?'],
    explanation:
      "A module is loaded and run once, then everybody gets the same one. That's why `b.add()` goes on counting where `a.add()` stopped.",
  },
] satisfies Exercise[];
