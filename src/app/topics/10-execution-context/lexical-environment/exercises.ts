import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'defined-not-called',
    kind: 'predict',
    title: 'Which environment does it link to?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const rank = 'Genin';

function showRank() {
  return rank;
}

function promote() {
  const rank = 'Hokage';
  return showRank();
}

console.log(promote());`,
    solution: `// showRank's environment links to where it was written: the module scope.
// promote's local rank is in a different environment that showRank can't see.`,
    output: ['Genin'],
    hints: ['A function\u2019s outer environment is the one where it was **defined**.'],
    explanation:
      'When `showRank` runs, its environment\u2019s outer link points to the module environment (where it was written), not to `promote`\u2019s. So the lookup finds the module\u2019s `rank`.',
  },
  {
    id: 'counter-environments',
    kind: 'predict',
    title: 'Two environments, one function',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function makeCounter() {
  let count = 0;
  return () => ++count;
}

const a = makeCounter();
const b = makeCounter();

console.log(a(), a(), b(), a());`,
    solution: `// Each makeCounter call creates a new environment with its own count.
// a's environment: 1, 2, then 3. b's environment: 1.`,
    output: ['1 2 1 3'],
    hints: ['How many times was `makeCounter` called, and how many `count` variables exist?'],
    explanation:
      'Each call of `makeCounter` creates its own lexical environment, and each returned arrow function keeps a link to its own. `a` and `b` count separately.',
  },
] satisfies Exercise[];
