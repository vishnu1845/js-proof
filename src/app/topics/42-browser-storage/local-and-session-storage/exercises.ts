import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'storage-puzzle',
    kind: 'predict',
    title: 'Only text',
    level: 'easy',
    interview: true,
    env: 'dom',
    prompt: 'What does this code log?',
    starter: `localStorage.setItem('lives', 3);
localStorage.setItem('lives', localStorage.getItem('lives') - 1);
console.log(localStorage.getItem('lives') === 2);

localStorage.setItem('sound', false);
if (localStorage.getItem('sound')) console.log('sound is on');

console.log(localStorage.getItem('volume'));`,
    solution: `// Values are text: '2' is not 2, and 'false' is a truthy text.
// A missing key gives null.`,
    output: ['false', 'sound is on', 'null'],
    hints: ['Which type does `getItem` return?', "Is the text `'false'` truthy or falsy?"],
    explanation:
      "`'false'` as a text is truthy: a real bug in many apps. Convert the value back: `Number(…)`, `=== 'true'` or `JSON.parse`.",
  },
] satisfies Exercise[];
