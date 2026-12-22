import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'new-boolean-false',
    kind: 'predict',
    title: 'new Boolean(false)',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const a = Boolean(false);
const b = new Boolean(false);

console.log(typeof a, typeof b);
console.log(a ? 'yes' : 'no');
console.log(b ? 'yes' : 'no');`,
    solution: `// Boolean(false) without new is the primitive false.
// new Boolean(false) is an object wrapping false, and every object is truthy.`,
    output: ['boolean object', 'no', 'yes'],
    hints: ['With `new`, you get an object. Are objects truthy or falsy?'],
    explanation:
      '`Boolean(false)` converts and returns the primitive `false`. `new Boolean(false)` creates a wrapper **object**, and all objects are truthy, whatever they wrap.',
  },
  {
    id: 'lost-property',
    kind: 'predict',
    title: 'A property on a string',
    level: 'easy',
    mode: 'script',
    prompt: 'This runs as a classic script (sloppy mode). What does it log?',
    starter: `var team = 'Akatsuki';
team.leader = 'Pain';

console.log(team.leader);
console.log(team.length);`,
    solution: `// team.leader was set on a temporary wrapper that was thrown away at once.
// length comes from the string itself: 8.`,
    output: ['undefined', '8'],
    hints: ['Where does the `leader` property go, and how long does that object live?'],
    explanation:
      'Assigning `team.leader` wrapped the string in a temporary `String` object, set the property there, and discarded it. Reading `team.leader` makes a new wrapper without it. `length` always works.',
  },
] satisfies Exercise[];
