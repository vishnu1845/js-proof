import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'live-puzzle',
    kind: 'predict',
    title: 'Copy or live?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const game = await import(
  file(\`
    export let level = 1;
    export const team = ['Goku'];
    export function next() { level++; team.push('Vegeta'); }
  \`)
);

const { level, team } = game;
game.next();

console.log(level, game.level);
console.log(team.length, game.team.length);`,
    solution: `// level is a number: destructuring copied the old value. game.level is live.
// team is an object: the copy points to the same array.`,
    output: ['1 2', '2 2'],
    hints: ['What does destructuring copy for a number, and what for an array?'],
    explanation:
      'Destructuring copies: a number as it is now, and for the array a reference to the same array. Only `game.level` is the live view.',
  },
] satisfies Exercise[];
