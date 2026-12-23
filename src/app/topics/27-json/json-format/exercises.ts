import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'json-types',
    kind: 'predict',
    title: 'Text or value?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const text = JSON.stringify('Goku');

console.log(text, text.length);
console.log(JSON.parse('5') + 1);
console.log(JSON.stringify([1, 'a', true, null]));
console.log(JSON.stringify({ b: 1, a: { c: [] } }));`,
    solution: `// A string gets double quotes around it, so 4 letters become 6 characters.
// JSON.parse('5') is the number 5.`,
    output: ['"Goku" 6', '6', '[1,"a",true,null]', '{"b":1,"a":{"c":[]}}'],
    hints: ['The quotes are part of the JSON text.', "Is `JSON.parse('5')` a text or a number?"],
    explanation:
      "JSON of a string includes the quotes, because the receiver must know that it's text. Keys keep their order, and there are no spaces.",
  },
] satisfies Exercise[];
